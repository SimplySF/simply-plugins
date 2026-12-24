# @simplysf/simply-data

[![NPM](https://img.shields.io/npm/v/@simplysf/simply-data?label=@simplysf/simply-data)](https://npmjs.com/@simplysf/simply-data) [![Downloads/week](https://img.shields.io/npm/dw/@simplysf/simply-data.svg)](https://npmjs.com/@simplysf/simply-data) [![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://raw.githubusercontent.com/SimplySF/simply-plugins/main/LICENSE.txt)

## Install

```bash
sf plugins install @simplysf/simply-data
```

## Issues

Please report any issues at https://github.com/SimplySF/simply-plugins/issues

## Contributing

This package is part of the [`@simplysf/simply`](https://github.com/SimplySF/simply-plugins) monorepo. See the repo's [CONTRIBUTING.md](https://github.com/SimplySF/simply-plugins/blob/main/CONTRIBUTING.md) for the repo structure, how to set up and build the project, our commit conventions, and how to submit a pull request. Please also read our [Code of Conduct](https://github.com/SimplySF/simply-plugins/blob/main/CODE_OF_CONDUCT.md).

## Commands

<!-- commands -->

- [`sf simply data export`](#sf-simply-data-export)
- [`sf simply data file upload`](#sf-simply-data-file-upload)
- [`sf simply data files download`](#sf-simply-data-files-download)
- [`sf simply data files upload`](#sf-simply-data-files-upload)
- [`sf simply data import`](#sf-simply-data-import)

## `sf simply data export`

Export a query's results to a CSV file, choosing the API.

```
USAGE
  $ sf simply data export -o <value> --output-file <value> [--json] [--flags-dir <value>] [--api-version <value>]
    [--column-delimiter BACKQUOTE|CARET|COMMA|PIPE|SEMICOLON|TAB] [--line-ending LF|CRLF] [-q <value>] [--query-file
    <value>] [--api auto|rest|bulk2] [--all-rows] [-w <value>]

FLAGS
  -o, --target-org=<value>         (required) Username or alias of the target org. Not required if the `target-org`
                                   configuration variable is already set.
  -q, --query=<value>              SOQL query to run.
  -w, --wait=<value>               [default: 30] Minutes to wait for a Bulk job to finish.
      --all-rows                   Include deleted and archived records.
      --api=<option>               [default: auto] API to run the query through: auto, rest, or bulk2.
                                   <options: auto|rest|bulk2>
      --api-version=<value>        Override the api version used for api requests made by this command
      --column-delimiter=<option>  [default: COMMA] Column delimiter of the CSV file.
                                   <options: BACKQUOTE|CARET|COMMA|PIPE|SEMICOLON|TAB>
      --line-ending=<option>       Line ending of the written CSV file. Defaults to CRLF on Windows and LF elsewhere.
                                   <options: LF|CRLF>
      --output-file=<value>        (required) CSV file to write the records to.
      --query-file=<value>         File containing the SOQL query to run.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Export a query's results to a CSV file, choosing the API.

  Works like "sf data export bulk", which always uses Bulk API 2.0, but you choose the API:

  - auto (the default): the REST API at or under 2,000 records, Bulk API 2.0 above. It counts the records first, which
  costs one extra API request.
  - rest: always the REST API. Use it for queries Bulk API 2.0 can't run, such as aggregate functions or OFFSET, and for
  small queries where a Bulk job's startup time dominates.
  - bulk2: always Bulk API 2.0. It skips the count request.

  The file has the same shape as "sf data export bulk" writes: relationship fields as dotted columns (Owner.Name), and
  an empty cell for null. The columns follow the query's SELECT list. Subqueries and TYPEOF can't be written as CSV
  columns, so they're rejected.

EXAMPLES
  Export accounts, letting the command choose the API:

    $ sf simply data export --query "SELECT Id, Name, Owner.Name FROM Account" --output-file accounts.csv \
      --target-org myOrg

  Export an aggregate query, which only the REST API can run:

    $ sf simply data export --query "SELECT StageName, COUNT(Id) total FROM Opportunity GROUP BY StageName" \
      --output-file stages.csv --api rest --target-org myOrg

  Export with semicolons and Windows line endings, for Excel in some locales:

    $ sf simply data export --query-file accounts.soql --output-file accounts.csv --column-delimiter SEMICOLON \
      --line-ending CRLF --target-org myOrg

FLAG DESCRIPTIONS
  --api=auto|rest|bulk2  API to run the query through: auto, rest, or bulk2.

    auto uses the REST API at or under 2,000 records and Bulk API 2.0 above.
```

_See code: [lib/commands/simply/data/export.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-data@3.2.1/packages/simply-data/lib/commands/simply/data/export.js)_

## `sf simply data file upload`

Upload a file to a Salesforce org.

```
USAGE
  $ sf simply data file upload -o <value> --file-path <value> [--json] [--flags-dir <value>] [--api-version <value>]
    [--max-api-usage <value>] [--first-publish-location-id <value>] [--title <value>]

FLAGS
  -o, --target-org=<value>                 (required) Username or alias of the target org. Not required if the
                                           `target-org` configuration variable is already set.
      --api-version=<value>                Override the api version used for api requests made by this command
      --file-path=<value>                  (required) Path to the file to upload. May be relative or absolute; only the
                                           file's name is sent to the org.
      --first-publish-location-id=<value>  Specify a record Id that the file should be linked to.
      --max-api-usage=<value>              [default: 20] Maximum percentage of the org's remaining API requests this run
                                           may consume.
      --title=<value>                      Specify the title for the file being uploaded.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Upload a file to a Salesforce org.

  Uploads a file to a Salesforce org.

  Only the file's name is sent to the org — Salesforce stores it as the ContentVersion's PathOnClient and derives
  FileExtension and FileType from it — so the local directory the file came from is never uploaded.

EXAMPLES
  $ sf simply data file upload --file-path fileToUpload.txt --target-org myTargetOrg

  $ sf simply data file upload --file-path fileToUpload.txt --first-publish-location-id 0019000000DmehK --target-org myTargetOrg

FLAG DESCRIPTIONS
  --max-api-usage=<value>  Maximum percentage of the org's remaining API requests this run may consume.

    Checked before any request is made, so a run that would exceed its budget stops without doing partial work. The
    percentage applies to the requests the org has left today, not to its daily maximum — an org that has already used
    most of its allocation gets a proportionally smaller budget.

    Note that uploading a file costs two API requests, not one: the upload itself, and a follow-up query for the
    resulting ContentDocumentId.

    A run that cannot finish within the org's remaining requests is refused regardless of this value. To allow a larger
    share, raise it; to allow the maximum, pass 100.

    If the org's remaining allocation can't be read — reading it falls back to the limits API, which needs the "View
    Setup and Configuration" permission — the command warns and proceeds rather than failing.
```

_See code: [lib/commands/simply/data/file/upload.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-data@3.2.1/packages/simply-data/lib/commands/simply/data/file/upload.js)_

## `sf simply data files download`

Download files from a Salesforce org.

```
USAGE
  $ sf simply data files download -o <value> --where-content-version <value> [--json] [--flags-dir <value>] [--api-version
    <value>] [--max-api-usage <value>] [--max-parallel-jobs <value>]

FLAGS
  -o, --target-org=<value>             (required) Username or alias of the target org. Not required if the `target-org`
                                       configuration variable is already set.
      --api-version=<value>            Override the api version used for api requests made by this command
      --max-api-usage=<value>          [default: 20] Maximum percentage of the org's remaining API requests this run may
                                       consume.
      --max-parallel-jobs=<value>      [default: 1] Maximum number of parallel jobs.
      --where-content-version=<value>  (required) WHERE clause for ContentVersion query.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Download files from a Salesforce org.

  Downloads files specified by a where clause for a ContentVersion query from a Salesforce org. By default, the plugin
  uses the REST API for the download as to allow for the streaming of large files without issue. This means that each
  file will use one REST API request.

EXAMPLES
  $ sf simply data files download --where-content-version "IsLatest=true" --target-org myTargetOrg

  $ sf simply data files download --where-content-version "IsLatest=true" --max-parallel-jobs 5 --target-org myTargetOrg

FLAG DESCRIPTIONS
  --max-api-usage=<value>  Maximum percentage of the org's remaining API requests this run may consume.

    Checked before any request is made, so a run that would exceed its budget stops without doing partial work. The
    percentage applies to the requests the org has left today, not to its daily maximum — an org that has already used
    most of its allocation gets a proportionally smaller budget.

    Note that uploading a file costs two API requests, not one: the upload itself, and a follow-up query for the
    resulting ContentDocumentId.

    A run that cannot finish within the org's remaining requests is refused regardless of this value. To allow a larger
    share, raise it; to allow the maximum, pass 100.

    If the org's remaining allocation can't be read — reading it falls back to the limits API, which needs the "View
    Setup and Configuration" permission — the command warns and proceeds rather than failing.

  --max-parallel-jobs=<value>  Maximum number of parallel jobs.

    By default the plugin will only process a single file download at a time. You can increase this value to allow for
    quasi concurrent downloads. Please note that setting this value too high can cause performance issues.

  --where-content-version=<value>  WHERE clause for ContentVersion query.

    Provide a WHERE clause to allow the plugin to specify which ContentVersion records should be downloaded.
```

_See code: [lib/commands/simply/data/files/download.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-data@3.2.1/packages/simply-data/lib/commands/simply/data/files/download.js)_

## `sf simply data files upload`

Upload files to a Salesforce org.

```
USAGE
  $ sf simply data files upload -o <value> --file-path <value> [--json] [--flags-dir <value>] [--api-version <value>]
    [--max-api-usage <value>] [--max-parallel-jobs <value>]

FLAGS
  -o, --target-org=<value>         (required) Username or alias of the target org. Not required if the `target-org`
                                   configuration variable is already set.
      --api-version=<value>        Override the api version used for api requests made by this command
      --file-path=<value>          (required) Path to the csv file that specifies the upload.
      --max-api-usage=<value>      [default: 20] Maximum percentage of the org's remaining API requests this run may
                                   consume.
      --max-parallel-jobs=<value>  [default: 1] Maximum number of parallel jobs.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Upload files to a Salesforce org.

  Uploads files specified by a csv to a Salesforce org. By default, the plugin uses the REST API for the upload as the
  Bulk API is limited in its payload size. This means that each file will use one REST API request.

EXAMPLES
  $ sf simply data files upload --file-path filesToUpload.csv --target-org myTargetOrg

  $ sf simply data files upload --file-path filesToUpload.csv --max-parallel-jobs 5 --target-org myTargetOrg

FLAG DESCRIPTIONS
  --file-path=<value>  Path to the csv file that specifies the upload.

    The csv file must specify the columns PathOnClient and Title. Optionally, a FirstPublishLocationId can be specified
    to have it linked directly to a Salesforce record after upload.

    PathOnClient is the local path each file is read from, and may be relative or absolute. Only the file's name is sent
    to the org — Salesforce stores it as the ContentVersion's PathOnClient and derives FileExtension and FileType from
    it — so the local directory the file came from is never uploaded.

  --max-api-usage=<value>  Maximum percentage of the org's remaining API requests this run may consume.

    Checked before any request is made, so a run that would exceed its budget stops without doing partial work. The
    percentage applies to the requests the org has left today, not to its daily maximum — an org that has already used
    most of its allocation gets a proportionally smaller budget.

    Note that uploading a file costs two API requests, not one: the upload itself, and a follow-up query for the
    resulting ContentDocumentId.

    A run that cannot finish within the org's remaining requests is refused regardless of this value. To allow a larger
    share, raise it; to allow the maximum, pass 100.

    If the org's remaining allocation can't be read — reading it falls back to the limits API, which needs the "View
    Setup and Configuration" permission — the command warns and proceeds rather than failing.

  --max-parallel-jobs=<value>  Maximum number of parallel jobs.

    By default the plugin will only process a single file upload at a time. You can increase this value to allow for
    quasi concurrent uploads. Please note that setting this value too high can cause performance issues.
```

_See code: [lib/commands/simply/data/files/upload.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-data@3.2.1/packages/simply-data/lib/commands/simply/data/files/upload.js)_

## `sf simply data import`

Import a CSV file's records into one object, choosing the API, batch size, and concurrency.

```
USAGE
  $ sf simply data import -o <value> -s <value> -f <value> [--json] [--flags-dir <value>] [--api-version <value>]
    [--max-api-usage <value>] [--column-delimiter BACKQUOTE|CARET|COMMA|PIPE|SEMICOLON|TAB] [--operation
    insert|update|upsert|delete|hard-delete] [--external-id <value>] [--api rest|bulk|bulk2] [--batch-size <value>]
    [--serial] [-w <value>] [--results-dir <value>]

FLAGS
  -f, --file=<value>               (required) CSV file of the records to import.
  -o, --target-org=<value>         (required) Username or alias of the target org. Not required if the `target-org`
                                   configuration variable is already set.
  -s, --sobject=<value>            (required) API name of the object to import into, such as Account or My_Object__c.
  -w, --wait=<value>               [default: 30] Minutes to wait for a Bulk job to finish.
      --api=<option>               [default: bulk2] API to load the records through: rest (sObject Collections), bulk
                                   (Bulk API v1), or bulk2 (Bulk API 2.0).
                                   <options: rest|bulk|bulk2>
      --api-version=<value>        Override the api version used for api requests made by this command
      --batch-size=<value>         Records per request (--api rest, 1-200, default 200) or per batch (--api bulk,
                                   1-10000, default 10000).
      --column-delimiter=<option>  [default: COMMA] Column delimiter of the CSV file.
                                   <options: BACKQUOTE|CARET|COMMA|PIPE|SEMICOLON|TAB>
      --external-id=<value>        External ID field to match records on. Required for --operation upsert.
      --max-api-usage=<value>      [default: 20] Maximum percentage of the org's remaining API requests this run may
                                   consume.
      --operation=<option>         [default: insert] What to do with each record.
                                   <options: insert|update|upsert|delete|hard-delete>
      --results-dir=<value>        [default: .] Directory to write the success and failure CSV files to.
      --serial                     Run the Bulk API v1 job's batches one at a time. Only with --api bulk.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Import a CSV file's records into one object, choosing the API, batch size, and concurrency.

  Works like "sf data import bulk", but you choose the API, and with it how the load is batched. Also updates, upserts,
  and deletes, which "sf" splits across separate commands.

  "sf data import bulk" always uses Bulk API 2.0, which takes no batch size and always runs in parallel. Pick an API
  from the failure you're seeing:

  - Automation (triggers, flows) hits CPU, SOQL, or DML limits: use --api rest with a --batch-size below 200. Each REST
  request is one transaction, so automation sees --batch-size records at a time. A smaller Bulk batch doesn't help here:
  Salesforce always runs automation for Bulk loads in chunks of 200 records.
  - UNABLE_TO_LOCK_ROW errors: use --api bulk --serial, so the job's batches run one after another instead of competing
  for a parent record's lock.
  - A batch exceeds Salesforce's 10-minute processing limit: use --api bulk with a smaller --batch-size.
  - Nothing is failing: keep the default, --api bulk2. It makes the fewest requests.

  The CSV's header row names the fields by API name. Relationship columns such as Account.External_Id__c work on every
  API.

  How a cell clears a field depends on the API:

  - --api bulk or bulk2: #N/A clears the field. A blank cell leaves it alone.
  - --api rest: a blank cell is sent to Salesforce as an empty value, which can clear the field. #N/A is sent as text.
  To leave a field alone, remove its column from the file.

  Results go to two CSV files in --results-dir: the successes, with sf__Id and sf__Created added, and the failures, with
  sf__Error added. Fix the failures file and pass it back as --file to retry them. If any record fails, the command
  exits with code 1 after writing both files.

EXAMPLES
  Import accounts the same way "sf data import bulk" does:

    $ sf simply data import --sobject Account --file accounts.csv --target-org myOrg

  Give the object's automation 50 records per transaction:

    $ sf simply data import --sobject Contact --file contacts.csv --api rest --batch-size 50 --target-org myOrg

  Avoid lock errors with serial Bulk API v1 batches of 2,000:

    $ sf simply data import --sobject Contact --file contacts.csv --api bulk --serial --batch-size 2000 --target-org \
      myOrg

  Upsert on an external ID:

    $ sf simply data import --sobject Account --file accounts.csv --operation upsert --external-id Legacy_Id__c \
      --target-org myOrg

FLAG DESCRIPTIONS
  -f, --file=<value>  CSV file of the records to import.

    The header row names the fields by API name. An update or delete needs an Id column; an upsert needs a column for
    its --external-id field.

  --api=rest|bulk|bulk2

    API to load the records through: rest (sObject Collections), bulk (Bulk API v1), or bulk2 (Bulk API 2.0).

    The default, bulk2, is what "sf data import bulk" uses. See the command description for when to choose another.

  --batch-size=<value>

    Records per request (--api rest, 1-200, default 200) or per batch (--api bulk, 1-10000, default 10000).

    Not available with --api bulk2, since Salesforce chunks Bulk API 2.0 data itself.

    Over REST, each request is one transaction, so this is how many records triggers and flows see at once. Over Bulk
    API v1, it sets how many records each batch holds, but Salesforce still runs automation in chunks of 200.

  --max-api-usage=<value>  Maximum percentage of the org's remaining API requests this run may consume.

    Checked before any request is made, so a run that would exceed its budget stops without doing partial work. The
    percentage applies to the requests the org has left today, not to its daily maximum — an org that has already used
    most of its allocation gets a proportionally smaller budget.

    Note that uploading a file costs two API requests, not one: the upload itself, and a follow-up query for the
    resulting ContentDocumentId.

    A run that cannot finish within the org's remaining requests is refused regardless of this value. To allow a larger
    share, raise it; to allow the maximum, pass 100.

    If the org's remaining allocation can't be read — reading it falls back to the limits API, which needs the "View
    Setup and Configuration" permission — the command warns and proceeds rather than failing.

  --operation=insert|update|upsert|delete|hard-delete  What to do with each record.

    "hard-delete" bypasses the Recycle Bin. It needs --api bulk or bulk2, and the "Bulk API Hard Delete" user
    permission.

  --serial  Run the Bulk API v1 job's batches one at a time. Only with --api bulk.

    Use this when records that share a parent fail with UNABLE_TO_LOCK_ROW. REST requests already run one at a time, and
    Bulk API 2.0 always runs in parallel.
```

_See code: [lib/commands/simply/data/import.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-data@3.2.1/packages/simply-data/lib/commands/simply/data/import.js)_
<!-- commandsstop -->

## License

Licensed under the [Apache-2.0](https://raw.githubusercontent.com/SimplySF/simply-plugins/main/LICENSE.txt) license.
