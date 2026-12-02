# summary

List the components of a package installed in an org.

# description

Lists every component of an installed package, as the package's View Components page in Setup shows it, with whether Setup offers a Remove link for it.

Names, parents, and types are the labels Setup shows, not API names: a custom field is listed by its field label, with its object's label as the parent. To remove a component with "sf simply package component remove", name it the way package.xml does (Type:FullName, such as CustomField:Account.Region__c), or use the ID from this list.

Setup can only remove components from a no-namespace unlocked package, so a package with a namespace is refused.

# flags.package.summary

The installed package: its name, its 0A3 installed-package ID, or its 033 subscriber package ID.

# flags.package.description

A name is matched exactly first, then without regard to case. When nothing matches, the error lists the packages installed in the org.

# examples

- List the components of the "my-core" package installed in the org with alias "my-sandbox":

  <%= config.bin %> <%= command.id %> --target-org my-sandbox --package my-core

- List them as JSON, by subscriber package ID:

  <%= config.bin %> <%= command.id %> --target-org my-sandbox --package 033xx00000000AAAAA --json

# info.loading

Loading the package's components page

# info.header

%s (%s)

# info.summary

%s components.
