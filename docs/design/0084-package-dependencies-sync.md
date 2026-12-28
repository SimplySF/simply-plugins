# 0084 — `simply package dependencies sync`

**Status:** Implemented (PR #231; library in SimplySF/simply-plugins-core#390); pending manual GitLab check
**Package:** `packages/simply-package` (CLI); `packages/simply-package-core` (library, in
`simply-plugins-core`)
**Date:** 2026-12-27

## Problem

Several projects often need to depend on the same versions of the same packages. One project, such
as a release or integration project, usually holds the agreed set. Today someone brings the others
in line by opening both `sfdx-project.json` files and copying dependency entries and their
`packageAliases` by hand. It's easy to copy the entry and miss the alias, or to miss one of several
package directories.

`dependencies manage` doesn't solve this. It moves a project to the newest versions in a Dev Hub,
which may not be the versions another project has settled on, and it needs a Dev Hub login.

"Dependencies" here means the Salesforce package dependencies in `sfdx-project.json`
(`packageDirectories[].dependencies`), not npm dependencies in `package.json`.

## Decision

Add `sf simply package dependencies sync`, next to `manage`, `install`, and `clone`. It reads the
`sfdx-project.json` of a **source** project, from a local folder or a git repository, and updates
the current project's dependencies to match. The source is never changed, and no org or Dev Hub is
used, because the source file already holds every version and ID that's needed.

By default it only changes the versions of packages that both projects depend on. Adding what's
missing and removing what's extra are separate flags.

The work is a new `syncPackageDependencies(options)` in `@simplysf/simply-package-core`. The command
supplies messages and the table.

## Behavior

### Command

```
sf simply package dependencies sync --source <folder or git URL>
    [--source-ref <ref>] [--source-path <dir>] [--source-package <name>]
    [--package <name>...] [--upgrade-only] [--add-missing] [--remove-extra] [--dry-run] [--json]
```

```
# From a project next to this one
sf simply package dependencies sync --source ../release-project

# From GitHub, at a tag
sf simply package dependencies sync --source https://github.com/acme/release-project.git --source-ref v2.4.0

# From a self-managed GitLab over ssh, as a full match, without writing anything yet
sf simply package dependencies sync --source git@gitlab.acme.com:salesforce/release-project.git \
  --add-missing --remove-extra --dry-run
```

| Flag               | Default               | Meaning                                                                                             |
| ------------------ | --------------------- | --------------------------------------------------------------------------------------------------- |
| `--source`, `-s`   | required              | The project to match: a local folder or a git URL.                                                  |
| `--source-ref`     | remote default branch | Branch, tag, or full 40-character commit SHA. Git URLs only.                                        |
| `--source-path`    | the root              | Folder inside the source that holds its `sfdx-project.json`, for monorepos. Relative, with no `..`. |
| `--source-package` | every directory       | Read dependencies only from the source package directory with this `package` name.                  |
| `--package`, `-p`  | every directory       | Change only the package directory with this `package` name in the current project. Can be repeated. |
| `--upgrade-only`   | off                   | Change a version only when the source's is newer.                                                   |
| `--add-missing`    | off                   | Also add packages that only the source depends on.                                                  |
| `--remove-extra`   | off                   | Also remove packages that the source doesn't depend on.                                             |
| `--dry-run`        | off                   | Print the plan and write nothing.                                                                   |

### Reading the source

A value with a URL scheme (`https://`, `http://`, `ssh://`, `file://`) or in the
`git@host:group/repo` form is a git URL. Anything else is a local folder, relative to the current
directory. A local folder is read as it is on disk, including uncommitted edits.

For a git URL, the command runs the user's own `git`, as `dependencies clone` does. That covers
GitHub, GitLab.com, GitHub Enterprise, self-managed GitLab with nested groups, and any other git
host. It uses the SSH key or credential helper that `git` already has, so there's no token flag.
It fetches one commit into a temporary bare repository, without file contents, then reads only
`sfdx-project.json`:

```
git --git-dir <tmp> init --bare
git --git-dir <tmp> remote add origin <url>
git --git-dir <tmp> fetch --depth 1 --no-tags --filter=blob:none origin <ref, or HEAD>
git --git-dir <tmp> show FETCH_HEAD:<source-path>/sfdx-project.json
```

Tried against a GitHub repository, this took about 0.6 seconds and 0.2 MB for a branch, the default
branch, and a full SHA. An abbreviated SHA can't be fetched this way, so when
a ref that looks like one can't be found, the error asks for the full SHA. A server that doesn't support `--filter` ignores it and sends the whole
commit. The temporary folder is always deleted, including after a failure.

The safety rules from [0058](0058-package-dependencies-clone.md#security) apply: no shell, no
prompts, `ext::` URLs refused, and URLs that contain credentials rejected, since they would end up in
shell history and CI logs. Nothing from the source is run. It's parsed as JSON.

### Matching packages

The same package can be written differently in two projects, so entries are matched by package, not
by text. The first rule that applies wins:

| Order | The two entries are the same package when…                                   |
| ----- | ---------------------------------------------------------------------------- |
| 1     | both resolve to a `0Ho` package ID: they match only if the IDs are equal     |
| 2     | both resolve to the same `04t` version ID                                    |
| 3     | their names match: the alias up to its last `@` (`fflib` in `fflib@3.0.0-1`) |

An entry's `0Ho` ID comes from its own alias, or from the alias for its name (`"fflib": "0Ho…"`).
Rule 1 keeps two different packages that share a name from being mixed up. A bare `04t` ID with no
alias on either side can only match through rule 2.

### What changes

For each selected package directory in the current project:

- **Both projects have the package, with different versions.** The entry takes the source's version,
  whether that's a pinned alias or a `versionNumber` such as `1.8.0.LATEST`, including `branch`. The
  version can go down as well as up, and the output marks it when it goes down.
- **With `--upgrade-only`, the source's version isn't newer.** The entry is left alone, as `Not an
upgrade`. The point of the flag is that nothing moves down, so a version that isn't certain to be
  newer counts too: `1.8.0.LATEST` to `1.8.0-4`, or an ID that no alias gives a version for. A numbered
  build to `LATEST` of the same version is an upgrade.
- **Only the current project has it.** It's left alone and reported, or removed with `--remove-extra`.
- **Only the source has it.** It's reported, or added with `--add-missing`. The new entry goes right
  after the entry that comes before it in the source, because Salesforce installs dependencies in
  listed order. Existing entries are never reordered.
- **The current project builds the package itself.** It's never changed, added, or removed. A source
  such as a release project often pins a released version of it, and moving a sibling package
  directory back to that version would break development builds.
- **It's listed in `plugins.simply.dependencies.ignore`.** It's never changed, added, or removed.
- **The versions are already the same.** The entry stays exactly as written, even if the alias is
  spelled differently.

`--add-missing` needs to know where to add. If the project has more than one package directory with a
`package` name, it requires `--package`.

`packageAliases` follows the entries: aliases the new entries use are copied from the source, along
with the `0Ho` alias for the name if the project has none. A `04t` alias that a changed or removed
entry used is deleted once nothing else in the project uses it. Aliases are written sorted, as
`manage` does. Everything else in the file is kept, with its indentation. If nothing changes, the
file isn't written.

### Conflicts

These can't be settled safely by guessing, so if there are any, the command lists them all, writes
nothing, and exits non-zero:

- **The source depends on one package at two versions**, in different package directories.
  `--source-package` picks one. An entry that already uses either version is in sync.
- **An alias means something else here.** The current project already maps an alias that needs copying
  to a different ID. It's not a conflict when every entry that uses the alias is moving to the new ID.
- **The source uses an alias it never defines**, so there's no ID to copy.

A conflict only counts when it affects an entry this run would change or add.

### Output

```
PACKAGE            DIRECTORY   FROM           TO             STATUS
fflib-apex-common  force-app   3.0.0-1        3.1.0-2        Updated
my-core            force-app   1.9.0.LATEST   1.8.0.LATEST   Updated (lower version)
at4dx              force-app   2.0.0-4        2.0.0-4        In sync
SomeAppExchange    force-app   5.2                           Not in source
nebula-logger                                 4.14.0-1       Not in this project
```

Statuses are `Updated`, `Added`, `Removed`, `In sync`, `Not in source`, `Not in this project`,
`Not an upgrade`, `Ignored`, and `Own package`. With `--dry-run` the first three read `Would update`, `Would add`, and
`Would remove`. `--json` returns the same rows, plus the source and, for a git URL, the commit SHA
that was read, and `written`, which says whether the file changed.

### Errors

| Condition                                                               | Error                                              |
| ----------------------------------------------------------------------- | -------------------------------------------------- |
| `git` isn't on `PATH`, for a git URL                                    | `GitNotFoundError`                                 |
| `--source` URL contains credentials                                     | `CredentialsInUrlError`                            |
| The repository or ref can't be fetched                                  | `SourceFetchError`, with git's own message         |
| No `sfdx-project.json` in the source, or it isn't valid                 | `InvalidSourceProjectError`, naming the location   |
| `--source-ref` with a local folder, or not a valid ref name             | `InvalidSourceRefError`                            |
| `--source-path` is absolute or contains `..`                            | `InvalidSourcePathError`                           |
| `--package` or `--source-package` names no package directory            | `PackageDirectoryNotFoundError`, listing the names |
| `--add-missing` without `--package`, in a project with several packages | `PackageRequiredError`                             |
| Conflicts                                                               | `DependencySyncConflictError`, listing each one    |

## Alternatives considered

**A full match by default.** "Synchronize" can mean making the two lists identical. But projects
rarely share every dependency, so that default would remove entries a project needs and add ones it
doesn't, across every package directory. Versions-only is the safe default, the output still names
every difference, and a full match is two flags away.

**The GitHub and GitLab APIs, through `simply-core`'s VCS providers.** `getFileContent` already reads
one file from either host. But a provider requires a token even for a public repository, needs to be
told the platform and host for self-managed instances, and covers only those two hosts. `git` reuses
credentials the developer already has. This is the same choice 0058 made for `clone`. The cost is that
CI jobs must have `git` credentials for the source repository, which a job token can supply.

**Upgrade-only as the default.** The source is meant to be the agreed set, and a project that's ahead
of it is as out of line as one that's behind. The output marks each version that goes down, and
`--upgrade-only` is there for projects that may run ahead.

**`owner/repo` shorthand.** It looks the same as a relative folder, and doesn't say whether it means
GitHub or GitLab. A URL is unambiguous.

**A `--source` option on `dependencies manage`.** `manage` requires a Dev Hub and is built around
choosing among its versions. Sync needs neither, so most of `manage`'s flags would mean nothing in
that mode.

**Building on `clonePackageDependencies`.** It leaves a working copy next to the project. Sync needs
one file and should leave nothing behind.

**Extending `SfdxProjectService.applyChanges`.** It only rewrites existing entries: it has no add or
remove, ignores `branch`, and deletes an old alias even if another entry still uses it. Sync uses a
separate pure function from two parsed projects to a plan and a new project, which is also easier to
test. `manage` is left as it is.

## Implementation plan

In `simply-plugins-core`:

1. `simply-package-core/src/projectSource.ts`: tell a folder from a git URL, and read the source's
   `sfdx-project.json` through an injectable git runner.
2. `simply-package-core/src/packageDependenciesSync.ts`: the pure planner, then
   `syncPackageDependencies`, which reads, plans, and writes.
3. Exports, README, the docs-site guide, and that repo's copy of this doc.

In `simply-plugins`, once that's released:

4. `simply-package/src/commands/simply/package/dependencies/sync.ts` and its messages file.
5. Raise the `simply-package-core` minimum; regenerate the READMEs, command snapshots, and docs site
   for `simply-package` and `simply`.

Both releases are minor: nothing existing changes.

## Testing

- **Planner:** each matching rule, including two packages that share a name; pinned to unpinned and
  back; a lower version; several package directories; add order; the project's own package never
  added; ignored packages; an alias still used elsewhere being kept; both conflicts; and a second run
  changing nothing.
- **Source reading, with a fake runner:** URL and folder detection, credentials, refs, `--source-path`,
  and cleanup after a failure.
- **Against real `git`:** a local bare repository, by default branch, branch, tag, and full SHA.
- **Command:** flag wiring, the table, `--json`, exit codes, and `--dry-run` leaving the file alone.
- **By hand before release:** one private GitLab repository and one private GitHub repository.

## Open questions

- **Default behavior for packages only one project has:** decided on 2026-12-27, versions only, as
  written above.
- **Left for later:** saving a default source in `sfdx-project.json`, and a `--check` mode that fails a
  CI job when a project has drifted from its source. Neither changes this design.
