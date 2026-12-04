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

import fs from 'node:fs';
import { Messages } from '@salesforce/core';
import { SfCommand, Flags } from '@salesforce/sf-plugins-core';
import { requireConnection, targetOrgFlags } from '@simplysf/simply-plugin-kit';
import { EXPORT_APIS, exportRecords, type ExportApi } from '@simplysf/simply-data-core';
import { columnDelimiterFlag, lineEndingFlag, resolveLineEnding } from '../../../common/csvFormatFlags.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-data', 'simply.data.export');

export type DataExportResult = {
  api: ExportApi;
  /** The Bulk API 2.0 job, when `api` was `bulk2`. */
  jobId?: string;
  recordCount: number;
  outputFile: string;
};

/**
 * Writes a query's results to a CSV file, through the API the user picks. The engine is
 * `simply-data-core`'s `exportRecords`. See docs/design/0077-data-export-import.md.
 */
export default class DataExport extends SfCommand<DataExportResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly flags = {
    ...SfCommand.baseFlags,
    ...targetOrgFlags,
    ...columnDelimiterFlag,
    ...lineEndingFlag,
    query: Flags.string({
      char: 'q',
      summary: messages.getMessage('flags.query.summary'),
      exactlyOne: ['query', 'query-file'],
    }),
    'query-file': Flags.file({
      summary: messages.getMessage('flags.query-file.summary'),
      exists: true,
      exactlyOne: ['query', 'query-file'],
    }),
    'output-file': Flags.file({
      summary: messages.getMessage('flags.output-file.summary'),
      required: true,
    }),
    api: Flags.option({
      summary: messages.getMessage('flags.api.summary'),
      description: messages.getMessage('flags.api.description'),
      options: EXPORT_APIS,
      default: 'auto' as ExportApi,
    })(),
    'all-rows': Flags.boolean({
      summary: messages.getMessage('flags.all-rows.summary'),
    }),
    wait: Flags.integer({
      char: 'w',
      summary: messages.getMessage('flags.wait.summary'),
      default: 30,
      min: 1,
    }),
  };

  /** @returns The record count, the output file, and the Bulk job if there was one. */
  public async run(): Promise<DataExportResult> {
    const { flags } = await this.parse(DataExport);
    const connection = requireConnection(flags);
    const soql = flags.query ?? fs.readFileSync(flags['query-file']!, 'utf8').trim();

    this.spinner.start(messages.getMessage('info.exporting', [flags.api]));
    const { jobId, recordCount } = await exportRecords(connection, soql, flags['output-file'], {
      api: flags.api,
      scanAll: flags['all-rows'],
      columnDelimiter: flags['column-delimiter'],
      lineEnding: resolveLineEnding(flags['line-ending']),
      waitTimeout: flags.wait * 60 * 1000,
    });
    this.spinner.stop();

    this.log(messages.getMessage('info.complete', [recordCount, flags['output-file']]));
    return { api: flags.api, jobId, recordCount, outputFile: flags['output-file'] };
  }
}
