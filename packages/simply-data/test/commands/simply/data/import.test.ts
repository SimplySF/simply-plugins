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

/* eslint-disable camelcase -- Salesforce field names and Bulk API result columns */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parse } from 'csv-parse/sync';
import { Connection, SfError } from '@salesforce/core';
import { MockTestOrgData, TestContext } from '@salesforce/core/testSetup';
import sinon from 'sinon';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CsvRecord, ImportRecordResult, ImportRecordsOptions } from '@simplysf/simply-data-core';
import DataImport from '../../../../src/commands/simply/data/import.js';

// The engine is tested in simply-data-core; here only the command's own work is under test.
const engine = vi.hoisted(() => ({
  calls: [] as Array<{ records: CsvRecord[]; options: ImportRecordsOptions }>,
  respond: (record: CsvRecord, index: number): ImportRecordResult => ({
    record,
    success: true,
    id: `id${index}`,
    created: true,
  }),
}));

vi.mock('@simplysf/simply-data-core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@simplysf/simply-data-core')>()),
  async *importRecords(
    _connection: unknown,
    records: AsyncIterable<CsvRecord>,
    options: ImportRecordsOptions,
  ): AsyncGenerator<ImportRecordResult> {
    const all: CsvRecord[] = [];
    for await (const record of records) all.push(record);
    engine.calls.push({ records: all, options });
    if (options.api !== 'rest') options.onJob?.('750JOB');
    for (const [index, record] of all.entries()) yield engine.respond(record, index);
  },
}));

const FIXTURE = './test/reference-project/test-files/simply.data.import.csv';

