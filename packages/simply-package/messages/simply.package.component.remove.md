# summary

Remove components from a package installed in an org, without deleting them from the org.

# description

Does what the Remove link on an installed package's View Components page in Setup does, for many components at once: each component stops belonging to the package but stays in the org, as unmanaged metadata. Use it to move metadata from one package to another, or to break up a package, before the package that will own the metadata next is installed. Only no-namespace unlocked packages are supported, because Setup offers Remove only for those. Salesforce has no API for this, so the command uses the Setup page with your org's access token.

Name each component the way package.xml does, as Type:FullName with a case-sensitive Metadata API type (CustomField:Account.Region__c), or by its 15- or 18-character record ID. You can also pass a package.xml with --manifest. Wildcard ("*") members aren't supported.

Every component is looked up before anything is removed, so one that doesn't exist in the org fails the whole run and nothing is removed. The command then shows what it will remove and asks for confirmation. A component that exists but isn't in the package is reported as "Not in package" and isn't an error, so running the same removal again is safe. Each removal is checked by reloading the page; one that didn't take is reported as "Failed", the rest still run, and the command exits with a non-zero code.

Removing a custom object doesn't remove its fields, validation rules, or list views from the package. Name them too, or run "sf simply package component list" afterwards to check what's left.

While the components are removed, a progress bar shows how many removals have been sent; the page is then reloaded to verify them. Without a terminal, or with --json, a progress line is written to stderr instead, at most every 10 seconds, so a long run in CI still shows it's moving.

The command asks for confirmation only in a terminal. With --json, or when there is no terminal (as in CI), pass --no-prompt, or the command stops without removing anything.

# flags.package.summary

The installed package: its name, its 0A3 installed-package ID, or its 033 subscriber package ID.

# flags.package.description

A name is matched exactly first, then without regard to case. When nothing matches, the error lists the packages installed in the org.

# flags.component.summary

A component to remove, as Type:FullName or a record ID. Repeat the flag for more than one.

# flags.component.description

The type is a Metadata API type name as package.xml uses it, and is case-sensitive: CustomField:Account.Region__c, ApexClass:MyClass, ValidationRule:Account.Require_Region. A 15- or 18-character record ID is used as is. Can't be used with --manifest.

# flags.manifest.summary

A package.xml that lists the components to remove.

# flags.manifest.description

Each member of each type becomes a Type:FullName component. A "*" member is refused, and so is a manifest with no members. Can't be used with --component.

# flags.concurrency.summary

How many components to remove at the same time.

# flags.concurrency.description

Every removal uses the components page as it was loaded once, so they can run side by side, and one reload of the page then checks them all. Lower it if Setup starts refusing requests; 1 removes one component at a time.

# flags.dry-run.summary

Show what would be removed, without removing anything.

# flags.no-prompt.summary

Remove without asking for confirmation. Required with --json or without a terminal.

# examples

- Remove an Apex class and a custom field from the "my-core" package in the org with alias "my-sandbox":

  <%= config.bin %> <%= command.id %> --target-org my-sandbox --package my-core --component ApexClass:AccountsService --component CustomField:Account.Region__c

- Show what would be removed for every component in a package.xml:

  <%= config.bin %> <%= command.id %> --target-org my-sandbox --package my-core --manifest manifest/package.xml --dry-run

- Remove them in CI, without a prompt:

  <%= config.bin %> <%= command.id %> --target-org production --package my-core --manifest manifest/package.xml --no-prompt

- Remove them two at a time:

  <%= config.bin %> <%= command.id %> --target-org my-sandbox --package my-core --manifest manifest/package.xml --concurrency 2

# info.resolving

Looking up the package and components

# info.header

%s (%s)

# info.dryRunSummary

Dry run: %s would be removed, %s not in the package. Nothing was removed.

# info.nothingToRemove

None of these components are in the package. Nothing to remove.

# info.cancelled

Cancelled. Nothing was removed.

# info.removing

Removing %s components

# info.progressTitle

Removing components

# info.progress

Sent %s of %s removals.

# info.verifying

Verifying removals

# info.summary

%s removed, %s not in the package, %s failed.

# prompt.confirm

Remove %s components from %s in %s? They stay in the org.

# errors.cannotPrompt

Can't ask for confirmation here, so nothing was removed.

# errors.cannotPrompt.actions

- Pass --no-prompt to remove the components without confirming.
- Pass --dry-run to see what would be removed.
