/*
 * Copyright (c) 2026, SimplySF.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import path from 'node:path';
import { Messages } from '@salesforce/core';
import { SfCommand, Flags } from '@salesforce/sf-plugins-core';
import { requireConnection, targetOrgFlags } from '@simplysf/simply-plugin-kit';
import { createCsvFileWriter, ensureDirectory, timestampForFileName } from '@simplysf/simply-core';
import {
  countCsvRows,
  estimateImportRequests,
  IMPORT_APIS,
  IMPORT_OPERATIONS,
  importRecords,
  readCsvRecords,
  validateImportOptions,
  type ImportApi,
  type ImportOperation,
  type ImportRecordsOptions,
} from '@simplysf/simply-data-core';
import { apiBudgetFlags, assertApiBudget } from '../../../common/apiBudgetFlag.js';
import { columnDelimiterFlag } from '../../../common/csvFormatFlags.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-data', 'simply.data.import');

/** How often, in records, the spinner's counts are refreshed. */
const PROGRESS_EVERY = 200;

export type DataImportResult = {
  api: ImportApi;
  operation: ImportOperation;
  /** The Bulk job IDs the import used. Empty over REST. */
  jobIds: string[];
  processed: number;
  successCount: number;
  errorCount: number;
  successFile: string;
  errorFile: string;
};

/**
 * Writes a CSV file's records to one object, through the API the user picks: REST, Bulk API v1, or
 * Bulk API 2.0. The engine is `simply-data-core`'s `importRecords`; this command adds the budget check,
 * progress, and the result files. See docs/design/0077-data-export-import.md.
 */
export default class DataImport extends SfCommand<DataImportResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly flags = {
    ...SfCommand.baseFlags,
    ...targetOrgFlags,
    ...apiBudgetFlags,
    ...columnDelimiterFlag,
    sobject: Flags.string({
      char: 's',
      summary: messages.getMessage('flags.sobject.summary'),
      required: true,
    }),
    file: Flags.file({
      char: 'f',
      summary: messages.getMessage('flags.file.summary'),
      description: messages.getMessage('flags.file.description'),
      required: true,
      exists: true,
    }),
    operation: Flags.option({
      summary: messages.getMessage('flags.operation.summary'),
      description: messages.getMessage('flags.operation.description'),
      options: IMPORT_OPERATIONS,
      default: 'insert' as ImportOperation,
    })(),
    'external-id': Flags.string({
      summary: messages.getMessage('flags.external-id.summary'),
    }),
    api: Flags.option({
      summary: messages.getMessage('flags.api.summary'),
      description: messages.getMessage('flags.api.description'),
      options: IMPORT_APIS,
      default: 'bulk2' as ImportApi,
    })(),
    'batch-size': Flags.integer({
      summary: messages.getMessage('flags.batch-size.summary'),
      description: messages.getMessage('flags.batch-size.description'),
    }),
    serial: Flags.boolean({
      summary: messages.getMessage('flags.serial.summary'),
      description: messages.getMessage('flags.serial.description'),
    }),
    wait: Flags.integer({
      char: 'w',
      summary: messages.getMessage('flags.wait.summary'),
      default: 30,
      min: 1,
    }),
    'results-dir': Flags.directory({
      summary: messages.getMessage('flags.results-dir.summary'),
      default: '.',
    }),
  };

  /** @returns The counts, the job IDs, and the result files. */
  public async run(): Promise<DataImportResult> {
    const { flags } = await this.parse(DataImport);
    const connection = requireConnection(flags);

    const options: ImportRecordsOptions = {
      sobject: flags.sobject,
      operation: flags.operation,
      api: flags.api,
      batchSize: flags['batch-size'],
      serial: flags.serial || undefined,
      externalIdField: flags['external-id'],
      waitTimeout: flags.wait * 60 * 1000,
    };
    // Flag combinations first: they cost nothing to check and nothing has been read yet.
    validateImportOptions(options);

    const csvOptions = { columnDelimiter: flags['column-delimiter'] };
    const rowCount = await countCsvRows(flags.file, csvOptions);
    await assertApiBudget(
      connection,
      estimateImportRequests(flags.api, rowCount, flags['batch-size']),
      flags['max-api-usage'],
      (message) => this.warn(message),
    );

    const header = await readHeader(flags.file, csvOptions);
    // Bulk API 2.0 returns only the columns it was sent, and a delete sends only Id.
    const resultColumns =
      flags.api === 'bulk2' && (flags.operation === 'delete' || flags.operation === 'hard-delete') ? ['Id'] : header;

    const resultsDir = ensureDirectory(flags['results-dir']);
    const stem = `${flags.sobject}-${flags.operation}-${timestampForFileName()}`;
    const successFile = path.join(resultsDir, `${stem}-success.csv`);
    const errorFile = path.join(resultsDir, `${stem}-error.csv`);
    const successWriter = createCsvFileWriter(successFile, [...resultColumns, 'sf__Id', 'sf__Created']);
    const errorWriter = createCsvFileWriter(errorFile, [...resultColumns, 'sf__Error']);

    const jobIds: string[] = [];
    let successCount = 0;
    let errorCount = 0;

    this.spinner.start(messages.getMessage('info.importing', [rowCount, flags.sobject, flags.api]));
    try {
      const results = importRecords(connection, readCsvRecords(flags.file, csvOptions), {
        ...options,
        onJob: (jobId) => {
          jobIds.push(jobId);
          this.spinner.status = messages.getMessage('info.job', [jobId]);
        },
      });

      for await (const result of results) {
        /* eslint-disable camelcase -- Bulk API result column names, kept so result files match sf's */
        if (result.success) {
          successCount++;
          await successWriter.write({
            ...result.record,
            sf__Id: result.id ?? '',
            sf__Created: String(result.created ?? false),
          });
        } else {
          errorCount++;
          await errorWriter.write({ ...result.record, sf__Error: result.error ?? '' });
        }
        /* eslint-enable camelcase */
        if ((successCount + errorCount) % PROGRESS_EVERY === 0) {
          this.spinner.status = messages.getMessage('info.progress', [successCount + errorCount, rowCount, errorCount]);
        }
      }
    } finally {
      await Promise.all([successWriter.end(), errorWriter.end()]);
      this.spinner.stop();
    }

    const processed = successCount + errorCount;
    this.log(messages.getMessage('info.complete', [processed, successCount, errorCount]));
    this.log(messages.getMessage('info.files', [successFile, errorFile]));
    if (errorCount > 0) {
      // Fail the run, as `sf data import bulk` does, but keep the counts in the --json result.
      this.warn(messages.getMessage('warning.failures', [errorCount, errorFile]));
      process.exitCode = 1;
    }

    return {
      api: flags.api,
      operation: flags.operation,
      jobIds,
      processed,
      successCount,
      errorCount,
      successFile,
      errorFile,
    };
  }
}

/**
 * Read a CSV's header, from its first row, without reading the rest.
 *
 * @param filePath - The CSV.
 * @param options - The column delimiter.
 * @returns The column names, or none for an empty file.
 */
async function readHeader(filePath: string, options: Parameters<typeof readCsvRecords>[1]): Promise<string[]> {
  for await (const record of readCsvRecords(filePath, options)) {
    return Object.keys(record);
  }
  return [];
}
