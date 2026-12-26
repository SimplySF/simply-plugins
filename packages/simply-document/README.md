# @simplysf/simply-document

[![NPM](https://img.shields.io/npm/v/@simplysf/simply-document?label=@simplysf/simply-document)](https://npmjs.com/@simplysf/simply-document) [![Downloads/week](https://img.shields.io/npm/dw/@simplysf/simply-document.svg)](https://npmjs.com/@simplysf/simply-document) [![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://raw.githubusercontent.com/SimplySF/simply-plugins/main/LICENSE.txt)

## Install

```bash
sf plugins install @simplysf/simply-document
```

## Issues

Please report any issues at https://github.com/SimplySF/simply-plugins/issues

## Contributing

This package is part of the [`@simplysf/simply`](https://github.com/SimplySF/simply-plugins) monorepo. See [CONTRIBUTING.md](CONTRIBUTING.md) for what's specific to this package, and the repo's [root CONTRIBUTING.md](https://github.com/SimplySF/simply-plugins/blob/main/CONTRIBUTING.md) for repo structure, setup, commit conventions, and how to submit a pull request. Please also read our [Code of Conduct](https://github.com/SimplySF/simply-plugins/blob/main/CODE_OF_CONDUCT.md).

## Commands

<!-- commands -->

- [`sf simply document diff`](#sf-simply-document-diff)
- [`sf simply document erd`](#sf-simply-document-erd)
- [`sf simply document generate`](#sf-simply-document-generate)

## `sf simply document diff`

Generate a change report between two git refs.

```
USAGE
  $ sf simply document diff --from-tag <value> --to-tag <value> [--json] [--flags-dir <value>] [--output-file <value>]
    [--template-file <value>] [--output-format html]

FLAGS
  --from-tag=<value>        (required) The starting git ref for the diff report.
  --output-file=<value>     Path to write the generated report to.
  --output-format=<option>  [default: html] Output format to render the report in.
                            <options: html>
  --template-file=<value>   Path to a custom Handlebars template to render instead of the built-in one.
  --to-tag=<value>          (required) The ending git ref for the diff report.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a change report between two git refs.

  Runs `git diff --name-status` between two git refs (tags, branches, or commits) in the current working directory,
  groups the changed files by Salesforce metadata component type, and renders a Confluence-storage-format change report
  suitable for pasting into a release or change-management page.

EXAMPLES
  $ sf simply document diff --from-tag v1.0.0 --to-tag v1.1.0

  $ sf simply document diff --from-tag v1.0.0 --to-tag v1.1.0 --output-file change-report.html

  $ sf simply document diff --from-tag v1.0.0 --to-tag v1.1.0 --template-file my-change-report.hbs

FLAG DESCRIPTIONS
  --output-file=<value>  Path to write the generated report to.

    When specified, the generated report is written to this path instead of being printed to the terminal.

  --output-format=html  Output format to render the report in.

    Currently only `html` is supported. Reserved for future formats (e.g. Markdown).

  --template-file=<value>  Path to a custom Handlebars template to render instead of the built-in one.

    When specified, this template is rendered with the same data the built-in report template receives, and can reuse
    the built-in `changeTable` partial. See this package's README "Custom Templates" section for the data shape and
    available partials.
```

_See code: [lib/commands/simply/document/diff.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-document@1.0.2/packages/simply-document/lib/commands/simply/document/diff.js)_

## `sf simply document erd`

Generate Mermaid entity relationship diagrams for a Salesforce project or org.

```
USAGE
  $ sf simply document erd --output-file <value> [--json] [--flags-dir <value>] [-d <value>] [-o <value>] [--api-version
    <value>] [-w <value>] [--max-objects <value>] [--hub <value>...] [--title <value>]

FLAGS
  -d, --directory=<value>    Salesforce project source directory to scan.
  -o, --target-org=<value>   Username or alias of the org to document, instead of a source directory. Uses your default
                             org when --directory isn't given either.
  -w, --wait=<value>         [default: 33 minutes] Number of minutes to wait for each retrieve from the org.
      --api-version=<value>  Override the api version used for api requests made by this command
      --hub=<value>...       [default: User] Object API names (matched case-insensitively) that do not join clusters
                             when splitting (replaces the User default).
      --max-objects=<value>  [default: 40] Maximum connected in-project objects before splitting into clusters.
      --output-file=<value>  (required) Path to write the generated Markdown to (overwrites existing files).
      --title=<value>        Title for the generated document (default: the name in sfdx-project.json, else the
                             directory name; for an org, its alias or username).

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate Mermaid entity relationship diagrams for a Salesforce project or org.

  Read the objects in a Salesforce DX source directory, or straight from an org, and write Markdown with Mermaid ER
  diagrams showing objects and Lookup, Master-Detail, and Hierarchy relationships. A relationship that would close a
  cycle, such as a parent's lookup to one of its own Master-Detail children, is listed as an FK field in its object's
  box instead of drawn. Paste each block into Gliffy via Create from code → Mermaid, then use the diagram in Confluence.

  Standard relationships such as Contact → Account aren't shown. Referenced objects that aren't in the project, or
  aren't the org's own, are included; objects with no relationships are listed separately. Custom settings, custom
  metadata types, and platform events are excluded.

  Above --max-objects connected in-project objects, split into clusters. External and unrelated objects do not count
  toward the limit. Hub objects do not join clusters when splitting and can appear in several diagrams. The default hub
  is User; giving --hub replaces that default, so use --hub User --hub Account to keep both. Clusters that still exceed
  the limit are written with a warning.

EXAMPLES
  $ sf simply document erd --directory force-app --output-file erd.md

  $ sf simply document erd --directory force-app --output-file erd.md --max-objects 25 --hub User --hub Account

  $ sf simply document erd --directory force-app --output-file erd.md --title "Billing data model"

  $ sf simply document erd --target-org my-org --output-file erd.md

FLAG DESCRIPTIONS
  -d, --directory=<value>  Salesforce project source directory to scan.

    Use either this flag or --target-org. When given, a configured default org is ignored.

  -o, --target-org=<value>

    Username or alias of the org to document, instead of a source directory. Uses your default org when --directory
    isn't given either.

    Only the org's own work is documented. Components of managed packages are left out, as are standard objects with no
    custom fields, record types, validation rules, or field sets, and the page layouts of both. Nothing in the org is
    changed.

    You need the Modify Metadata Through Metadata API Functions or Modify All Data permission in the org.
```

_See code: [lib/commands/simply/document/erd.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-document@1.0.2/packages/simply-document/lib/commands/simply/document/erd.js)_

## `sf simply document generate`

Generate a technical design document for a Salesforce project or org.

```
USAGE
  $ sf simply document generate --output-file <value> [--json] [--flags-dir <value>] [-d <value>] [-o <value>] [--api-version
    <value>] [-w <value>] [--metadata
    ApexClass|ApexPage|ApexTrigger|ApprovalProcess|AuraDefinitionBundle|CustomApplication|CustomLabels|CustomMetadata|Cu
    stomObject|Dashboard|DigitalExperienceBundle|EmailTemplate|ExperienceBundle|FlexiPage|Flow|Group|Layout|LightningCom
    ponentBundle|PermissionSet|PermissionSetGroup|Queue|Report|SharingRules|StaticResource...] [--template-file <value>]
    [--output-format html]

FLAGS
  -d, --directory=<value>
      Salesforce project source directory to scan.

  -o, --target-org=<value>
      Username or alias of the org to document, instead of a source directory. Uses your default org when --directory
      isn't given either.

  -w, --wait=<value>
      [default: 33 minutes] Number of minutes to wait for each retrieve from the org.

  --api-version=<value>
      Override the api version used for api requests made by this command

  --metadata=<option>...
      Metadata type to document. Repeat the flag for more than one. All supported types are documented by default.
      <options: ApexClass|ApexPage|ApexTrigger|ApprovalProcess|AuraDefinitionBundle|CustomApplication|CustomLabels|CustomM
      etadata|CustomObject|Dashboard|DigitalExperienceBundle|EmailTemplate|ExperienceBundle|FlexiPage|Flow|Group|Layout|Li
      ghtningComponentBundle|PermissionSet|PermissionSetGroup|Queue|Report|SharingRules|StaticResource>

  --output-file=<value>
      (required) Path to write the generated document to.

  --output-format=<option>
      [default: html] Output format to render the document in.
      <options: html>

  --template-file=<value>
      Path to a custom Handlebars template to render instead of the built-in one.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a technical design document for a Salesforce project or org.

  Reads metadata (objects, fields, Apex, Lightning components, flows, permissions, and more) from a Salesforce DX
  project's source directory, or straight from an org, and renders a Confluence-storage-format technical design document
  covering the data model, security model, groups/queues/permissions, solution inventory, and custom code inventory.

EXAMPLES
  $ sf simply document generate --directory force-app --output-file technical-design-document.html

  $ sf simply document generate --directory force-app --output-file technical-design-document.html --template-file my-tdd-template.hbs

  Document an org instead of a source directory:

    $ sf simply document generate --target-org my-org --output-file technical-design-document.html

  Document only an org's objects and flows:

    $ sf simply document generate --target-org my-org --output-file technical-design-document.html --metadata \
      CustomObject --metadata Flow

FLAG DESCRIPTIONS
  -d, --directory=<value>  Salesforce project source directory to scan.

    Use either this flag or --target-org. When given, a configured default org is ignored.

  -o, --target-org=<value>

    Username or alias of the org to document, instead of a source directory. Uses your default org when --directory
    isn't given either.

    Only the org's own work is documented. Components of managed packages are left out, as are standard objects with no
    custom fields, record types, validation rules, or field sets, and the page layouts of both. Nothing in the org is
    changed.

    You need the Modify Metadata Through Metadata API Functions or Modify All Data permission in the org.

  --metadata=ApexClass|ApexPage|ApexTrigger|ApprovalProcess|AuraDefinitionBundle|CustomApplication|CustomLabels|CustomMetadata|CustomObject|Dashboard|DigitalExperienceBundle|EmailTemplate|ExperienceBundle|FlexiPage|Flow|Group|Layout|LightningComponentBundle|PermissionSet|PermissionSetGroup|Queue|Report|SharingRules|StaticResource...

    Metadata type to document. Repeat the flag for more than one. All supported types are documented by default.

    CustomObject covers fields, record types, field sets, and validation rules too. Sections for the types you leave out
    say "None". With --target-org, naming only the types you need also makes the command faster.

  --output-format=html  Output format to render the document in.

    Currently only `html` is supported. Reserved for future formats (e.g. Markdown).

  --template-file=<value>  Path to a custom Handlebars template to render instead of the built-in one.

    When specified, this template is rendered with the same scanned project data the built-in technical design document
    template receives, and can reuse the built-in `loud` and `lineBreaks` helpers. See this package's README "Custom
    Templates" section for the data shape.
```

_See code: [lib/commands/simply/document/generate.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-document@1.0.2/packages/simply-document/lib/commands/simply/document/generate.js)_
<!-- commandsstop -->

## Custom Templates

`diff` and `generate` both render a built-in [Handlebars](https://handlebarsjs.com/) template by default. Pass `--template-file` to render your own template instead — it's compiled against the exact same Handlebars instance as the built-in template, so it can use any partial or helper the built-in template uses, and receives the exact same data.

A template file is just Handlebars source (typically saved with an `.hbs` extension, though the extension itself doesn't matter — the file is read as plain text). You control the entire output, so a custom template can produce HTML, Markdown, or any other text.

Handlebars HTML-escapes every `{{value}}`: `&`, `<`, `>`, `"`, `'`, `` ` ``, and `=` become entities. That's right for HTML and Confluence storage format. For any other output, such as Markdown, use triple braces, `{{{value}}}`, to write a value as it is.

Only the Handlebars built-in helpers (`if`, `unless`, `each`, `with`, `lookup`, `log`) and the helpers and partials named below are available. A template can't register its own.

### `sf simply document diff --template-file`

The data passed to the template is a plain object keyed by **component type**, where each value is an array of changed-component records. A key is present only if at least one changed file mapped to that component type — check for a key's existence with `{{#if someKey}}` before iterating it, the same way the built-in template does.

There's one entry per changed file, so a component made of several files can appear more than once: an Apex class and its `-meta.xml` are two entries (`MyClass` and `MyClass.cls-meta`), and each changed field file is an entry for its object.

Each entry in a component type's array has this shape:

| Field               | Type   | Description                                                                        |
| ------------------- | ------ | ---------------------------------------------------------------------------------- |
| `componentName`     | string | The component's name (e.g. `MyClass`, `MyObject__c`).                              |
| `componentType`     | string | The component type key this entry is grouped under (same as its parent key).       |
| `changeType`        | string | One of `Added`, `Modified`, `Renamed`, `Deleted`, `Copied`.                        |
| `changeDescription` | string | `Renamed from <oldPath>` / `Copied from <oldPath>` for renames/copies, else empty. |
| `path`              | string | The changed file's path, as reported by `git diff`.                                |

The possible top-level keys are:

```
standardObjects, customObjects, customSettings, customMetadataTypes, customMetadata, platformEvents,
apexClasses, apexTriggers, visualforcePages, lightningComponents, auraComponents, flows, flexipages,
approvalProcesses, customApplications, customLabels, staticResources, dashboards, reports, emailTemplates,
digitalExperienceBundles, experienceBundles, groups, queues, permissionSets, permissionSetGroups, sharingRules
```

A `changeTable` partial is pre-registered and available to your template — pass it any one of the arrays above to render the same table the built-in template uses:

```handlebars
<h1>My Custom Change Report</h1>

<h2>Apex Classes</h2>
{{#if apexClasses}}
  {{> changeTable apexClasses}}
{{else}}
  <p>No Apex class changes.</p>
{{/if}}
```

### `sf simply document generate --template-file`

The data passed to the template is a single object with one array-valued field per metadata category (every field is always present, though it may be empty). Every array item at minimum has a `name` field (or, for a few types noted below, an equivalent identifying field); most other fields are optional and only populated when the underlying metadata has a value.

| Field                      | Item type                                                            |
| -------------------------- | -------------------------------------------------------------------- |
| `standardObjects`          | [Object](#object-item)                                               |
| `customObjects`            | [Object](#object-item)                                               |
| `customSettings`           | [Object](#object-item)                                               |
| `customMetadataTypes`      | [Object](#object-item)                                               |
| `platformEvents`           | [Object](#object-item)                                               |
| `customMetadata`           | `{ name, label? }`                                                   |
| `apexClasses`              | `{ name, status?, apiVersion? }`                                     |
| `apexTriggers`             | `{ name, status?, apiVersion? }`                                     |
| `visualforcePages`         | `{ name, label?, description?, apiVersion? }`                        |
| `lightningComponents`      | `{ name, description?, apiVersion? }`                                |
| `auraComponents`           | `{ name, description?, apiVersion? }`                                |
| `flows`                    | `{ name, label?, processType?, description? }`                       |
| `flexipages`               | `{ name, masterLabel?, type? }`                                      |
| `approvalProcesses`        | `{ name, label?, active?, description? }`                            |
| `customApplications`       | `{ name, label?, description? }`                                     |
| `customLabels`             | `{ fullName?, shortDescription? }`                                   |
| `staticResources`          | `{ name, contentType?, cacheControl?, description? }`                |
| `dashboards`               | `{ name, folderName?, description? }`                                |
| `reports`                  | `{ name, folderName?, description? }`                                |
| `emailTemplates`           | `{ apiName, label?, type?, description? }`                           |
| `digitalExperienceBundles` | `{ name }`                                                           |
| `experienceBundles`        | `{ name }`                                                           |
| `groups`                   | `{ apiName?, label?, doesIncludeBosses? }`                           |
| `queues`                   | `{ name, label?, doesSendEmailToMembers?, queueObjects?: string[] }` |
| `permissionSets`           | `{ name, label?, description? }`                                     |
| `permissionSetGroups`      | `{ name, label?, description? }`                                     |
| `sharingRules`             | `{ label?, fullName?, object?, type?, accessLevel?, description? }`  |

#### Object item

`standardObjects`, `customObjects`, `customSettings`, `customMetadataTypes`, and `platformEvents` all share this shape (they're all backed by `CustomObject`-family metadata):

| Field                  | Type                    | Description                                                                                                                                                                                     |
| ---------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                 | string                  | API name.                                                                                                                                                                                       |
| `label`                | string?                 | Label.                                                                                                                                                                                          |
| `miniDescription`      | string?                 | The object's description, with the org's `description: ... usage notes: ...` convention stripped down to just the description portion (or the raw description, if that convention wasn't used). |
| `sharingModel`         | string?                 | Internal sharing model (custom objects only).                                                                                                                                                   |
| `externalSharingModel` | string?                 | External sharing model (custom objects only).                                                                                                                                                   |
| `customSettingsType`   | string?                 | Set only for custom settings (`List` or `Hierarchy`).                                                                                                                                           |
| `eventType`            | string?                 | Set only for platform events.                                                                                                                                                                   |
| `publishBehavior`      | string?                 | Set only for platform events.                                                                                                                                                                   |
| `recordTypes`          | `RecordTypeItem[]?`     | `{ fullName, label?, active?, description? }`                                                                                                                                                   |
| `layouts`              | `LayoutItem[]?`         | `{ nameOnly? }`                                                                                                                                                                                 |
| `customFields`         | `CustomFieldItem[]?`    | See below.                                                                                                                                                                                      |
| `fieldSets`            | `FieldSetItem[]?`       | `{ fullName, label?, description?, displayedFields?: Array<{ field? }> }`                                                                                                                       |
| `validationRules`      | `ValidationRuleItem[]?` | `{ fullName, active?, description? }`                                                                                                                                                           |

A field in `customFields` has this shape:

| Field             | Type    | Description                                                                                                                                                                  |
| ----------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fullName`        | string  | API name.                                                                                                                                                                    |
| `label`           | string? | Label.                                                                                                                                                                       |
| `type`            | string? | Display type — for `LongTextArea`/`Lookup`/`MasterDetail`/`Number`/`Text` fields this is already formatted as e.g. `Lookup(Account)`, `Number(18,0)`, ready to render as-is. |
| `required`        | string? | `"true"`/`"false"` (a string, not a boolean, matching the underlying metadata).                                                                                              |
| `externalId`      | string? | `"true"`/`"false"`.                                                                                                                                                          |
| `unique`          | string? | `"true"`/`"false"`.                                                                                                                                                          |
| `miniDescription` | string? | Same convention as the object's `miniDescription`.                                                                                                                           |

A `loud` helper is pre-registered and available to your template — it upper-cases a string, handy for rendering the `"true"`/`"false"` string fields above the way the built-in template does (`{{#if this.required}}{{loud this.required}}{{else}}FALSE{{/if}}`). It fails the render on a missing value, so guard an optional field with `{{#if}}` before passing it to `loud`. Note that `{{#if}}` is true for the string `"false"`, since any non-empty string is: test a `"true"`/`"false"` field by rendering it, not with `{{#if}}`.

A `lineBreaks` helper turns each line break in a value into `<br />`, so a description of several lines stays that way in HTML: `{{lineBreaks this.miniDescription}}`. It escapes the value first, and writes nothing for a missing one. Use it only for HTML output.

```handlebars
<h1>My Custom Technical Design Document</h1>

<h2>Apex Classes</h2>
<ul>
  {{#each apexClasses}}
    <li>{{this.name}}{{#if this.status}} ({{loud this.status}}){{/if}}</li>
  {{/each}}
</ul>

<h2>Custom Objects</h2>
{{#each customObjects}}
  <h3>{{this.label}}</h3>
  {{#each this.customFields}}
    <p>{{this.label}} — {{this.type}}</p>
  {{/each}}
{{/each}}
```

## License

Licensed under the [Apache-2.0](https://raw.githubusercontent.com/SimplySF/simply-plugins/main/LICENSE.txt) license.
