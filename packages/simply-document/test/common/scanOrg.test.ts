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
import type { Connection } from '@salesforce/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type OrgProgress, scanOrg, selectComponents } from '../../src/common/scanOrg.js';
import { DOCUMENTED_TYPES, type DocumentedType } from '../../src/common/scanProject.js';
import { type FakeOrg, type FakeOrgCalls, fakeMetadata, xml } from './fakeOrg.js';

const field = (name: string, type = 'Text') =>
  `<fields><fullName>${name}</fullName><label>${name} label</label><type>${type}</type></fields>`;

describe('selectComponents', () => {
  const select = (listed: Array<[string, string, string?]>, types: readonly DocumentedType[] = DOCUMENTED_TYPES) => {
    const { retrieve, nameOnly } = selectComponents(
      listed.map(([type, fullName, manageableState]) => ({ type, fullName, manageableState })),
      types,
    );
    const names = (components: typeof retrieve) => components.map(({ type, fullName }) => `${type}:${fullName}`).sort();
    return { retrieve: names(retrieve), nameOnly: names(nameOnly) };
  };

  it('retrieves custom objects, metadata types, and platform events whole', () => {
    expect(
      select([
        ['CustomObject', 'Invoice__c', 'unmanaged'],
        ['CustomObject', 'Setting__mdt'],
        ['CustomObject', 'Shipped__e'],
        ['CustomField', 'Invoice__c.Total__c'],
      ]).retrieve,
    ).toEqual(['CustomObject:Invoice__c', 'CustomObject:Setting__mdt', 'CustomObject:Shipped__e']);
  });

  it('retrieves only the customized parts of a standard object, and skips untouched ones', () => {
    expect(
      select([
        ['CustomObject', 'Account'],
        ['CustomObject', 'Contact'],
        ['CustomObject', 'Lead'],
        ['CustomField', 'Account.Region__c'],
        ['CustomField', 'Contact.LeadSource'],
        ['ValidationRule', 'Lead.Has_Email'],
      ]).retrieve,
    ).toEqual(['CustomField:Account.Region__c', 'ValidationRule:Lead.Has_Email']);
  });

  it('leaves out managed packages, except for what the org added to their objects', () => {
    expect(
      select([
        ['CustomObject', 'ns__Quote__c', 'installed'],
        ['CustomObject', 'ns__Other__c', 'installed'],
        ['CustomField', 'ns__Quote__c.ns__Total__c', 'installed'],
        ['CustomField', 'ns__Quote__c.Mine__c', 'unmanaged'],
        ['ApexClass', 'ns__Util', 'installed'],
        ['ApexClass', 'Mine', 'unmanaged'],
      ]).retrieve,
    ).toEqual(['ApexClass:Mine', 'CustomField:ns__Quote__c.Mine__c']);
  });

  it("keeps unlocked packages, and components in the org's own namespace", () => {
    expect(
      select([
        ['ApexClass', 'Unlocked', 'installedEditable'],
        ['ApexClass', 'own__Released', 'released'],
        ['CustomObject', 'own__Thing__c', 'beta'],
      ]).retrieve,
    ).toEqual(['ApexClass:Unlocked', 'ApexClass:own__Released', 'CustomObject:own__Thing__c']);
  });

  it("leaves out Salesforce's own apps", () => {
    expect(
      select([
        ['CustomApplication', 'standard__Sales'],
        ['CustomApplication', 'Billing'],
      ]).retrieve,
    ).toEqual(['CustomApplication:Billing']);
  });

  it('keeps the layouts of documented objects only', () => {
    const listed: Array<[string, string, string?]> = [
      ['CustomObject', 'Invoice__c'],
      ['CustomObject', 'Account'],
      ['CustomObject', 'Contact'],
      ['CustomField', 'Account.Region__c'],
      ['Layout', 'Invoice__c-Pre-Sales Layout'],
      ['Layout', 'Account-Account Layout'],
      ['Layout', 'Contact-Contact Layout'],
    ];
    const layouts = ['Layout:Account-Account Layout', 'Layout:Invoice__c-Pre-Sales Layout'];
    expect(select(listed).retrieve).toEqual(['CustomField:Account.Region__c', 'CustomObject:Invoice__c', ...layouts]);
    expect(select(listed, ['Layout']).retrieve).toEqual(layouts);
  });

  it('takes Experience Cloud bundles by name', () => {
    expect(
      select([
        ['ExperienceBundle', 'Portal'],
        ['DigitalExperienceBundle', 'site/Portal1'],
        ['Flow', 'F'],
      ]),
    ).toEqual({ retrieve: ['Flow:F'], nameOnly: ['DigitalExperienceBundle:site/Portal1', 'ExperienceBundle:Portal'] });
  });
});

