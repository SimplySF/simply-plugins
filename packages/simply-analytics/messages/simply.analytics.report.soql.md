# summary

Convert a Salesforce report into the SOQL query for the same records.

# description

Reads a report from a `.report-meta.xml` file (`--file`) or from an org (`--report`), and prints the SOQL query that returns the same records: its columns, filters and filter logic, time frame, standard filters, cross filters, groupings and sort.

Standard output gets the query and nothing else, so it can be piped into `sf data query` or saved as a `.soql` file. Anything SOQL can't express, such as a bucket field, a row-level formula or a role hierarchy filter, is left out of the query and listed as a warning on standard error. Use `--strict` to fail instead.

A "My" report (for example, "My opportunities") becomes `OwnerId = '<ID>'`, using the ID of the target org's user, and the command says so on standard error. Without an org, that condition is left out with a warning.

Supported report types: any custom report type, and the standard Opportunities, Accounts, Contacts & Accounts, Leads and Cases report types. Joined reports aren't supported.

For a report from a file, custom report types and custom fields are read from the project the file is in. The target org, when there is one, supplies everything else, such as standard field types: without it, values on fields whose type isn't known are written as text, with a warning.

A summary or matrix report converts to one row per record, ordered by its groupings. Use `--aggregate` to group the rows instead, with `GROUP BY`, a record count, and each column's summaries.

# flags.file.summary

Path to a report's .report-meta.xml file.

# flags.report.summary

Report in the org to convert: its ID (00O...) or its full name, <FolderDeveloperName>/<ReportDeveloperName>.

# flags.target-org.summary

Org to read the report from, and to look up field types, custom report types and the running user in.

# flags.aggregate.summary

For a summary or matrix report, group the rows as the report does, with a record count and each column's summaries.

# flags.strict.summary

Fail if any part of the report can't be expressed in SOQL, instead of leaving it out with a warning.

# flags.output-file.summary

Write the query to this file instead of standard output.

# error.fileNotFound

Report file %s wasn't found.

# error.unreadableFile

Couldn't read report file %s: %s

# error.orgRequired

--report needs an org to read the report from, and none was given or set as the default.

# error.orgRequired.actions

- Pass --target-org, or set a default org with "sf config set target-org <alias>".

# error.strict

%s part(s) of the report couldn't be expressed in SOQL, and --strict was given: %s

# error.strict.actions

- Run without --strict to get the query with those parts left out.

# info.notice

Note: %s

# info.wroteFile

Wrote the query to %s.

# examples

- Convert a report in the project:

  <%= config.bin %> <%= command.id %> --file force-app/main/default/reports/Sales/Open_Pipeline.report-meta.xml

- Convert a report in an org, by ID:

  <%= config.bin %> <%= command.id %> --report 00O5e000008AbCdEAF --target-org my-org

- Convert a report by its full name, and run the query:

  sf data query --target-org my-org --query "$(<%= config.bin %> <%= command.id %> --report Sales/Open_Pipeline --target-org my-org)"

- Convert a summary report into a grouped query, and save it:

  <%= config.bin %> <%= command.id %> --report Sales/Pipeline_By_Stage --aggregate --output-file pipeline.soql

- Fail if anything can't be converted exactly:

  <%= config.bin %> <%= command.id %> --file force-app/main/default/reports/Sales/Open_Pipeline.report-meta.xml --target-org my-org --strict
