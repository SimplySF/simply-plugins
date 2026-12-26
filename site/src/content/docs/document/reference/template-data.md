---
title: 'Template data'
description: 'The data, partials, and helpers available to a custom --template-file for sf simply document diff and generate.'
---

`diff` and `generate` both render a built-in [Handlebars](https://handlebarsjs.com/) template by default. Pass `--template-file` to render your own template instead — it's compiled against the exact same Handlebars instance as the built-in template, so it can use any partial or helper the built-in template uses, and receives the exact same data.

A template file is just Handlebars source (typically saved with an `.hbs` extension, though the extension itself doesn't matter — the file is read as plain text). You control the entire output, so a custom template can produce HTML, Markdown, or any other text.

Handlebars HTML-escapes every `{{value}}`: `&`, `<`, `>`, `"`, `'`, `` ` ``, and `=` become entities. That's right for HTML and Confluence storage format. For any other output, such as Markdown, use triple braces, `{{{value}}}`, to write a value as it is.

Only the Handlebars built-in helpers (`if`, `unless`, `each`, `with`, `lookup`, `log`) and the helpers and partials named below are available. A template can't register its own.

## `sf simply document diff --template-file`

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

## `sf simply document generate --template-file`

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

### Object item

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
