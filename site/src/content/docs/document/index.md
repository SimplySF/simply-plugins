---
title: Document
description: Generate technical design documents, release change reports, and entity relationship diagrams from a Salesforce DX project or an org.
---

`@simplysf/simply-document` turns a Salesforce DX project or an org into documentation: what it contains, what changed between two releases, and how its objects relate.

```sh
sf plugins install @simplysf/simply-document
```

## What it generates

| Command                                                                                    | Reads                                           | Writes                                                                                                          |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| [`sf simply document generate`](/document/reference/commands/#sf-simply-document-generate) | A source directory, e.g. `force-app`, or an org | A technical design document: data model, security model, groups and queues, and the solution and code inventory |
| [`sf simply document diff`](/document/reference/commands/#sf-simply-document-diff)         | Two git refs, e.g. `v1.0.0` and `v1.1.0`        | A change report: every changed component, grouped by metadata type                                              |
| [`sf simply document erd`](/document/reference/commands/#sf-simply-document-erd)           | A source directory or an org                    | Markdown with Mermaid entity relationship diagrams                                                              |

`generate` and `diff` write Confluence storage format by default, ready to paste into a Confluence page. Both take `--template-file` to render a template of your own instead, so the same data can become Markdown release notes, a data dictionary, or a page in your own layout.

## Documenting an org

`generate` and `erd` can read an org directly, so you don't need a repository for it:

```sh
sf simply document generate --target-org my-org --output-file technical-design-document.html
sf simply document erd --target-org my-org --output-file erd.md
```

An org holds far more than your own work, so some of it is left out:

- **Managed packages.** If you added your own fields, record types, field sets, or validation rules to a managed package's object, the object is documented with only those.
- **Standard objects nobody has customized.** A standard object is documented once it has a custom field, record type, field set, or validation rule.
- **Page layouts** of the objects left out above.

Unlocked packages are included. Nothing in the org is changed.

A large org can take several minutes. To document only part of it, name the metadata types you want, for example `--metadata CustomObject --metadata Flow`.

If you give neither `--directory` nor `--target-org`, the commands document your default org.

## Where to go next

- **[Customizing templates](/document/guides/customizing-templates/)**: worked examples of custom templates for `diff` and `generate`, and the pitfalls to avoid.
- **[Template data](/document/reference/template-data/)**: every field, partial, and helper a template can use.
- **[Commands](/document/reference/commands/)**: the flags and usage of each command.
