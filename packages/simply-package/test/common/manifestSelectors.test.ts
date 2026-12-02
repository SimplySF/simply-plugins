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

import { describe, expect, it } from 'vitest';
import { manifestSelectors } from '../../src/common/manifestSelectors.js';

const manifest = (types: string): string =>
  `<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
${types}
  <version>62.0</version>
</Package>`;

describe('manifestSelectors', () => {
  it('turns every member of every type into Type:FullName, in file order', () => {
    const xml = manifest(`
  <types><members>A</members><members>B</members><name>ApexClass</name></types>
  <types><members>Account.Region__c</members><name>CustomField</name></types>`);

    expect(manifestSelectors(xml)).to.deep.equal(['ApexClass:A', 'ApexClass:B', 'CustomField:Account.Region__c']);
  });

  it('handles a single <types> with a single <members>', () => {
    expect(manifestSelectors(manifest('<types><members>A</members><name>ApexClass</name></types>'))).to.deep.equal([
      'ApexClass:A',
    ]);
  });

  it('keeps a numeric-looking member as written', () => {
    expect(manifestSelectors(manifest('<types><members>0012</members><name>ApexClass</name></types>'))).to.deep.equal([
      'ApexClass:0012',
    ]);
  });

  it('refuses a wildcard member, naming its type', () => {
    const xml = manifest(`
  <types><members>A</members><name>ApexClass</name></types>
  <types><members>*</members><name>CustomField</name></types>`);

    expect(() => manifestSelectors(xml)).toThrow(/wildcard for CustomField/);
  });

  it('refuses a manifest with no members', () => {
    expect(() => manifestSelectors(manifest('<types><name>ApexClass</name></types>'))).toThrow(/names no components/);
    expect(() => manifestSelectors('<Package/>')).toThrow(/names no components/);
  });
});
