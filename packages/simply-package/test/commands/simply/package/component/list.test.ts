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

import { MockTestOrgData, TestContext } from '@salesforce/core/testSetup';
import { listInstalledPackageComponents } from '@simplysf/simply-package-core';
import sinon from 'sinon';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import PackageComponentList from '../../../../../src/commands/simply/package/component/list.js';

vi.mock('@simplysf/simply-package-core', async () => {
  const actual = await vi.importActual<typeof import('@simplysf/simply-package-core')>('@simplysf/simply-package-core');
  return { ...actual, listInstalledPackageComponents: vi.fn() };
});

const installed = { id: '0A3xx0000000001', subscriberPackageId: '033xx0000000001', name: 'my-core' };

describe('simply package component list', () => {
  const $$ = new TestContext({ sinon });
  const testOrg = new MockTestOrgData();

  beforeAll(async () => {
    await $$.stubAuths(testOrg);
  });

  afterEach(() => {
    $$.restore();
    vi.mocked(listInstalledPackageComponents).mockReset();
  });

  it('returns the package and its components, sorted by type and then name', async () => {
    vi.mocked(listInstalledPackageComponents).mockResolvedValue({
      package: installed,
      components: [
        { id: '00Nxx0000000002', label: 'Region', parentLabel: 'Account', typeLabel: 'Custom Field', removable: true },
        { id: '01pxx0000000001', label: 'AccountsService', typeLabel: 'Apex Class', removable: true },
        {
          id: '00Nxx0000000001',
          label: 'Owner Code',
          parentLabel: 'Account',
          typeLabel: 'Custom Field',
          removable: false,
        },
      ],
    });

    const result = await PackageComponentList.run(['--target-org', testOrg.username, '--package', 'my-core']);

    expect(vi.mocked(listInstalledPackageComponents).mock.calls[0][0].package).to.equal('my-core');
    expect(result.package).to.deep.equal(installed);
    expect(result.components.map((component) => component.label)).to.deep.equal([
      'AccountsService',
      'Owner Code',
      'Region',
    ]);
  });

  it('requires --package', async () => {
    await expect(PackageComponentList.run(['--target-org', testOrg.username])).rejects.toThrow(/package/);
    expect(vi.mocked(listInstalledPackageComponents).mock.calls).to.have.lengthOf(0);
  });
});
