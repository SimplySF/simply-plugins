# 0082 — Generate documentation from an org

**Status:** Implemented; pending manual check against a real org
**Package:** `packages/simply-document` (CLI); a small addition to `simply-document-core` in
`simply-plugins-core` for `erd` wording
**Date:** 2026-12-26

## Problem

`simply document generate` and `simply document erd` can only read a Salesforce DX source directory.
Someone who has an org but no repository for it (an inherited org, a client's org, an org built in
Setup) can't document it without first building a manifest, retrieving everything, and cleaning out
what they didn't want. Where a repository does exist, it may not match what is in the org.

## Decision

`generate` and `erd` accept `--target-org` as an alternative to `--directory`. The command lists the
org's metadata, retrieves the part worth documenting into a temporary directory in source format, and
runs the existing `scanProject` on that directory. Templates, custom templates, `TechnicalDesignDocumentData`
and the output format are the same for both sources. `--directory` keeps working as it does today.

`diff` is unchanged. It compares git refs, and an org has none.

## Behavior

```
sf simply document generate --target-org my-org --output-file tdd.html
sf simply document generate --target-org my-org --output-file tdd.html --metadata CustomObject --metadata Flow
sf simply document erd --target-org my-org --output-file erd.md
```

### Flags

| Flag               | Commands          | Notes                                                                                                                      |
| ------------------ | ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `-d, --directory`  | `generate`, `erd` | No longer required by itself. Otherwise unchanged.                                                                         |
| `-o, --target-org` | `generate`, `erd` | New. The org to document.                                                                                                  |
| `-w, --wait`       | `generate`, `erd` | New. Minutes to wait for each retrieve. Default `33`, as in `sf project retrieve start`. Ignored with `--directory`.       |
| `--metadata`       | `generate`        | New, repeatable. Document only these metadata types. Default: all the types the document covers. Works with either source. |
| `--api-version`    | `generate`, `erd` | New. Overrides the API version used for the org.                                                                           |

Choosing the source:

| `--directory` | `--target-org` typed | Default org configured | Result                                     |
| ------------- | -------------------- | ---------------------- | ------------------------------------------ |
| yes           | no                   | either                 | The directory, as today                    |
| no            | yes                  | either                 | The named org                              |
| yes           | yes                  | either                 | Error: use one or the other                |
| no            | no                   | yes                    | The default org, as other `sf` commands do |
| no            | no                   | no                     | Error naming both flags                    |

This can't be an oclif `exactlyOne` rule. `Flags.optionalOrg` fills itself in from the configured
default org, and oclif counts that as provided, so `--directory` would start failing for everyone who
has a default org. The command checks `metadata.flags['target-org'].setFromDefault` instead.

### What gets documented

A repository contains what a team chose to track. An org contains everything, including every standard
object and every installed package, so the org source needs rules:

| Metadata                                                  | Included                                                                            |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Custom objects, settings, metadata types, platform events | All, except those from managed packages                                             |
| Standard objects                                          | Only those with a custom field, record type, validation rule, or field set          |
| Objects from a managed package                            | Only when the org added its own such components, and only those are shown           |
| Page layouts                                              | Those of the objects included above                                                 |
| Every other type                                          | All, except components from managed packages and Salesforce's own `standard__` ones |

"From a managed package" means `manageableState` is `installed`. It doesn't mean "has a namespace": in
an org with its own namespace, the org's own components have one too. Components of unlocked packages
(`installedEditable`) are included, because they are usually the team's own code.

`erd` only draws fields, so there a standard object needs a custom field to count.

For standard and managed objects, the retrieve names the child components (`Account.Region__c`), not
the object. Naming `Account` would also return its customizable standard fields, which have no label or
`referenceTo` in metadata and would render as rows such as `Lookup()`.

### Output

- The HTML and Markdown have the same structure as from source.
- `--json` for both commands gains `source: { type: 'directory' | 'org', directory?, username?, orgId? }`.
  Anything the org didn't return is in the `warnings` that `sf` adds to every `--json` output. Existing keys
  don't change.
- The spinner names the current step: listing, retrieving (batch N of M), scanning.
- The default `erd` title is the org's alias, or its username when it has no alias.
- `erd` wording that says "aren't in DX source" and "not in this project" changes for an org.

### Errors

- A type the org doesn't support or has turned off (for example, Experience Cloud types) is skipped.
- A component that is listed but not returned is a warning naming it. The document is still written.
- A failed or timed-out retrieve is an error, and no output file is written. A partial document that
  looks complete is worse than none.
