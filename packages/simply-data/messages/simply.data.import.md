# summary

Import a CSV file's records into one object, choosing the API, batch size, and concurrency.

# description

Works like "sf data import bulk", but you choose the API, and with it how the load is batched. Also updates, upserts, and deletes, which "sf" splits across separate commands.

"sf data import bulk" always uses Bulk API 2.0, which takes no batch size and always runs in parallel. Pick an API from the failure you're seeing:

- Automation (triggers, flows) hits CPU, SOQL, or DML limits: use --api rest with a --batch-size below 200. Each REST request is one transaction, so automation sees --batch-size records at a time. A smaller Bulk batch doesn't help here: Salesforce always runs automation for Bulk loads in chunks of 200 records.
- UNABLE_TO_LOCK_ROW errors: use --api bulk --serial, so the job's batches run one after another instead of competing for a parent record's lock.
- A batch exceeds Salesforce's 10-minute processing limit: use --api bulk with a smaller --batch-size.
- Nothing is failing: keep the default, --api bulk2. It makes the fewest requests.

The CSV's header row names the fields by API name. Relationship columns such as Account.External_Id__c work on every API.

How a cell clears a field depends on the API:

- --api bulk or bulk2: #N/A clears the field. A blank cell leaves it alone.
- --api rest: a blank cell is sent to Salesforce as an empty value, which can clear the field. #N/A is sent as text. To leave a field alone, remove its column from the file.

Results go to two CSV files in --results-dir: the successes, with sf__Id and sf__Created added, and the failures, with sf__Error added. Fix the failures file and pass it back as --file to retry them. If any record fails, the command exits with code 1 after writing both files.

# flags.sobject.summary

API name of the object to import into, such as Account or My_Object__c.

# flags.file.summary

CSV file of the records to import.

# flags.file.description

The header row names the fields by API name. An update or delete needs an Id column; an upsert needs a column for its --external-id field.

# flags.operation.summary

What to do with each record.

# flags.operation.description

"hard-delete" bypasses the Recycle Bin. It needs --api bulk or bulk2, and the "Bulk API Hard Delete" user permission.

# flags.external-id.summary

External ID field to match records on. Required for --operation upsert.

# flags.api.summary

API to load the records through: rest (sObject Collections), bulk (Bulk API v1), or bulk2 (Bulk API 2.0).

# flags.api.description

The default, bulk2, is what "sf data import bulk" uses. See the command description for when to choose another.

# flags.batch-size.summary

Records per request (--api rest, 1-200, default 200) or per batch (--api bulk, 1-10000, default 10000).

# flags.batch-size.description

Not available with --api bulk2, since Salesforce chunks Bulk API 2.0 data itself.

Over REST, each request is one transaction, so this is how many records triggers and flows see at once. Over Bulk API v1, it sets how many records each batch holds, but Salesforce still runs automation in chunks of 200.

# flags.serial.summary

Run the Bulk API v1 job's batches one at a time. Only with --api bulk.

# flags.serial.description

Use this when records that share a parent fail with UNABLE_TO_LOCK_ROW. REST requests already run one at a time, and Bulk API 2.0 always runs in parallel.

# flags.wait.summary

Minutes to wait for a Bulk job to finish.

# flags.results-dir.summary

Directory to write the success and failure CSV files to.

# info.importing

Importing %s records into %s via %s

# info.job

Bulk job %s

# info.progress

%s of %s records processed, %s failed

# info.complete

Processed %s records: %s succeeded, %s failed.

# info.files

Successes: %s
Failures: %s

# warning.failures

%s records failed. Their errors are in %s.

# examples

- Import accounts the same way "sf data import bulk" does:

  <%= config.bin %> <%= command.id %> --sobject Account --file accounts.csv --target-org myOrg

- Give the object's automation 50 records per transaction:

  <%= config.bin %> <%= command.id %> --sobject Contact --file contacts.csv --api rest --batch-size 50 --target-org myOrg

- Avoid lock errors with serial Bulk API v1 batches of 2,000:

  <%= config.bin %> <%= command.id %> --sobject Contact --file contacts.csv --api bulk --serial --batch-size 2000 --target-org myOrg

- Upsert on an external ID:

  <%= config.bin %> <%= command.id %> --sobject Account --file accounts.csv --operation upsert --external-id Legacy_Id__c --target-org myOrg
