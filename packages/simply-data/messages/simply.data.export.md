# summary

Export a query's results to a CSV file, choosing the API.

# description

Works like "sf data export bulk", which always uses Bulk API 2.0, but you choose the API:

- auto (the default): the REST API at or under 2,000 records, Bulk API 2.0 above. It counts the records first, which costs one extra API request.
- rest: always the REST API. Use it for queries Bulk API 2.0 can't run, such as aggregate functions or OFFSET, and for small queries where a Bulk job's startup time dominates.
- bulk2: always Bulk API 2.0. It skips the count request.

The file has the same shape as "sf data export bulk" writes: relationship fields as dotted columns (Owner.Name), and an empty cell for null. The columns follow the query's SELECT list. Subqueries and TYPEOF can't be written as CSV columns, so they're rejected.

# flags.query.summary

SOQL query to run.

# flags.query-file.summary

File containing the SOQL query to run.

# flags.output-file.summary

CSV file to write the records to.

# flags.api.summary

API to run the query through: auto, rest, or bulk2.

# flags.api.description

auto uses the REST API at or under 2,000 records and Bulk API 2.0 above.

# flags.all-rows.summary

Include deleted and archived records.

# flags.wait.summary

Minutes to wait for a Bulk job to finish.

# info.exporting

Exporting records via %s

# info.complete

Wrote %s records to %s.

# examples

- Export accounts, letting the command choose the API:

  <%= config.bin %> <%= command.id %> --query "SELECT Id, Name, Owner.Name FROM Account" --output-file accounts.csv --target-org myOrg

- Export an aggregate query, which only the REST API can run:

  <%= config.bin %> <%= command.id %> --query "SELECT StageName, COUNT(Id) total FROM Opportunity GROUP BY StageName" --output-file stages.csv --api rest --target-org myOrg

- Export with semicolons and Windows line endings, for Excel in some locales:

  <%= config.bin %> <%= command.id %> --query-file accounts.soql --output-file accounts.csv --column-delimiter SEMICOLON --line-ending CRLF --target-org myOrg