- Missing permission is an error that names what Salesforce requires: Modify Metadata Through Metadata
  API Functions, or Modify All Data.

The command never changes the org. The temporary directory is removed on success and on failure.

## How the retrieve works

1. **List** with `listMetadata`, limited to the types the document covers, then apply the rules above.
   `ComponentSet.fromConnection` does this too, but treats any failed call as "none of these": without the
   right permission it would produce an empty document and no error. This costs one call per type,
   per child type, and per report, dashboard and email template folder.
2. **Batch.** Salesforce limits one retrieve to 10,000 files and about 39 MB zipped, and the source
   library doesn't split requests for us. Batches start at 5,000 components. One that hits the limit is
   halved and retried.
3. **Retrieve** in metadata format to the temporary directory and convert it to source format there. A
   source-format retrieve would be shorter, but it applies the `.forceignore` of whatever project the
   command is run from, and would leave out components without saying so. It also runs that project's
   retrieve hooks.
4. **Scan** the directory with `scanProject`.

`ExperienceBundle` and `DigitalExperienceBundle` are documented by name only, so their names come from
step 1 and their files, often the largest in an org, are never downloaded.

Three things found by running `scanProject` on hand-written metadata-format files and on the same files
converted to source format:

- **The scanner can't read metadata format.** Skipping the conversion would be simpler, but it returns
  every object with no fields, record types, validation rules or field sets, and no error.
- **The temporary directory needs a stub `sfdx-project.json`.** Without one, converting custom labels
  throws `InvalidProjectWorkspaceError`.
- **An object with only child components has no label.** The scanner has to fall back to the API name.

## Existing bugs in the scanner, fixed first

These affected `--directory`, and an org would have made them more visible. They were fixed on their own in
[#226](https://github.com/SimplySF/simply-plugins/pull/226):

- Custom labels rendered as one blank row, however many there are.
- Sharing rules rendered with no label, API name, access level or description.
- Layout names showed encoded characters (`Big %28x%29`), and were cut at a second hyphen.

## Alternatives considered

- **Query the org directly (Tooling API and describe calls) and build the data from that.** Faster for
  large orgs. But it is a second implementation of 27 mappings that must agree with the scanner forever,
  and several values (descriptions, sharing rules, approval processes) need metadata reads anyway.
  Rejected.
- **A separate `document retrieve` command, then `generate --directory`.** `sf project retrieve start`
  already does that half. The useful part is choosing what to retrieve. Rejected.
- **A new command, such as `document org generate`.** Same output and same flags as `generate`, apart
  from the source. Rejected.
- **Include everything the org lists.** Hundreds of untouched standard objects and every managed package
  bury the org's own work. Rejected. An opt-in such as
  `--include-managed` can be added if someone needs it.
- **Put the retrieve in `simply-document-core`.** That package depends only on `handlebars`, and the
  scanner the retrieve feeds lives in the plugin. If the MCP server needs both, move them together.
  Rejected for now.

## Implementation plan

1. Bug-fix PR for the three scanner bugs.
2. `generate`, in `simply-plugins`:
   - `src/common/scanOrg.ts` (new): list, filter, batch, retrieve, clean up. The filter is a pure
     function over the listed components.
   - `src/common/documentSource.ts` (new): choose the source from the flags, shared by both commands.
   - `scanProject.ts`: label fallback.
   - `generate.ts`, messages, README, command snapshot, docs site, and the same for `packages/simply`.
3. `erd`: a minor release of `simply-document-core` adding an optional `source` to `ErdOptions` for the
   wording (its design doc 0087), then `erd.ts` in `simply-plugins`.

## Testing

- **Filter:** managed objects dropped; managed object with a local field reduced to that field; unlocked
  package components kept; own-namespace components kept; untouched standard object dropped; `standard__`
  apps dropped; layouts follow their object.
- **Retrieve:** a batch over the limit is halved; a missing component becomes a warning; a failed retrieve
  throws; the temporary directory is removed in every case.
- **Source choice:** each row of the table above, including `--directory` with a default org configured.
- **Same output:** the existing fixture, returned by a stubbed retrieve, renders the same HTML as
  `--directory` on it.
- **Real org, once by hand:** a scratch org with a managed package, an unlocked package,
  custom labels and Experience Cloud. This confirms what can't be checked offline: which built-in
  components Salesforce lists, `manageableState` on each type, and how the size limit error is reported.

## Open questions

- **Standard relationships in `erd`.** Diagrams from source can't show links such as Contact → Account. An
  org can report them through describe calls, so `erd --target-org` could draw the full picture. Worth a
  follow-up once the basic version works.
