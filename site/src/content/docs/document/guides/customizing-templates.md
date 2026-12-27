---
title: Customizing templates
description: Write your own Handlebars templates for sf simply document diff and generate, with worked examples for Markdown release notes, a code-only change report, a data dictionary, and a security summary.
---

<!-- prettier-ignore-start -->
<!-- The examples below are copied verbatim from real runs; formatting would change what the templates output. -->

`sf simply document diff` and `sf simply document generate` render a built-in [Handlebars](https://handlebarsjs.com/) template that writes Confluence storage format. Pass `--template-file` and they render yours instead, with the same data. A template is a text file, so it can write HTML, Markdown, or anything else.

This guide walks through a few templates you can copy and adapt. Every field they use is listed in [Template data](/document/reference/template-data/).

## How a template is rendered

Save the template anywhere, for example `docs/templates/release-notes.md.hbs`, and pass it to the command:

```sh
sf simply document diff --from-tag v1.0.0 --to-tag v1.1.0 \
  --template-file docs/templates/release-notes.md.hbs \
  --output-file release-notes.md
```

```sh
sf simply document generate --directory force-app \
  --template-file docs/templates/data-dictionary.md.hbs \
  --output-file data-dictionary.md
```

Without `--output-file`, `diff` prints the report to the terminal. `generate` always needs `--output-file`.

Keep templates in the project's repository. They're then reviewed like any other change, and a pipeline can run the same command on every release.

## Release notes in Markdown (`diff`)

`diff` passes the template one array of changes per metadata type: `apexClasses`, `customObjects`, `flows`, and so on. A type is only present when something of that type changed, so wrap each section in `{{#if}}`.

```handlebars
# Release notes

{{#if apexClasses}}
## Apex classes

| Class | Change |
| --- | --- |
{{#each apexClasses}}
| `{{{componentName}}}` | {{changeType}}{{#if changeDescription}} ({{{changeDescription}}}){{/if}} |
{{/each}}

{{/if}}
{{#if customObjects}}
## Objects

| Object | Change |
| --- | --- |
{{#each customObjects}}
| `{{{componentName}}}` | {{changeType}} |
{{/each}}

{{/if}}
{{#if flows}}
## Flows

{{#each flows}}
- **{{{componentName}}}**: {{changeType}}
{{/each}}

{{/if}}
```

For a release that added `InvoiceMailer`, changed `InvoiceService`, and added a field to `Invoice__c`, this writes:

```markdown
# Release notes

## Apex classes

| Class | Change |
| --- | --- |
| `InvoiceMailer` | Added |
| `InvoiceMailer.cls-meta` | Added |
| `InvoiceService` | Modified |

## Objects

| Object | Change |
| --- | --- |
| `Invoice__c` | Added |
```

Two things to notice in the output:

- **Triple braces.** The template uses `{{{componentName}}}`, not `{{componentName}}`. Handlebars HTML-escapes double-brace values, so a name or description containing `&` would come out as `&amp;` in Markdown. Use triple braces whenever the output isn't HTML.
- **One row per changed file.** A class and its `-meta.xml` are two entries, and a new field is listed as a change to its object. `changeType` is the file's change, so a new field on an existing object appears as `Added` under the object.

### Every type, without listing them

To include every changed type without naming each one, loop over the data itself. `@key` is the type's name, and `{{else}}` on `#each` covers a release with no metadata changes:

```handlebars
# Changes

{{#each this}}
## {{@key}} ({{this.length}})

{{#each this}}
- {{changeType}}: `{{{path}}}`
{{/each}}

{{else}}
No metadata changes.
{{/each}}
```

```markdown
# Changes

## apexClasses (3)

- Added: `force-app/main/default/classes/InvoiceMailer.cls`
- Added: `force-app/main/default/classes/InvoiceMailer.cls-meta.xml`
- Modified: `force-app/main/default/classes/InvoiceService.cls`

## customObjects (1)

- Added: `force-app/main/default/objects/Invoice__c/fields/Customer__c.field-meta.xml`

## permissionSets (1)

- Added: `force-app/main/default/permissionsets/Billing_User.permissionset-meta.xml`
```

The headings are the data's keys (`apexClasses`), not display names. Name the sections yourself, as in the first template, when the output is for readers outside the team.

## A code-only change report for Confluence (`diff`)

A template can reuse the built-in `changeTable` partial, which renders the same Confluence table as the default report. This one keeps the default look but lists only code, for a review page that doesn't need configuration changes:

```handlebars
<h1>Code changes</h1>
<p>Only code is listed here. See the full change report for configuration changes.</p>

<h2>Apex classes</h2>
{{#if apexClasses}}
  {{> changeTable apexClasses}}
{{else}}
  <p>None</p>
{{/if}}

<h2>Apex triggers</h2>
{{#if apexTriggers}}
  {{> changeTable apexTriggers}}
{{else}}
  <p>None</p>
{{/if}}

<h2>Lightning web components</h2>
{{#if lightningComponents}}
  {{> changeTable lightningComponents}}
{{else}}
  <p>None</p>
{{/if}}
```

This output is HTML, so double braces, and the partial's own escaping, are what you want here.

## A data dictionary (`generate`)

`generate` passes one array per metadata category, and every category is always present. Objects carry their fields, so a data dictionary is a loop inside a loop:

```handlebars
# Data dictionary

{{#each customObjects}}
## {{{label}}} (`{{{name}}}`)

{{#if miniDescription}}
{{{miniDescription}}}

{{/if}}
{{#if customFields}}
| Field | API name | Type | Required | Description |
| --- | --- | --- | --- | --- |
{{#each customFields}}
| {{{label}}} | `{{{fullName}}}` | {{{type}}} | {{#if required}}{{loud required}}{{else}}FALSE{{/if}} | {{{miniDescription}}} |
{{/each}}
{{else}}
_No custom fields._
{{/if}}

{{/each}}
```

```markdown
# Data dictionary

## Invoice (`Invoice__c`)

An invoice sent to a customer & its status.

| Field | API name | Type | Required | Description |
| --- | --- | --- | --- | --- |
| Amount | `Amount__c` | Number(18,2) | TRUE | Total amount, tax included. |
| Customer | `Customer__c` | Lookup(Account) | FALSE | The billed account. |
```

`type` is already formatted for display (`Number(18,2)`, `Lookup(Account)`). `required` is the string `"true"` or `"false"`, or missing. The built-in `loud` helper upper-cases it, and the `{{#if}}` around it matters: `loud` fails the whole render on a missing value.

## A security summary (`generate`)

The same data covers the security model: sharing settings on each object, permission sets, permission set groups, and sharing rules.

```handlebars
<h1>Security model</h1>

<h2>Sharing settings</h2>
<table>
  <tr><th>Object</th><th>Internal</th><th>External</th></tr>
  {{#each customObjects}}
  <tr>
    <td>{{label}} ({{name}})</td>
    <td>{{#if sharingModel}}{{sharingModel}}{{else}}Not set{{/if}}</td>
    <td>{{#if externalSharingModel}}{{externalSharingModel}}{{else}}Not set{{/if}}</td>
  </tr>
  {{/each}}
</table>

<h2>Permission sets</h2>
<ul>
  {{#each permissionSets}}
  <li><strong>{{label}}</strong> ({{name}}){{#if description}}: {{description}}{{/if}}</li>
  {{else}}
  <li>None</li>
  {{/each}}
</ul>

<h2>Permission set groups</h2>
<ul>
  {{#each permissionSetGroups}}
  <li><strong>{{label}}</strong> ({{name}}){{#if description}}: {{description}}{{/if}}</li>
  {{else}}
  <li>None</li>
  {{/each}}
</ul>

<h2>Sharing rules</h2>
{{#if sharingRules}}
<table>
  <tr><th>Rule</th><th>Object</th><th>Type</th><th>Access</th></tr>
  {{#each sharingRules}}
  <tr><td>{{label}}</td><td>{{object}}</td><td>{{type}}</td><td>{{accessLevel}}</td></tr>
  {{/each}}
</table>
{{else}}
<p>None</p>
{{/if}}
```

## Pitfalls

- **Escaping.** `{{value}}` is HTML-escaped and `{{{value}}}` isn't. Use double braces for HTML and Confluence, triple braces for Markdown and plain text.
- **`"false"` is true.** Flags such as `required`, `externalId`, and `unique` are the strings `"true"` and `"false"`, and `{{#if}}` treats any non-empty string as true. `{{#if required}}` only tells you the field has a value. Render the value to show it.
- **No comparisons.** Only the Handlebars built-in helpers (`if`, `unless`, `each`, `with`, `lookup`, `log`) are available, plus `loud` and `lineBreaks` for `generate` and the `changeTable` partial for `diff`. A template can't register helpers of its own, so it can't, for example, show only `Deleted` changes. Choose sections by metadata type instead.
- **Optional fields.** Most fields are optional. Use `{{#if}}` or `{{else}}` to show something sensible when one is missing, and always before `loud`.
- **Whitespace.** A Handlebars block tag on a line of its own leaves no blank line behind, which keeps Markdown tables intact. Keep `{{#each}}` and `{{/each}}` on their own lines inside a table, as the examples do.

## Trying a template out

Run `diff` against two tags you already have, without `--output-file`, and the result prints to the terminal. Change the template, run it again. For `generate`, point `--directory` at the project's source folder and open the output file.

<!-- prettier-ignore-end -->