describe('simply data import', () => {
  const $$ = new TestContext({ sinon });
  const testOrg = new MockTestOrgData();
  let resultsDir: string;
  let limits: sinon.SinonStub;

  beforeEach(async () => {
    await $$.stubAuths(testOrg);
    limits = $$.SANDBOX.stub(Connection.prototype, 'limits').resolves({
      DailyApiRequests: { Max: 15_000, Remaining: 15_000 },
    });
    resultsDir = fs.mkdtempSync(path.join(os.tmpdir(), 'data-import-'));
    engine.calls = [];
    engine.respond = (record, index) => ({ record, success: true, id: `id${index}`, created: true });
  });

  afterEach(() => {
    $$.restore();
    fs.rmSync(resultsDir, { recursive: true, force: true });
    process.exitCode = undefined;
  });

  const run = (...args: string[]): Promise<unknown> =>
    DataImport.run([
      '--sobject',
      'Account',
      '--file',
      FIXTURE,
      '--results-dir',
      resultsDir,
      '--target-org',
      testOrg.username,
      ...args,
    ]);

  function readCsv(file: string): CsvRecord[] {
    return parse<CsvRecord>(fs.readFileSync(file), { columns: true, bom: true });
  }

  it('defaults to an insert over Bulk API 2.0, as sf data import bulk does', async () => {
    await run();

    expect(engine.calls[0].options).toMatchObject({ sobject: 'Account', operation: 'insert', api: 'bulk2' });
    expect(engine.calls[0].options.batchSize).toBeUndefined();
    expect(engine.calls[0].options.waitTimeout).toBe(30 * 60 * 1000);
  });

  it('passes the API, batch size, serial mode, operation, external ID, and wait through', async () => {
    await run(
      '--api',
      'bulk',
      '--batch-size',
      '2000',
      '--serial',
      '--operation',
      'upsert',
      '--external-id',
      'Legacy_Id__c',
      '--wait',
      '5',
    );

    expect(engine.calls[0].options).toMatchObject({
      api: 'bulk',
      batchSize: 2000,
      serial: true,
      operation: 'upsert',
      externalIdField: 'Legacy_Id__c',
      waitTimeout: 5 * 60 * 1000,
    });
    expect(engine.calls[0].records).toHaveLength(3);
  });

  it('reads the file with the given column delimiter', async () => {
    const file = path.join(resultsDir, 'piped.csv');
    fs.writeFileSync(file, 'Name|Legacy_Id__c\nAcme, Inc|L-1\n');

    await DataImport.run([
      '--sobject',
      'Account',
      '--file',
      file,
      '--column-delimiter',
      'PIPE',
      '--results-dir',
      resultsDir,
      '--target-org',
      testOrg.username,
    ]);

    expect(engine.calls[0].records).toStrictEqual([{ Name: 'Acme, Inc', Legacy_Id__c: 'L-1' }]);
  });

  it('writes successes and failures to their own files, with the input columns, and exits 1 on any failure', async () => {
    engine.respond = (record, index): ImportRecordResult =>
      index === 1
        ? { record, success: false, error: 'DUPLICATE_VALUE: duplicate value found' }
        : { record, success: true, id: `id${index}`, created: index === 0 };

    const result = (await run('--api', 'rest', '--batch-size', '50')) as Record<string, unknown>;

    expect(result).toMatchObject({
      api: 'rest',
      operation: 'insert',
      jobIds: [],
      processed: 3,
      successCount: 2,
      errorCount: 1,
    });
    expect(path.basename(result.successFile as string)).toMatch(/^Account-insert-\d{8}_\d{6}-success\.csv$/);
    expect(readCsv(result.successFile as string)).toStrictEqual([
      { Id: '001000000000001AAA', Name: 'Acme', Legacy_Id__c: 'L-1', sf__Id: 'id0', sf__Created: 'true' },
      { Id: '001000000000003AAA', Name: 'Gamma', Legacy_Id__c: 'L-3', sf__Id: 'id2', sf__Created: 'false' },
    ]);
    expect(readCsv(result.errorFile as string)).toStrictEqual([
      {
        Id: '001000000000002AAA',
        Name: 'Beta',
        Legacy_Id__c: 'L-2',
        sf__Error: 'DUPLICATE_VALUE: duplicate value found',
      },
    ]);
    expect(process.exitCode).toBe(1);
  });

  it('exits 0 and reports the Bulk job when everything succeeds', async () => {
    const result = (await run('--api', 'bulk')) as Record<string, unknown>;

    expect(result).toMatchObject({ jobIds: ['750JOB'], successCount: 3, errorCount: 0 });
    expect(process.exitCode).toBeUndefined();
  });

  it('writes only Id plus the result column for a Bulk API 2.0 delete, which returns only what it was sent', async () => {
    engine.respond = (record): ImportRecordResult => ({
      record: { Id: record.Id },
      success: true,
      id: record.Id,
      created: false,
    });

    const result = (await run('--operation', 'delete')) as Record<string, unknown>;

    expect(readCsv(result.successFile as string)[0]).toStrictEqual({
      Id: '001000000000001AAA',
      sf__Id: '001000000000001AAA',
      sf__Created: 'false',
    });
  });

  it('rejects incompatible flags before reading the file or checking the budget', async () => {
    await expect(run('--api', 'bulk2', '--batch-size', '100')).rejects.toMatchObject({
      name: 'BatchSizeNotSupportedError',
    });
    await expect(run('--api', 'rest', '--serial')).rejects.toMatchObject({ name: 'SerialNotSupportedError' });
    await expect(run('--operation', 'upsert')).rejects.toMatchObject({ name: 'MissingExternalIdError' });
    await expect(run('--api', 'rest', '--operation', 'hard-delete')).rejects.toMatchObject({
      name: 'HardDeleteNotSupportedError',
    });

    expect(engine.calls).toHaveLength(0);
    expect(limits.called).toBe(false);
  });

  it('refuses to start, writing nothing, when the import exceeds the API budget', async () => {
    limits.resolves({ DailyApiRequests: { Max: 15_000, Remaining: 10 } });

    // 3 rows, one per REST request: 3 requests against a budget of 20% of 10 = 2.
    try {
      await run('--api', 'rest', '--batch-size', '1');
      expect.fail('should have thrown ApiBudgetExceededError');
    } catch (error) {
      expect((error as SfError).name).toBe('ApiBudgetExceededError');
    }

    expect(engine.calls).toHaveLength(0);
    expect(fs.readdirSync(resultsDir)).toStrictEqual([]);
  });
});
