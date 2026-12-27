# summary

Generate a technical design document for a Salesforce project or org.

# description

Reads metadata (objects, fields, Apex, Lightning components, flows, permissions, and more) from a Salesforce DX project's source directory, or straight from an org, and renders a Confluence-storage-format technical design document covering the data model, security model, groups/queues/permissions, solution inventory, and custom code inventory.

# flags.output-file.summary

Path to write the generated document to.

# flags.template-file.summary

Path to a custom Handlebars template to render instead of the built-in one.

# flags.template-file.description

When specified, this template is rendered with the same scanned project data the built-in technical design document template receives, and can reuse the built-in `loud` and `lineBreaks` helpers. See this package's README "Custom Templates" section for the data shape.

# flags.metadata.summary

Metadata type to document. Repeat the flag for more than one. All supported types are documented by default.

# flags.metadata.description

CustomObject covers fields, record types, field sets, and validation rules too. Sections for the types you leave out say "None". With --target-org, naming only the types you need also makes the command faster.

# flags.output-format.summary

Output format to render the document in.

# flags.output-format.description

Currently only `html` is supported. Reserved for future formats (e.g. Markdown).

# examples

- <%= config.bin %> <%= command.id %> --directory force-app --output-file technical-design-document.html

- <%= config.bin %> <%= command.id %> --directory force-app --output-file technical-design-document.html --template-file my-tdd-template.hbs

- Document an org instead of a source directory:

  <%= config.bin %> <%= command.id %> --target-org my-org --output-file technical-design-document.html

- Document only an org's objects and flows:

  <%= config.bin %> <%= command.id %> --target-org my-org --output-file technical-design-document.html --metadata CustomObject --metadata Flow

# error.unsupportedOutputFormat

Unsupported output format: %s

# info.renderingDocument

Rendering technical design document...

# info.complete

Technical design document written to %s
