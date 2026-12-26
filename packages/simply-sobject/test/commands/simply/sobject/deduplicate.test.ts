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

/* eslint-disable camelcase -- custom field names */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { SfError } from '@salesforce/core';
import { MockTestOrgData, TestContext } from '@salesforce/core/testSetup';
import * as simplyCore from '@simplysf/simply-core';
import sinon from 'sinon';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import SObjectDeduplicate from '../../../../src/commands/simply/sobject/deduplicate.js';

vi.mock('@simplysf/simply-core', async () => {
  const actual = await vi.importActual<typeof import('@simplysf/simply-core')>('@simplysf/simply-core');
  return { ...actual, queryTyped: vi.fn() };
});

describe('simply sobject deduplicate', () => {
  const $$ = new TestContext({ sinon });
  const testOrg = new MockTestOrgData();

  beforeAll(async () => {
    await $$.stubAuths(testOrg);
  });

  afterEach(() => {
    $$.restore();
    vi.mocked(simplyCore.queryTyped).mockReset();
  });

  it('should error without required --config flag', async () => {
    try {
      await SObjectDeduplicate.run(['--target-org', testOrg.username]);
      expect.fail('should have thrown Error');
    } catch (err) {
      const error = err as SfError;
      expect(error.message).to.include('Missing required flag');
      expect(error.message).to.include('config');
    }
  });

  it('should error when the config file fails schema validation', async () => {
    const tmpFile = path.join(os.tmpdir(), `simply-sobject-deduplicate-test-${Date.now()}.json`);
    fs.writeFileSync(tmpFile, JSON.stringify({ primaryObjectApiName: 'Account' }));

    try {
      await SObjectDeduplicate.run(['--target-org', testOrg.username, '--config', tmpFile]);
      expect.fail('should have thrown Error');
    } catch (err) {
      const error = err as SfError;
      expect(error.message).to.include('invalid');
    } finally {
      fs.rmSync(tmpFile, { force: true });
    }
  });

  it('should identify duplicates and replace lookups on associated objects using the bulk stream', async () => {
    const configFile = path.join(os.tmpdir(), `simply-sobject-deduplicate-config-${Date.now()}.json`);
    fs.writeFileSync(
      configFile,
      JSON.stringify({
        primaryObjectApiName: 'Contact',
        primaryObjectCompositeKeyField: 'DuplicateKey',
        primaryObjectCompositeKeyFields: ['Email'],
        primaryObjectFields: ['Id', 'Email'],
        associatedObjects: { Case: ['ContactId'] },
      }),
    );

    vi.mocked(simplyCore.queryTyped).mockImplementation(async function* (_conn, soql): AsyncGenerator<
      Record<string, unknown>
    > {
      if (soql.includes('FROM Case')) {
        yield { Id: 'c1', ContactId: '002', Contact: { Email: 'a@example.com' } };
      } else {
        yield { Id: '001', Email: 'a@example.com' };
        yield { Id: '002', Email: 'a@example.com' };
        yield { Id: '003', Email: 'b@example.com' };
      }
    });

    const outputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'simply-sobject-deduplicate-'));

    try {
      const result = await SObjectDeduplicate.run([
        '--target-org',
        testOrg.username,
        '--config',
        configFile,
        '--output-dir',
        outputDir,
      ]);

      expect(result.totalRecords).to.equal(3);
      expect(result.duplicateCount).to.equal(1);
      expect(result.uniqueCount).to.equal(2);
      expect(result.modifiedFiles).to.deep.equal([path.join(outputDir, 'Case_Modified.csv')]);

      const deleteContent = fs.readFileSync(result.deleteFile, 'utf-8');
      expect(deleteContent).to.include('002');
      expect(deleteContent).to.include('a@example.com');

      const modifiedContent = fs.readFileSync(path.join(outputDir, 'Case_Modified.csv'), 'utf-8');
      expect(modifiedContent).to.include('c1');
      expect(modifiedContent).to.include('001');

      expect(vi.mocked(simplyCore.queryTyped).mock.calls.map(([, soql]) => soql)[1]).to.equal(
        'SELECT Id,ContactId,Contact.Email FROM Case',
      );
      expect(vi.mocked(simplyCore.queryTyped)).toHaveBeenCalledTimes(2);
    } finally {
      fs.rmSync(configFile, { force: true });
      fs.rmSync(outputDir, { recursive: true, force: true });
    }
  });

  it('should build keys from numbers, checkboxes, parents, and null', async () => {
    const configFile = path.join(os.tmpdir(), `simply-sobject-deduplicate-typed-${Date.now()}.json`);
    fs.writeFileSync(
      configFile,
      JSON.stringify({
        primaryObjectApiName: 'Thing__c',
        primaryObjectCompositeKeyField: 'DuplicateKey',
        primaryObjectCompositeKeyFields: ['Size__c', 'Active__c', 'Owner.Name'],
        primaryObjectFields: ['Id'],
        associatedObjects: { Part__c: ['Thing__c'] },
      }),
    );

    vi.mocked(simplyCore.queryTyped).mockImplementation(async function* (_conn, soql): AsyncGenerator<
      Record<string, unknown>
    > {
      if (soql.includes('FROM Part__c')) {
        yield { Id: 'p1', Thing__c: '002', Thing__r: { Size__c: 0, Active__c: false, Owner: { Name: 'Ann' } } };
        yield { Id: 'p2', Thing__c: null, Thing__r: null };
      } else {
        yield { Id: '001', Size__c: 0, Active__c: false, Owner: { Name: 'Ann' } };
        yield { Id: '002', Size__c: 0, Active__c: false, Owner: { Name: 'Ann' } };
        yield { Id: '003', Size__c: null, Active__c: true, Owner: null };
      }
    });
    const warn = vi.spyOn(SObjectDeduplicate.prototype, 'warn').mockImplementation((input) => input);
    const outputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'simply-sobject-deduplicate-'));

    try {
      const args = ['--target-org', testOrg.username, '--config', configFile, '--output-dir', outputDir];
      const result = await SObjectDeduplicate.run(args);

      expect(fs.readFileSync(result.uniqueFile, 'utf-8')).to.equal('Id,DuplicateKey\n001,0_false_Ann\n003,_true_\n');
      expect(fs.readFileSync(result.deleteFile, 'utf-8')).to.equal('Id,DuplicateKey\n002,0_false_Ann\n');
      expect(fs.readFileSync(result.modifiedFiles[0], 'utf-8')).to.equal('Id,Thing__c\np1,001\n');

      // 0 and false are values, not blanks.
      expect(warn).toHaveBeenCalledTimes(1);
      expect(warn.mock.calls[0][0]).to.include('003').and.to.include('Size__c,Owner.Name');
    } finally {
      warn.mockRestore();
      fs.rmSync(configFile, { force: true });
      fs.rmSync(outputDir, { recursive: true, force: true });
    }
  });

  it('should keep the current value of lookups that do not change', async () => {
    const configFile = path.join(os.tmpdir(), `simply-sobject-deduplicate-lookups-${Date.now()}.json`);
    fs.writeFileSync(
      configFile,
      JSON.stringify({
        primaryObjectApiName: 'Contact',
        primaryObjectCompositeKeyField: 'DuplicateKey',
        primaryObjectCompositeKeyFields: ['Email'],
        primaryObjectFields: ['Id'],
        associatedObjects: { Visit__c: ['Host__c', 'Guest__c'] },
      }),
    );

    const survivor = { Email: 'a@example.com' };
    const other = { Email: 'b@example.com' };
    const notQueried = { Email: 'z@example.com' };
    vi.mocked(simplyCore.queryTyped).mockImplementation(async function* (_conn, soql): AsyncGenerator<
      Record<string, unknown>
    > {
      if (soql.includes('FROM Visit__c')) {
        yield { Id: 'v1', Host__c: '002', Host__r: survivor, Guest__c: '003', Guest__r: other };
        yield { Id: 'v2', Host__c: '002', Host__r: survivor, Guest__c: '009', Guest__r: notQueried };
        yield { Id: 'v3', Host__c: '003', Host__r: other, Guest__c: '009', Guest__r: notQueried };
        yield { Id: 'v4', Host__c: null, Host__r: null, Guest__c: '002', Guest__r: survivor };
      } else {
        yield { Id: '001', ...survivor };
        yield { Id: '002', ...survivor };
        yield { Id: '003', ...other };
      }
    });
    const outputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'simply-sobject-deduplicate-'));

    try {
      const args = ['--target-org', testOrg.username, '--config', configFile, '--output-dir', outputDir];
      const result = await SObjectDeduplicate.run(args);

      // v3 needs no change, so it isn't listed. v4's Host__c is already empty in the org.
      expect(fs.readFileSync(result.modifiedFiles[0], 'utf-8')).to.equal(
        'Id,Host__c,Guest__c\nv1,001,003\nv2,001,009\nv4,,001\n',
      );
    } finally {
      fs.rmSync(configFile, { force: true });
      fs.rmSync(outputDir, { recursive: true, force: true });
    }
  });
});
