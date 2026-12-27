# summary

Generate Mermaid entity relationship diagrams for a Salesforce project or org.

# description

Read the objects in a Salesforce DX source directory, or straight from an org, and write Markdown with Mermaid ER diagrams showing objects and Lookup, Master-Detail, and Hierarchy relationships. A relationship that would close a cycle, such as a parent's lookup to one of its own Master-Detail children, is listed as an FK field in its object's box instead of drawn. Paste each block into Gliffy via Create from code → Mermaid, then use the diagram in Confluence.

Standard relationships such as Contact → Account aren't shown. Referenced objects that aren't in the project, or aren't the org's own, are included; objects with no relationships are listed separately. Custom settings, custom metadata types, and platform events are excluded.

Above --max-objects connected in-project objects, split into clusters. External and unrelated objects do not count toward the limit. Hub objects do not join clusters when splitting and can appear in several diagrams. The default hub is User; giving --hub replaces that default, so use --hub User --hub Account to keep both. Clusters that still exceed the limit are written with a warning.

# flags.output-file.summary

Path to write the generated Markdown to (overwrites existing files).

# flags.max-objects.summary

Maximum connected in-project objects before splitting into clusters.

# flags.hub.summary

Object API names (matched case-insensitively) that do not join clusters when splitting (replaces the User default).

# flags.title.summary

Title for the generated document (default: the name in sfdx-project.json, else the directory name; for an org, its alias or username).

# examples

- <%= config.bin %> <%= command.id %> --directory force-app --output-file erd.md

- <%= config.bin %> <%= command.id %> --directory force-app --output-file erd.md --max-objects 25 --hub User --hub Account

- <%= config.bin %> <%= command.id %> --directory force-app --output-file erd.md --title "Billing data model"

- <%= config.bin %> <%= command.id %> --target-org my-org --output-file erd.md

# info.wrote

Wrote %s diagram(s) to %s.

# info.noRelationships

No relationships found; wrote the object list to %s.

# info.noObjects

No objects found; wrote an empty document to %s.

# warning.unknownHub

Hub object(s) not found among the objects or their relationships and ignored: %s

# warning.oversized

%s has %s in-project objects, more than --max-objects (%s). Add a --hub to split it further.

# warning.skippedFields

Skipped %s relationship field(s) with no referenceTo: %s
