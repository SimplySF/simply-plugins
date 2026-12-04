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

import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { type Connection, Org } from '@salesforce/core';
import { MockTestOrgData, TestContext } from '@salesforce/core/testSetup';
import { SfCommand } from '@salesforce/sf-plugins-core';
import sinon from 'sinon';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import ReportSoql from '../../../../../src/commands/simply/analytics/report/soql.js';

const REPORTS = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../../fixtures/project/force-app/main/default/reports/Sales',
);
const report = (name: string): string => path.join(REPORTS, `${name}.report-meta.xml`);

const USER_ID = '005000000000001AAA';

/** What the org answers: enough describe for the fixture reports, one report, and the running user. */
function fakeOrg(connection: Connection): Connection {
  const field = (name: string, type: string, referenceTo?: string, relationshipName?: string): object => ({
    name,
    type,
    referenceTo: referenceTo ? [referenceTo] : [],
    relationshipName: relationshipName ?? null,
  });
  const describes: Record<string, object> = {
    Opportunity: {
      name: 'Opportunity',
      fields: [
        field('Id', 'id'),
        field('Name', 'string'),
        field('Amount', 'currency'),
        field('CloseDate', 'date'),
        field('StageName', 'picklist'),
        field('IsClosed', 'boolean'),
        field('AccountId', 'reference', 'Account', 'Account'),
        field('OwnerId', 'reference', 'User', 'Owner'),
      ],
      childRelationships: [],
    },
    Account: {
      name: 'Account',
      fields: [
        field('Id', 'id'),
        field('Name', 'string'),
        field('Industry', 'picklist'),
        field('OwnerId', 'reference', 'User', 'Owner'),
      ],
      childRelationships: [{ relationshipName: 'Opportunities', childSObject: 'Opportunity', field: 'AccountId' }],
    },
    User: { name: 'User', fields: [field('Id', 'id'), field('Email', 'email')], childRelationships: [] },
  };
  // `metadata` is a getter on Connection, so it's redefined rather than assigned.
  Object.defineProperty(connection, 'metadata', {
    value: {
      read: (type: string, fullName: string) =>
        Promise.resolve(
          type === 'Report' && fullName === 'Sales/Won_Deals'
            ? {
                fullName,
                name: 'Won Deals',
                reportType: 'Opportunity',
                format: 'Tabular',
                columns: [{ field: 'OPPORTUNITY_NAME' }, { field: 'AMOUNT' }],
                filter: {
                  criteriaItems: [
                    { column: 'AMOUNT', operator: 'greaterThan', value: '1000', columnToColumn: 'false' },
                  ],
                },
              }
            : { fullName: '', name: '', reportType: '' },
        ),
    },
  });
  return Object.assign(connection, {
    query: (soql: string) =>
      Promise.resolve({ done: true, totalSize: 1, records: soql.includes('FROM User') ? [{ Id: USER_ID }] : [] }),
    describe: (name: string) => {
      const result = Object.entries(describes).find(([key]) => key.toLowerCase() === name.toLowerCase())?.[1];
      return result ? Promise.resolve(result) : Promise.reject(new Error(`sObject type '${name}' is not supported.`));
    },
  });
}

