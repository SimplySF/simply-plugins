# summary

Generate permission sets from Salesforce source metadata.

# description

Scans a Salesforce project directory for custom objects, fields, tabs, and (optionally) record types, then generates a permission set XML file with a baseline of permissions determined by --type. An optional JSON --config file can override individual object, field, tab, record type, and user permission settings, as well as whether the permission set requires activation.

To regenerate every permission set in a project with one command, define each one in its own permission set build file: a JSON file whose name ends in .psbuild.json (for example config/app-admin.psbuild.json), with the same settings as one run of this command. "name", "type", "directory", and "output" are required; "label", "description", "includeRecordTypes", and "config" are optional. "config" is either a path to a --config file or the same overrides inline. Relative paths are resolved against the current directory, as they are for flags.

    {
      "name": "App_Admin",
      "type": "modify-all",
      "label": "App Admin",
      "directory": "force-app",
      "output": "force-app/main/default/permissionsets",
      "includeRecordTypes": true,
      "config": "config/app-admin-overrides.json"
    }

Then run the command with none of the flags that describe a single permission set. It builds the permission set defined by every .psbuild.json file under the current directory, skipping node_modules, .git, .sf, and .sfdx. Every file, including referenced override files and source directories, is validated before anything is written, no two files can define the same permission set name, and each source directory is scanned only once. The results table shows which file defined each permission set. If no .psbuild.json files are found, the command prints a warning and exits successfully. `sf simply cicd build check-permission-sets` finds the same files.

To check in CI that the committed permission sets still match their source metadata, add --check. It builds each permission set as usual but writes nothing: it compares each one with the file already at its output path and reports it as "up-to-date", "drifted", or "missing". If any permission set has drifted or is missing, the command exits with code 1. Formatting differences, such as indentation, line endings, or comments, don't count as drift, so files reformatted by Prettier still pass. Any other difference does, including hand edits and reordered entries.

How each object's access is decided: an object gets an object permission only when its .object-meta.xml file is in the source directory. For --type read-only and view-all, that object permission grants View All Fields, so its fields get no field permissions of their own; for modify-all, it doesn't, and every field gets an editable field permission. An object with fields but no .object-meta.xml file, typically a standard object such as Account, gets no object permission, and each of its fields gets its own field permission. A "viewAllFields" setting in the overrides' "objectPermissions" replaces the baseline. Required and master-detail fields never get field permissions.

The scan reads every file that "sf project deploy start" would deploy from the directory. It honors .forceignore but not .gitignore. So an .object-meta.xml file that "sf project retrieve start" left in a git-ignored folder still changes the generated permission set, for example granting View All Fields on Account, or with modify-all, Modify All Records on Account. Whenever a file that decided an object's access is untracked or ignored by git, the command warns and names the file. If it shouldn't be there, delete it or add it to .forceignore.

To see how each object's access was decided, add --explain. For each permission set it prints one row per object: its field access (viewAllFields, a number of field permissions, or none), why, the file that decided it, and that file's git status. --explain writes nothing. With --check, it also checks as usual, so a drift failure in CI explains itself.

# flags.type.summary

Baseline permission type

# flags.type.description

The baseline permission level to generate: 'read-only' grants read access to all discovered objects and fields, 'view-all' additionally grants view-all-records, and 'modify-all' grants full CRUD and modify-all-records access. Required to build a single permission set.

# flags.name.summary

API name for the permission set

# flags.name.description

The API name for the generated permission set; also used to derive the output filename. Required to build a single permission set.

# flags.directory.summary

Path to the Salesforce project directory

# flags.directory.description

The path to the Salesforce source directory to scan for custom objects, fields, tabs, and record types. Required to build a single permission set.

# flags.config.summary

Path to a permission set configuration file

# flags.config.description

The path to a JSON file that overrides individual object, field, tab, record type, and user permission settings, as well as whether the permission set requires activation, on top of the --type baseline.

# flags.output.summary

Output directory

# flags.output.description

The directory to write the generated permission set XML file to. Required to build a single permission set.

# flags.include-record-types.summary

Include record type visibilities

# flags.include-record-types.description

