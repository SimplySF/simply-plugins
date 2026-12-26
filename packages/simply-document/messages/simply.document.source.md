# flags.directory.summary

Salesforce project source directory to scan.

# flags.directory.description

Use either this flag or --target-org. When given, a configured default org is ignored.

# flags.target-org.summary

Username or alias of the org to document, instead of a source directory. Uses your default org when --directory isn't given either.

# flags.target-org.description

Only the org's own work is documented. Components of managed packages are left out, as are standard objects with no custom fields, record types, validation rules, or field sets, and the page layouts of both. Nothing in the org is changed.

You need the Modify Metadata Through Metadata API Functions or Modify All Data permission in the org.

# flags.wait.summary

Number of minutes to wait for each retrieve from the org.

# info.readingOrg

Reading metadata from the org...

# info.listing

listing components

# info.retrieving

retrieving components %s to %s of %s

# warning.notReturned

The document is missing a component that the org listed but didn't return: %s

# error.twoSources

--directory and --target-org can't be used together. Give the one you want to document.

# error.noSource

Nothing to document. Give a source directory with --directory, or an org with --target-org.

# error.retrieveFailed

Failed to retrieve metadata from the org, so no document was written: %s

# error.insufficientAccess

You don't have permission to read this org's metadata: %s

# error.insufficientAccess.actions

- Ask an administrator for the Modify Metadata Through Metadata API Functions or Modify All Data permission.
