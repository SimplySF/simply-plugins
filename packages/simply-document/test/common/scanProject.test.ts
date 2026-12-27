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
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { scanProject } from '../../src/common/scanProject.js';

const fixture = fileURLToPath(new URL('../fixtures/erd-project/', import.meta.url));

describe('scanProject', () => {
  it('preserves raw relationship metadata alongside display types and buckets custom settings separately', async () => {
    const names: string[] = [];
    const data = await scanProject(fixture, { onComponent: (name) => names.push(name) });
    expect(data.customObjects.find((object) => object.name === 'Invoice_Line__c')?.customFields).toEqual([
      expect.objectContaining({
        fieldType: 'MasterDetail',
        referenceTo: 'Invoice__c',
        type: 'MasterDetail(Invoice__c)',
      }),
    ]);
    expect(data.customSettings.map((object) => object.name)).toEqual(['Feature_Flag__c']);
    expect(data.customObjects.map((object) => object.name)).not.toContain('Feature_Flag__c');
    expect(names).toContain('Invoice_Line__c');
  });

  it('keeps the raw type of formula fields', async () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'simply-document-formula-'));
    try {
      const fields = path.join(directory, 'objects', 'Invoice__c', 'fields');
      fs.mkdirSync(fields, { recursive: true });
      fs.writeFileSync(
        path.join(fields, 'Total__c.field-meta.xml'),
        '<CustomField xmlns="http://soap.sforce.com/2006/04/metadata"><fullName>Total__c</fullName><type>Number</type><formula>1</formula></CustomField>',
      );
      const data = await scanProject(directory);
      expect(data.customObjects[0].customFields?.[0]).toMatchObject({ fieldType: 'Number', type: 'Formula(Number)' });
    } finally {
      fs.rmSync(directory, { recursive: true, force: true });
    }
  });

  it('propagates source resolution errors', async () => {
    await expect(scanProject(path.join(fixture, 'missing'))).rejects.toThrow();
  });

  it('skips components outside the requested types before parsing them', async () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'simply-document-types-'));
    try {
      const xmlns = 'xmlns="http://soap.sforce.com/2006/04/metadata"';
      fs.mkdirSync(path.join(directory, 'layouts'));
      // Malformed on purpose: parsing it would throw.
      fs.writeFileSync(path.join(directory, 'layouts', 'Global-Global Layout.layout-meta.xml'), '<Layout');
      fs.mkdirSync(path.join(directory, 'classes'));
      fs.writeFileSync(path.join(directory, 'classes', 'A.cls'), 'public class A {}');
      fs.writeFileSync(
        path.join(directory, 'classes', 'A.cls-meta.xml'),
        `<ApexClass ${xmlns}><apiVersion>60.0</apiVersion></ApexClass>`,
      );
      const names: string[] = [];
      const data = await scanProject(directory, { types: ['CustomObject'], onComponent: (name) => names.push(name) });
      expect(names).toEqual([]);
      expect(data.apexClasses).toEqual([]);
      expect(data.standardObjects).toEqual([]);
      await expect(scanProject(directory)).rejects.toThrow();
    } finally {
      fs.rmSync(directory, { recursive: true, force: true });
    }
  });

  describe('values held in shared or encoded files', () => {
    const xmlns = 'xmlns="http://soap.sforce.com/2006/04/metadata"';

    async function scanFiles(files: Record<string, string>) {
      const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'simply-document-files-'));
      try {
        for (const [name, contents] of Object.entries(files)) {
          fs.mkdirSync(path.dirname(path.join(directory, name)), { recursive: true });
          fs.writeFileSync(path.join(directory, name), contents);
        }
        return await scanProject(directory);
      } finally {
        fs.rmSync(directory, { recursive: true, force: true });
      }
    }

    it.each([
      ['one label', ['A']],
      ['several labels', ['A', 'B']],
      ['no labels', []],
    ])('lists every custom label: %s', async (_, names) => {
      const labels = names.map(
        (name) => `<labels><fullName>${name}</fullName><shortDescription>${name} text</shortDescription></labels>`,
      );
      const data = await scanFiles({
        'labels/CustomLabels.labels-meta.xml': `<CustomLabels ${xmlns}>${labels.join('')}</CustomLabels>`,
      });
      expect(data.customLabels).toEqual(names.map((name) => ({ fullName: name, shortDescription: `${name} text` })));
    });

    it('keeps the details of each sharing rule', async () => {
      const data = await scanFiles({
        'sharingRules/Invoice__c.sharingRules-meta.xml': `<SharingRules ${xmlns}>
          <sharingCriteriaRules><fullName>Big</fullName><label>Big ones</label><accessLevel>Read</accessLevel><description>Why</description></sharingCriteriaRules>
          <sharingOwnerRules><fullName>Team</fullName><label>Team</label><accessLevel>Edit</accessLevel></sharingOwnerRules>
        </SharingRules>`,
      });
      expect(data.sharingRules).toEqual([
        {
          fullName: 'Big',
          label: 'Big ones',
          accessLevel: 'Read',
          description: 'Why',
          object: 'Invoice__c',
          type: 'SharingCriteriaRule',
        },
        { fullName: 'Team', label: 'Team', accessLevel: 'Edit', object: 'Invoice__c', type: 'SharingOwnerRule' },
      ]);
    });

    it.each([
      ['Invoice__c-Sales %28EMEA%29 Layout', 'Sales (EMEA) Layout'],
      ['Invoice__c-Pre-Sales Layout', 'Pre-Sales Layout'],
      ['Invoice__c-100% Layout', '100% Layout'],
    ])('reads the layout name from %s', async (fullName, expected) => {
      const data = await scanFiles({ [`layouts/${fullName}.layout-meta.xml`]: `<Layout ${xmlns}></Layout>` });
      expect(data.customObjects.map((object) => object.name)).toEqual(['Invoice__c']);
      expect(data.customObjects[0].layouts?.map((layout) => layout.nameOnly)).toEqual([expected]);
    });
  });
});