describe('simply analytics report soql', () => {
  const $$ = new TestContext({ sinon });
  const testOrg = new MockTestOrgData();
  let stdout: sinon.SinonSpy;
  let stderr: sinon.SinonSpy;
  let warn: sinon.SinonSpy;
  let scratch: string | undefined;

  beforeAll(async () => {
    await $$.stubAuths(testOrg);
  });

  afterEach(async () => {
    $$.restore();
    if (scratch) await rm(scratch, { recursive: true, force: true });
    scratch = undefined;
  });

  function stubOutput(withOrg = true): void {
    stdout = $$.SANDBOX.stub(SfCommand.prototype, 'log');
    stderr = $$.SANDBOX.stub(SfCommand.prototype, 'logToStderr');
    warn = $$.SANDBOX.spy(SfCommand.prototype, 'warn');
    if (!withOrg) return;
    const getConnection = $$.SANDBOX.stub(Org.prototype, 'getConnection');
    getConnection.callsFake(function (this: Org, apiVersion?: string): Connection {
      return fakeOrg(getConnection.wrappedMethod.call(this, apiVersion));
    });
  }

  const printed = (): string =>
    stdout
      .getCalls()
      .map((call) => call.args[0] as string)
      .join('\n');

  it('prints only the query, with the running user for "My" scope and the notice on standard error', async () => {
    stubOutput();
    const result = await ReportSoql.run(['--file', report('Fx_Opp_Tabular'), '--target-org', testOrg.username]);

    expect(result.soql).toContain(`AND OwnerId = '${USER_ID}'`);
    expect(result.soql).toContain('Amount > 1000');
    expect(result.warnings).toEqual([]);
    expect(printed()).toBe(result.soql);
    expect(stderr.firstCall.args[0]).toContain(`OwnerId is the ID of ${testOrg.username}`);
  });

  it('reads a custom report type from the project the file is in', async () => {
    stubOutput();
    const result = await ReportSoql.run(['--file', report('Fx_Crt_Inner'), '--target-org', testOrg.username]);

    expect(result.object).toBe('Opportunity');
    expect(result.soql.split('\n')[0]).toBe('SELECT Id, Account.Name, Account.Owner.Email, Name, Amount');
    expect(result.soql).toContain(`AND Account.OwnerId = '${USER_ID}'`);
  });

  it('without an org, converts what it can and warns on standard error about the rest', async () => {
    stubOutput(false);
    const result = await ReportSoql.run(['--file', report('Fx_Opp_Tabular')]);

    expect(result.soql).not.toContain('OwnerId');
    expect(result.warnings.map((warning) => warning.code)).toEqual(['scope']);
    expect(warn.firstCall.args[0]).toMatch(/^scope: /);
    expect(printed()).toBe(result.soql);
  });

  it('fails with --strict when anything is left out, printing no query', async () => {
    stubOutput(false);
    await expect(ReportSoql.run(['--file', report('Fx_Opp_Tabular'), '--strict'])).rejects.toThrow(
      /1 part\(s\) of the report couldn't be expressed in SOQL, and --strict was given: scope: /,
    );
    expect(stdout.called).toBe(false);
  });

  it('groups a summary report with --aggregate', async () => {
    stubOutput();
    const result = await ReportSoql.run([
      '--file',
      report('Fx_Opp_Summary'),
      '--aggregate',
      '--target-org',
      testOrg.username,
    ]);

    expect(result.mode).toBe('aggregate');
    expect(result.soql).toContain('GROUP BY StageName, CALENDAR_YEAR(CloseDate), CALENDAR_MONTH(CloseDate)');
  });

  it('refuses --aggregate on a tabular report', async () => {
    stubOutput();
    await expect(
      ReportSoql.run(['--file', report('Fx_Opp_Tabular'), '--aggregate', '--target-org', testOrg.username]),
    ).rejects.toMatchObject({ name: 'AggregateUnsupported' });
  });

  it('reads a report from the org by full name', async () => {
    stubOutput();
    const result = await ReportSoql.run(['--report', 'Sales/Won_Deals', '--target-org', testOrg.username]);

    expect(result.soql).toBe('SELECT Id, Name, Amount\nFROM Opportunity\nWHERE Amount > 1000');
  });

  it('says a report that is not in the org was not found', async () => {
    stubOutput();
    await expect(ReportSoql.run(['--report', 'Sales/Nope', '--target-org', testOrg.username])).rejects.toMatchObject({
      name: 'ReportNotFound',
      message: "Report Sales/Nope wasn't found.",
    });
  });

  it('says a file that does not exist was not found', async () => {
    stubOutput(false);
    await expect(ReportSoql.run(['--file', report('Nope')])).rejects.toThrow(
      /Report file .*Nope\.report-meta\.xml wasn't found\./,
    );
  });

  it('needs an org for --report', async () => {
    stubOutput(false);
    await expect(ReportSoql.run(['--report', 'Sales/Won_Deals'])).rejects.toThrow(/--report needs an org/);
  });

  it('refuses both --file and --report, or neither', async () => {
    stubOutput(false);
    await expect(ReportSoql.run(['--file', report('Fx_Opp_Tabular'), '--report', 'Sales/Won_Deals'])).rejects.toThrow();
    await expect(ReportSoql.run([])).rejects.toThrow();
  });

  it('writes only the query to --output-file', async () => {
    stubOutput();
    scratch = await mkdtemp(path.join(tmpdir(), 'report-soql-'));
    const outputFile = path.join(scratch, 'query.soql');
    const result = await ReportSoql.run([
      '--report',
      'Sales/Won_Deals',
      '--target-org',
      testOrg.username,
      '--output-file',
      outputFile,
    ]);

    expect(await readFile(outputFile, 'utf8')).toBe(`${result.soql}\n`);
    expect(result.outputFile).toBe(outputFile);
    expect(stdout.called).toBe(false);
    expect(stderr.lastCall.args[0]).toBe(`Wrote the query to ${outputFile}.`);
  });
});
