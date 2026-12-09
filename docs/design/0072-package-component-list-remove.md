# 0072 — `simply package component list` and `remove`

**Status:** In progress
**Package:** `packages/simply-package` (CLI); `packages/simply-package-core` (library, in
`simply-plugins-core`, designed in its [0069](https://github.com/SimplySF/simply-plugins-core/blob/main/docs/design/0069-installed-package-component-remove.md)
and released in `@simplysf/simply-package-core` 0.7.0)
**Date:** 2026-12-02

## Problem

An org can take a component out of an installed no-namespace unlocked package without deleting it
from the org. Teams do this to move metadata from one package to another, or to break up a
happy-soup package, before the package that will own the metadata next is installed. Salesforce
only offers it in Setup: Installed Packages → the package → **View Components** → **Remove**, one
component and one confirm dialog at a time, in every org. Nothing records which ones were done.

There is no API for it. `simply-package-core` 0.7.0 replays the Setup page's Remove link
(`listInstalledPackageComponents`, `removeInstalledPackageComponents`). Core's 0069 records how the
page works, how packages and components are resolved, and how each removal is verified. This doc
covers only the commands over it.

## Decision

Add two commands to `simply-package`, under a new `component` subtopic, as thin consumers of the
library:

```
sf simply package component list   --target-org <org> --package <pkg>
sf simply package component remove --target-org <org> --package <pkg>
    (--component <Type:FullName|id> ... | --manifest package.xml) [--concurrency <n>] [--dry-run] [--no-prompt]
```

The name `component` (not `installed component`) was decided in core's 0069.

## Behavior

### Shared flags

| Flag               | Meaning                                                                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `-o, --target-org` | The org the package is installed in. Required.                                                                                                |
| `--api-version`    | Usual meaning.                                                                                                                                |
| `-p, --package`    | The installed package: its name (exact, then case-insensitive), its `0A3` installed-package ID, or its `033` subscriber package ID. Required. |

Package resolution errors (no match, more than one match, a namespaced package) come from the
library unchanged, so they name the installed packages and say why.

### `list`

Prints a table of the package's components page: **NAME**, **PARENT**, **TYPE**, **ID**,
**REMOVABLE**, sorted by type and then name. Names, parents, and types are the page's labels, not
API names; the description says so, and says that `remove` takes `Type:FullName` or the ID shown
here. A header line names the package and its `0A3` ID.

`--json` returns the library's `{ package, components }`.

### `remove`

| Flag              | Meaning                                                                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `-c, --component` | `Type:FullName` with a case-sensitive Metadata API type, as in `package.xml` (`CustomField:Account.Region__c`), or a 15- or 18-character record ID. Repeatable. Exclusive with `--manifest`. |
| `-x, --manifest`  | A `package.xml`. Each `<types>` `<name>` and `<members>` pair becomes a `Type:FullName` selector. Exclusive with `--component`.                                                              |
| `--concurrency`   | How many Remove requests run at once, 1 to 10. Default 5, the library's default (core 0069). Passed to the real run only; the dry run removes nothing.                                       |
| `--dry-run`       | Resolve everything and report what would be removed, without removing anything.                                                                                                              |
| `--no-prompt`     | Remove without asking for confirmation.                                                                                                                                                      |

Exactly one of `--component` and `--manifest` is required.

**Manifest rules.** A `*` member is refused, naming its type: wildcards are out of v1 (core 0069)
so that a stray `*` can't empty a package. A manifest with no members is an error rather than a
no-op, because it almost always means the wrong file. `<version>` is ignored.

**Flow.**

1. Build the selectors from the flags.
2. Run the library with `dryRun: true`. This resolves the package and every selector, all or
   nothing, before any prompt, so a typo fails the run before the user is asked anything. It also
   gives the exact plan: which components are in the package and which aren't.
3. Print the plan as a table: **COMPONENT** (the selector), **NAME**, **TYPE**, **ID**, **STATUS**.
4. With `--dry-run`, stop there. If nothing is `would-remove`, say so and stop.
5. Otherwise confirm: `Remove N components from <package> in <org>? They stay in the org.` Default
   no. A declined prompt ends the run with no changes and exit code 0.
6. Run the library again without `dryRun`, showing progress (below). Print the results table, then
   a summary line: removed, not in package, failed.

**Progress.** The library sends every Remove request first, `--concurrency` at a time, and then
reloads the page once to verify them all (core 0069). Results, and so its `onProgress`, only
arrive after that reload, so a counter driven by `onProgress` sat still for the whole run and then
jumped to the end. The command follows core's `onRemoveSent(sent, total)` instead, which fires as
each Remove request returns:

- In a terminal: sf-plugins-core's progress bar, `Removing components | ████░░░░ | 12/21`, then a
  `Verifying removals` spinner for the reload (and any retries).
- Without a terminal, with `--json`, or with `SF_USE_PROGRESS_BAR=false`: plain lines on stderr,
  `Removing 21 components`, then `Sent 12 of 21 removals.` at most every 10 seconds and once all
  are sent, then `Verifying removals`. The bar can't be used here: sf-plugins-core turns it off
  under `--json`, and without a terminal it reprints the bar glyphs every 2 seconds. The lines are
  written to `process.stderr` directly, because the command's loggers are silent under `--json`.
  A CI run with `--json` still shows it's moving, and stdout stays pure JSON.

The lines say "sent", not "removed": a request that returned isn't a removal that worked until the
reload confirms it, and the results table reports that.

**Prompting.** The prompt runs only in a terminal, and never with `--json`, the same rule as
`happy-soup release create`. Removal can't be undone from the CLI, so a run that can't prompt and
doesn't have `--no-prompt` or `--dry-run` fails with an error that asks for `--no-prompt`, instead
of going ahead silently. CI passes `--no-prompt`.

**Exit code.** Non-zero (`process.exitCode = 1`) when any result is `failed`. `not-in-package` is
not a failure: it's what makes re-running in CI safe.

**`--json`** returns the library's `{ package, results }`. Core 0069 sketched `RemoveComponentResult[]`;
keeping the package beside the results lets a pipeline log which package (and `0A3` ID) it acted
on without a second call. With `--dry-run`, `results` holds the plan (`would-remove` and
`not-in-package`).

**Orphaned children.** Removing a `CustomObject` doesn't remove its fields, validation rules, or
list views from the package (core 0069). The command description says so, and tells the user to
list the children too, or use `list` afterwards to check.

## Alternatives considered

- **Prompt before resolving.** Asking first and resolving afterwards is one library call cheaper,
  but a typo in the twentieth selector would then fail after the user had already said yes, and
  the prompt couldn't say how many components are really in the package. The dry run costs one
  extra page load and one `listMetadata` pass, which is small next to the removals.
- **Reusing one Setup session for both calls** (open it with `simply-core`'s `openSetupSession`
  and pass it as `session`). It saves a probe request, but it means picking the probe path and
  timeout here, which the library already does correctly. Not worth the extra coupling.
- **Proceeding without a prompt when there's no terminal**, as `happy-soup release create` does.
  That command's prompts pick defaults; this one guards a destructive change. Failing and asking
  for `--no-prompt` makes the choice explicit in the pipeline file.
- **Wildcards in `--manifest`.** Left out, as decided in core 0069.
- **`--include-children` for objects.** Left out of v1, as in core 0069; documented instead.

## Implementation plan

1. Bump `@simplysf/simply-package-core` to `^0.7.0` in `simply-package`; add `fast-xml-parser` for
   reading every type out of a manifest (`simply-core`'s `readPackageManifestMembers` reads one
   named type).
2. `src/commands/simply/package/component/list.ts` and `remove.ts`, with
   `messages/simply.package.component.list.md` and `simply.package.component.remove.md`.
3. `src/common/manifestSelectors.ts`: `package.xml` text → `Type:FullName` selectors, with the
   wildcard and empty-manifest errors.
4. The `component` subtopic in `package.json`'s `oclif.topics`.
5. Unit tests (below), `command-snapshot.json`, the `simply-package` and `simply` READMEs, and the
   site's synced command reference.

## Testing

Unit tests stub the two library functions at the module boundary, since the library has its own
tests for the page and the HTTP replay:

- `list`: prints one row per component, returns `{ package, components }`.
- `remove --component`: dry run, then removal; returns the removal results.
- `remove --dry-run`: one library call, with `dryRun: true`, no prompt.
- `remove` declined at the prompt: no second call, exit code 0.
- `remove` with nothing `would-remove`: no prompt, no second call.
- `remove` without a terminal and without `--no-prompt`: error naming `--no-prompt`, and no
  removal call.
- `remove` with a `failed` result: `process.exitCode` is 1.
- Progress: in a terminal the bar follows `onRemoveSent` and the spinner then verifies; without a
  terminal the progress lines go to stderr, throttled to one every 10 seconds plus the last.
- Neither or both of `--component` and `--manifest`: flag error.
- `manifestSelectors`: several types, a single `<types>` and a single `<members>`, a `*` member,
  an empty manifest.

NUT (`component/remove.nut.ts`): create a scratch org and install `steampunk-force-di` (it has no
dependencies). Its 04t ID depends on the Dev Hub that built it, so the suite reads it from
`SIMPLY_NUT_FORCE_DI_VERSION_ID` and is skipped when that's unset. `list` by `033` ID finds
`di_Injector`. Then, by `Type:FullName`, `ApexClass:di_Injector` and
`CustomField:di_Binding__mdt.Type__c`: `--dry-run` reports both `would-remove`, `--no-prompt`
reports both `removed`, and a re-run reports both `not-in-package`.

## Open questions

- **Large packages.** Inherited from core 0069: untested past 39 components on one page.
