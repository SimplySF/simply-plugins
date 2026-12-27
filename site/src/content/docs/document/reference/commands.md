---
title: 'Commands'
description: 'Command reference for @simplysf/simply-document.'
---

```sh
sf plugins install @simplysf/simply-document
```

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
