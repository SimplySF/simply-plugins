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
import { fileURLToPath } from 'node:url';
import { Connection, Org, SfError } from '@salesforce/core';
import { MockTestOrgData, TestContext } from '@salesforce/core/testSetup';
import sinon from 'sinon';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import DocumentErd from '../../../../src/commands/simply/document/erd.js';
import DocumentGenerate from '../../../../src/commands/simply/document/generate.js';
import { type FakeOrg, type FakeOrgCalls, fakeMetadata, xml } from '../../../common/fakeOrg.js';

const fixture = fileURLToPath(new URL('../../../fixtures/erd-project/', import.meta.url));

const lookup = (name: string, to: string) =>
  `<fields><fullName>${name}</fullName><type>Lookup</type><referenceTo>${to}</referenceTo></fields>`;

const org: FakeOrg = {
  listed: {
    ApexClass: [{ fullName: 'Billing' }, { fullName: 'ns__Hidden', manageableState: 'installed' }],
    CustomObject: [{ fullName: 'Invoice__c' }, { fullName: 'Account' }],
    ValidationRule: [{ fullName: 'Account.Has_Region' }],
  },
  files: {
    'ApexClass:Billing': {
      'classes/Billing.cls': 'class Billing {}',
      'classes/Billing.cls-meta.xml': xml('ApexClass', '<apiVersion>65.0</apiVersion>'),
    },
    'CustomObject:Invoice__c': {
      'objects/Invoice__c.object': xml('CustomObject', `<label>Invoice</label>${lookup('Payer__c', 'Account')}`),
    },
  },
  objectParts: {
    'ValidationRule:Account.Has_Region': '<validationRules><fullName>Has_Region</fullName></validationRules>',
  },
};