Automatically include record type visibilities discovered from the source metadata, marked as visible by default.

# flags.label.summary

Label for the permission set

# flags.description.summary

Description for the permission set

# flags.check.summary

Check that the generated permission sets are up to date, without writing them

# flags.explain.summary

Explain how each object's access was decided, without writing anything

# flags.explain.description

Print, for each permission set, one row per object: whether its fields are granted by View All Fields or by individual field permissions, why (the --type baseline, no .object-meta.xml in the source, or an override), the file that decided it, and whether git tracks that file. Writes nothing. Combine with --check to check as usual and explain in the same run. Works with the single-permission-set flags, and without them.

# flags.check.description

Instead of writing each permission set, compare what would be generated with the file already at its output path. Exits with code 1 if any permission set has drifted or is missing. Works with the single-permission-set flags, and without them, which checks the permission set defined by every .psbuild.json file under the current directory.

# examples

- <%= config.bin %> <%= command.id %> --type read-only --name My_Read_Only_Access --directory force-app --output force-app/main/default/permissionsets

- <%= config.bin %> <%= command.id %> --type modify-all --name My_Admin_Access --directory force-app --config config/permission-overrides.json --output force-app/main/default/permissionsets --include-record-types

- Regenerate the permission set defined by every .psbuild.json file under the current directory:

  <%= config.bin %> <%= command.id %>

- In CI, fail if any permission set defined by a .psbuild.json file needs to be regenerated, without writing anything:

  <%= config.bin %> <%= command.id %> --check

- Explain how each object's access in every .psbuild.json file's permission set is decided, and from which files, without writing anything:

  <%= config.bin %> <%= command.id %> --explain

- In CI, fail on drift, explaining each permission set's access in the same run:

  <%= config.bin %> <%= command.id %> --check --explain

# error.missingRequiredFlags

Missing required flag(s): %s. Provide them, or omit all of the single permission set flags to build every .psbuild.json file under the current directory.

# error.invalidBuildFile

Permission set build file %s: %s

# error.legacyFormat

%s uses the old format, a "permissionSets" list, which is no longer supported. Split it into one .psbuild.json file per permission set, with each permission set's settings at the top level.

# error.duplicateName

Permission set %s is defined by both %s and %s. Each permission set must be defined by exactly one .psbuild.json file.

# error.invalidConfig

The configuration file %s is invalid: %s

# error.configNotFound

The configuration file %s does not exist.

# error.directoryNotFound

The source directory %s for permission set %s does not exist.

# error.scanFailed

Failed to scan the Salesforce project directory: %s

# info.readingConfig

Reading and validating configuration file...

# info.buildingPermissionSet

Building permission set %s...

# info.fileGenerated

Permission set successfully generated at %s

# info.filesGenerated

Successfully generated %s permission set(s).

# info.filesFound

Found %s permission set build file(s).

# info.checkingPermissionSet

Checking permission set %s...

# info.explainingPermissionSet

Explaining permission set %s...

# info.explanationHeader

%s (%stype %s)

# info.noObjects

No object or field permissions.

# info.omittedFields

Fields with no field permission because they're required or master-detail: %s

# explain.fieldPermission

%s field permission

# explain.fieldPermissions

%s field permissions

# explain.none

none

# explain.fieldFiles

%s (%s files)

# explain.reason.baseline

baseline (%s)

# explain.reason.noObjectMetadata

no .object-meta.xml in source

# explain.reason.configOverride

override (viewAllFields: %s)

# explain.reason.configOnly

override only

# info.upToDate

All %s permission set(s) are up to date.

# warning.drifted

%s of %s permission set(s) have drifted from their source metadata or are missing. Run this command without --check to regenerate them.

# warning.noFilesFound

No permission set build files (files ending in .psbuild.json) found under the current directory. Nothing to build.

# warning.untrackedSources

%s source file(s) that decided permission set contents aren't tracked by git:
%s
These are often left behind by "sf project retrieve start". If one shouldn't be there, delete it or add it to .forceignore; .gitignore doesn't keep it out of the scan. Run with --explain to see how each object's access was decided.

# warning.untrackedSourcesMore

...and %s more