describe('scanOrg', () => {
  let calls: FakeOrgCalls;
  let progress: OrgProgress[];
  let problems: string[];
  let temporary: string;
  let originalDirectory: string;

  beforeEach(() => {
    progress = [];
    problems = [];
    temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'simply-document-scan-org-'));
    vi.spyOn(os, 'tmpdir').mockReturnValue(temporary);
    originalDirectory = process.cwd();
  });
  afterEach(() => {
    process.chdir(originalDirectory);
    vi.restoreAllMocks();
    fs.rmSync(temporary, { recursive: true, force: true });
  });

  const scan = (org: FakeOrg, types?: DocumentedType[]) => {
    const fake = fakeMetadata(org);
    calls = fake.calls;
    const connection = {
      metadata: fake.metadata,
      getApiVersion: () => '65.0',
      version: '65.0',
      setApiVersion: () => {},
      retrieveMaxApiVersion: async () => '65.0',
      getAuthInfoFields: () => ({ orgId: '00D000000000001' }),
    } as unknown as Connection;
    return scanOrg(connection, {
      types,
      waitMinutes: 1,
      onProgress: (step) => progress.push(step),
      onWarning: (problem) => problems.push(problem),
    });
  };

  const classes = (count: number): FakeOrg => {
    const names = Array.from({ length: count }, (_, index) => `C${index}`);
    return {
      listed: { ApexClass: names.map((fullName) => ({ fullName })) },
      files: Object.fromEntries(
        names.map((name) => [
          `ApexClass:${name}`,
          {
            [`classes/${name}.cls`]: `class ${name} {}`,
            [`classes/${name}.cls-meta.xml`]: xml('ApexClass', '<apiVersion>65.0</apiVersion><status>Active</status>'),
          },
        ]),
      ),
    };
  };

  it('builds the same data a source directory gives', async () => {
    const data = await scan({
      listed: {
        CustomObject: [{ fullName: 'Invoice__c' }, { fullName: 'Account' }, { fullName: 'Contact' }],
        CustomField: [{ fullName: 'Invoice__c.Total__c' }, { fullName: 'Account.Region__c' }],
        ValidationRule: [{ fullName: 'Account.Has_Region' }],
        Layout: [{ fullName: 'Account-Sales %28EMEA%29 Layout' }, { fullName: 'Contact-Contact Layout' }],
        CustomLabels: [{ fullName: 'CustomLabels' }],
        ReportFolder: [{ fullName: 'Finance' }],
        'Report/Finance': [{ fullName: 'Finance/Overdue' }],
        ExperienceBundle: [{ fullName: 'Portal' }],
      },
      files: {
        'CustomObject:Invoice__c': {
          'objects/Invoice__c.object': xml(
            'CustomObject',
            `<label>Invoice</label><sharingModel>Private</sharingModel>${field('Total__c')}
             <recordTypes><fullName>Std</fullName><label>Std</label><active>true</active></recordTypes>`,
          ),
        },
        'Layout:Account-Sales %28EMEA%29 Layout': {
          'layouts/Account-Sales %28EMEA%29 Layout.layout': xml('Layout'),
        },
        'CustomLabels:CustomLabels': {
          'labels/CustomLabels.labels': xml(
            'CustomLabels',
            '<labels><fullName>A</fullName></labels><labels><fullName>B</fullName></labels>',
          ),
        },
        'Report:Finance/Overdue': { 'reports/Finance/Overdue.report': xml('Report', '<name>Overdue</name>') },
      },
      objectParts: {
        'CustomField:Account.Region__c': field('Region__c'),
        'ValidationRule:Account.Has_Region':
          '<validationRules><fullName>Has_Region</fullName><active>true</active></validationRules>',
      },
    });

    expect(data.customObjects).toHaveLength(1);
    expect(data.customObjects[0]).toMatchObject({
      name: 'Invoice__c',
      label: 'Invoice',
      sharingModel: 'Private',
      customFields: [{ fullName: 'Total__c' }],
      recordTypes: [{ fullName: 'Std' }],
    });
    expect(data.standardObjects).toHaveLength(1);
    expect(data.standardObjects[0]).toMatchObject({
      name: 'Account',
      label: 'Account',
      customFields: [{ fullName: 'Region__c', label: 'Region__c label' }],
      validationRules: [{ fullName: 'Has_Region' }],
      layouts: [{ nameOnly: 'Sales (EMEA) Layout' }],
    });
    expect(data.customLabels.map((label) => label.fullName)).toEqual(['A', 'B']);
    expect(data.reports).toMatchObject([{ name: 'Overdue', folderName: 'Finance' }]);
    expect(data.experienceBundles).toEqual([{ name: 'Portal' }]);
    expect(calls.retrieves.flat().map(({ type }) => type)).not.toContain('ExperienceBundle');
    expect(problems).toEqual([]);
    expect(progress[0]).toEqual({ step: 'list' });
    expect(fs.readdirSync(temporary)).toEqual([]);
  });

  it('lists only what the requested types need', async () => {
    await scan(classes(1), ['ApexClass']);
    expect(calls.lists).toEqual(['ApexClass']);
    await scan(classes(0), ['Layout']);
    expect([...calls.lists].sort()).toEqual([
      'CustomField',
      'CustomObject',
      'FieldSet',
      'Layout',
      'RecordType',
      'ValidationRule',
    ]);
  });

  it("ignores the .forceignore of the project it's run from", async () => {
    const project = path.join(temporary, 'project');
    fs.mkdirSync(project);
    fs.writeFileSync(path.join(project, '.forceignore'), '**/classes/**\n*.cls\n');
    process.chdir(project);
    const data = await scan(classes(2), ['ApexClass']);
    expect(data.apexClasses.map(({ name }) => name).sort()).toEqual(['C0', 'C1']);
  });

  it('halves a retrieve that is over the limit, without losing components', async () => {
    const data = await scan({ ...classes(5), retrieveLimit: 2 }, ['ApexClass']);
    expect(data.apexClasses.map(({ name }) => name).sort()).toEqual(['C0', 'C1', 'C2', 'C3', 'C4']);
    expect(calls.retrieves.map((batch) => batch.length)).toEqual([5, 3, 2, 1, 2]);
  });

  it('gives up when a single component is over the limit', async () => {
    await expect(scan({ ...classes(2), retrieveLimit: 0 }, ['ApexClass'])).rejects.toThrow('Too many files');
    expect(calls.retrieves.map((batch) => batch.length)).toEqual([2, 1]);
  });

  it('joins the parts of one object that came back in different retrieves', async () => {
    const data = await scan(
      {
        listed: { CustomField: ['A__c', 'B__c', 'C__c'].map((name) => ({ fullName: `Account.${name}` })) },
        files: {},
        objectParts: Object.fromEntries(['A__c', 'B__c', 'C__c'].map((n) => [`CustomField:Account.${n}`, field(n)])),
        retrieveLimit: 1,
      },
      ['CustomObject'],
    );
    expect(data.standardObjects).toHaveLength(1);
    expect(data.standardObjects[0].customFields?.map(({ fullName }) => fullName)).toEqual(['A__c', 'B__c', 'C__c']);
  });

  it('reports components the org listed but did not return', async () => {
    const org = classes(1);
    const data = await scan({ ...org, listed: { ApexClass: [{ fullName: 'C0' }, { fullName: 'Gone' }] } }, [
      'ApexClass',
    ]);
    expect(data.apexClasses).toHaveLength(1);
    expect(problems).toEqual(["Entity of type 'ApexClass' named 'Gone' cannot be found"]);
  });

  it('fails on a failed retrieve, and removes the temporary directory', async () => {
    await expect(scan({ ...classes(1), retrieveError: 'Internal error' }, ['ApexClass'])).rejects.toThrow(
      'Internal error',
    );
    expect(fs.readdirSync(temporary)).toEqual([]);
  });

  it("skips a type the org doesn't have, but not any other listing error", async () => {
    const org = classes(1);
    const fault = (name: string) => Object.assign(new Error(name), { name });
    const listed = { ...org.listed, ExperienceBundle: fault('sf:INVALID_TYPE') };
    expect((await scan({ ...org, listed }, ['ApexClass', 'ExperienceBundle'])).apexClasses).toHaveLength(1);

    listed.ExperienceBundle = fault('sf:INSUFFICIENT_ACCESS');
    await expect(scan({ ...org, listed }, ['ApexClass', 'ExperienceBundle'])).rejects.toThrow('INSUFFICIENT_ACCESS');
  });

  it('retrieves nothing from an org with nothing of its own', async () => {
    const data = await scan({ listed: { CustomObject: [{ fullName: 'Account' }] }, files: {} });
    expect(Object.values(data).flat()).toEqual([]);
    expect(calls.retrieves).toEqual([]);
  });
});
