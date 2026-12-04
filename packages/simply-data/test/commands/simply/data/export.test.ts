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
import os from 'node:os';
import path from 'node:path';
import { MockTestOrgData, TestContext } from '@salesforce/core/testSetup';
import sinon from 'sinon';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DataExport from '../../../../src/commands/simply/data/export.js';

// The engine is tested in simply-data-core; here only the command's own work is under test.
const exportRecords = vi.hoisted(() => vi.fn());
vi.mock('@simplysf/simply-data-core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@simplysf/simply-data-core')>()),
  exportRecords,
}));

describe('simply data export', () => {
  const $$ = new TestContext({ sinon });
  const testOrg = new MockTestOrgData();
  let dir: string;

  beforeEach(async () => {
    await $$.stubAuths(testOrg);
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'data-export-'));
    exportRecords.mockReset();
    exportRecords.mockResolvedValue({ recordCount: 2, columns: ['Id'] });
  });

  afterEach(() => {
    $$.restore();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it('defaults to the automatic API and the shape of sf data export bulk', async () => {
    const outputFile = path.join(dir, 'out.csv');

    const result = await DataExport.run([
      '--query',
      'SELECT Id FROM Account',
      '--output-file',
      outputFile,
      '--target-org',
      testOrg.username,
    ]);

    const [, soql, file, options] = exportRecords.mock.calls[0] as [unknown, string, string, Record<string, unknown>];
    expect([soql, file]).toStrictEqual(['SELECT Id FROM Account', outputFile]);
    expect(options).toMatchObject({
      api: 'auto',
      scanAll: undefined,
      columnDelimiter: 'COMMA',
      lineEnding: os.EOL === '\r\n' ? 'CRLF' : 'LF',
      waitTimeout: 30 * 60 * 1000,
    });
    expect(result).toStrictEqual({ api: 'auto', jobId: undefined, recordCount: 2, outputFile });
  });

  it('reads the query from a file and passes the API and CSV options through', async () => {
    const queryFile = path.join(dir, 'q.soql');
    fs.writeFileSync(queryFile, 'SELECT Id FROM Contact\n');
    exportRecords.mockResolvedValue({ jobId: '750Q', recordCount: 5, columns: ['Id'] });

    const result = await DataExport.run([
      '--query-file',
      queryFile,
      '--output-file',
      path.join(dir, 'out.csv'),
      '--api',
      'bulk2',
      '--all-rows',
      '--column-delimiter',
      'TAB',
      '--line-ending',
      'CRLF',
      '--wait',
      '10',
      '--target-org',
      testOrg.username,
    ]);

    const [, soql, , options] = exportRecords.mock.calls[0] as [unknown, string, string, Record<string, unknown>];
    expect(soql).toBe('SELECT Id FROM Contact');
    expect(options).toMatchObject({
      api: 'bulk2',
      scanAll: true,
      columnDelimiter: 'TAB',
      lineEnding: 'CRLF',
      waitTimeout: 600_000,
    });
    expect(result).toMatchObject({ api: 'bulk2', jobId: '750Q', recordCount: 5 });
  });

  it('needs exactly one of --query and --query-file', async () => {
    await expect(
      DataExport.run(['--output-file', path.join(dir, 'out.csv'), '--target-org', testOrg.username]),
    ).rejects.toThrow(/Exactly one of the following must be provided/);
    expect(exportRecords).not.toHaveBeenCalled();
  });
});
