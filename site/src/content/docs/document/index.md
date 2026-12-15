---
title: Document
description: Generate technical design documents, release change reports, and entity relationship diagrams from a Salesforce DX project.
---

`@simplysf/simply-document` turns a Salesforce DX project into documentation: what the project contains, what changed between two releases, and how its objects relate.

```sh
sf plugins install @simplysf/simply-document
```

## What it generates

| Command                                                                                    | Reads                                    | Writes                                                                                                          |
| ------------------------------------------------------------------------------------------ | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| [`sf simply document generate`](/document/reference/commands/#sf-simply-document-generate) | A source directory, e.g. `force-app`     | A technical design document: data model, security model, groups and queues, and the solution and code inventory |
| [`sf simply document diff`](/document/reference/commands/#sf-simply-document-diff)         | Two git refs, e.g. `v1.0.0` and `v1.1.0` | A change report: every changed component, grouped by metadata type                                              |
| [`sf simply document erd`](/document/reference/commands/#sf-simply-document-erd)           | A source directory                       | Markdown with Mermaid entity relationship diagrams                                                              |

`generate` and `diff` write Confluence storage format by default, ready to paste into a Confluence page. Both take `--template-file` to render a template of your own instead, so the same data can become Markdown release notes, a data dictionary, or a page in your own layout.

## Where to go next

- **[Customizing templates](/document/guides/customizing-templates/)**: worked examples of custom templates for `diff` and `generate`, and the pitfalls to avoid.
- **[Template data](/document/reference/template-data/)**: every field, partial, and helper a template can use.
- **[Commands](/document/reference/commands/)**: the flags and usage of each command.