describe('simply document sources', () => {
  const $$ = new TestContext({ sinon });
  const testOrg = new MockTestOrgData();
  let directory: string;
  let outputFile: string;

  beforeEach(async () => {
    await $$.stubAuths(testOrg);
    directory = fs.mkdtempSync(path.join(os.tmpdir(), 'simply-document-source-'));
    outputFile = path.join(directory, 'out');
  });
  afterEach(() => {
    $$.restore();
    fs.rmSync(directory, { recursive: true, force: true });
  });

  const connectTo = (fakeOrg: FakeOrg): FakeOrgCalls => {
    const { metadata, calls } = fakeMetadata(fakeOrg);
    $$.SANDBOX.stub(Connection.prototype, 'retrieveMaxApiVersion').resolves('65.0');
    // jsforce defines `metadata` on each connection, so there's no prototype member to stub.
    const getConnection = $$.SANDBOX.stub(Org.prototype, 'getConnection');
    getConnection.callsFake(function (this: Org, version?: string) {
      return Object.defineProperty(getConnection.wrappedMethod.call(this, version), 'metadata', {
        value: metadata,
        configurable: true,
      });
    });
    return calls;
  };
  const useDefaultOrg = () => $$.stubConfig({ 'target-org': testOrg.username });

  const commands = {
    generate: (args: string[]) => DocumentGenerate.run(args),
    erd: (args: string[]) => DocumentErd.run(args),
  };
  for (const [name, command] of Object.entries(commands)) {
    describe(name, () => {
      const run = (...args: string[]) => command([...args, '--output-file', outputFile]);

      it('reads the directory when a default org is configured', async () => {
        await useDefaultOrg();
        const calls = connectTo(org);
        const result = await run('--directory', fixture);
        expect(result.source).toEqual({ type: 'directory', directory: fixture });
        expect(calls.lists).toEqual([]);
      });

      it('reads the org that --target-org names', async () => {
        connectTo(org);
        const result = await run('--target-org', testOrg.username);
        expect(result.source).toEqual({ type: 'org', username: testOrg.username, orgId: testOrg.orgId });
        expect(fs.readFileSync(outputFile, 'utf8')).toContain('Invoice');
      });

      it('reads the default org when neither flag is given', async () => {
        await useDefaultOrg();
        connectTo(org);
        expect((await run()).source).toMatchObject({ type: 'org', username: testOrg.username });
      });

      it('rejects both flags together', async () => {
        await expect(run('--directory', fixture, '--target-org', testOrg.username)).rejects.toThrow(
          "can't be used together",
        );
      });

      it('names both flags when neither gives a source', async () => {
        await expect(run()).rejects.toThrow(/--directory.*--target-org/);
      });

      it('writes no document when the retrieve fails', async () => {
        connectTo({ ...org, retrieveError: 'Internal error' });
        await expect(run('--target-org', testOrg.username)).rejects.toThrow('no document was written: Internal error');
        expect(fs.existsSync(outputFile)).toBe(false);
      });

      it('says which permission is missing', async () => {
        const fault = Object.assign(new Error('insufficient access'), { errorCode: 'sf:INSUFFICIENT_ACCESS' });
        connectTo({ ...org, listed: { ...org.listed, CustomObject: fault } });
        const error = (await run('--target-org', testOrg.username).catch((e: unknown) => e)) as SfError;
        expect(error.message).toContain("don't have permission");
        expect(error.actions?.join()).toContain('Modify Metadata Through Metadata API Functions');
      });
    });
  }

  it('generate documents only the --metadata types, from either source', async () => {
    const calls = connectTo(org);
    const fromOrg = ['--target-org', testOrg.username, '--output-file', outputFile, '--metadata', 'ApexClass'];
    expect((await DocumentGenerate.run(fromOrg)).componentCount).toBe(1);
    expect(calls.lists).toEqual(['ApexClass']);

    const fromDirectory = ['--directory', fixture, '--output-file', outputFile];
    expect((await DocumentGenerate.run([...fromDirectory, '--metadata', 'ApexClass'])).componentCount).toBe(0);
    expect((await DocumentGenerate.run([...fromDirectory, '--metadata', 'CustomObject'])).componentCount).toBe(6);
  });

  it('generate keeps the line breaks of a field description', async () => {
    const described =
      '<fields><fullName>Note__c</fullName><type>Text</type><description>First\nSecond</description></fields>';
    connectTo({
      listed: { CustomObject: [{ fullName: 'Invoice__c' }] },
      files: { 'CustomObject:Invoice__c': { 'objects/Invoice__c.object': xml('CustomObject', described) } },
    });
    await DocumentGenerate.run(['--target-org', testOrg.username, '--output-file', outputFile]);
    expect(fs.readFileSync(outputFile, 'utf8')).toContain('<td>First<br />Second</td>');
  });

  it('generate warns about a component the org did not return', async () => {
    connectTo({ ...org, listed: { ApexClass: [{ fullName: 'Billing' }, { fullName: 'Gone' }] } });
    const warn = $$.SANDBOX.stub(DocumentGenerate.prototype, 'warn');
    await DocumentGenerate.run(['--target-org', testOrg.username, '--output-file', outputFile]);
    expect(warn.args.map(([warning]) => warning)).toEqual([expect.stringContaining("named 'Gone' cannot be found")]);
  });

  it('erd names the org, uses org wording, and ignores objects that only have other parts', async () => {
    const calls = connectTo(org);
    const run = (...args: string[]) =>
      DocumentErd.run(['--target-org', testOrg.username, '--output-file', outputFile, ...args]);
    const result = await run();
    const markdown = fs.readFileSync(outputFile, 'utf8');
    expect(markdown).toContain(`# Data model: ${testOrg.username.replaceAll('_', '\\_')}`);
    expect(markdown).toContain('Referenced, not documented here: Account');
    expect(markdown).not.toContain('DX source');
    expect(result).toMatchObject({ externalObjects: ['Account'], relationshipCount: 1 });
    expect(calls.lists).toEqual(['CustomObject', 'CustomField']);

    await run('--title', 'Billing');
    expect(fs.readFileSync(outputFile, 'utf8')).toContain('# Data model: Billing');
  });

  it('erd prefers the alias of the org in the title', async () => {
    connectTo(org);
    $$.stubAliases({ prod: testOrg.username });
    await DocumentErd.run(['--target-org', testOrg.username, '--output-file', outputFile]);
    expect(fs.readFileSync(outputFile, 'utf8')).toContain('# Data model: prod');
  });
});
