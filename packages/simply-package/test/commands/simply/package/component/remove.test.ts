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
import { Progress, Spinner } from '@salesforce/sf-plugins-core';
import {
  removeInstalledPackageComponents,
  type RemoveInstalledPackageComponentsOptions,
  type RemoveInstalledPackageComponentsResult,
} from '@simplysf/simply-package-core';
import sinon from 'sinon';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import PackageComponentRemove from '../../../../../src/commands/simply/package/component/remove.js';

vi.mock('@simplysf/simply-package-core', async () => {
  const actual = await vi.importActual<typeof import('@simplysf/simply-package-core')>('@simplysf/simply-package-core');
  return { ...actual, removeInstalledPackageComponents: vi.fn() };
});

const installed = { id: '0A3xx0000000001', subscriberPackageId: '033xx0000000001', name: 'my-core' };
const apexClass = { id: '01pxx0000000001', label: 'AccountsService', typeLabel: 'Apex Class', removable: true };

/** Answers the dry run with `plan`, and the real run with `outcome`. */
function libraryAnswers(
  plan: RemoveInstalledPackageComponentsResult['results'],
  outcome: RemoveInstalledPackageComponentsResult['results'] = [],
): void {
  vi.mocked(removeInstalledPackageComponents).mockImplementation(
    async (options: RemoveInstalledPackageComponentsOptions) => ({
      package: installed,
      results: options.dryRun ? plan : outcome,
    }),
  );
}

const calls = (): RemoveInstalledPackageComponentsOptions[] =>
  vi.mocked(removeInstalledPackageComponents).mock.calls.map(([options]) => options);

describe('simply package component remove', () => {
  const $$ = new TestContext({ sinon });
  const testOrg = new MockTestOrgData();
  const originalIsTTY = process.stdin.isTTY;
  let confirmStub: sinon.SinonStub;

  beforeAll(async () => {
    await $$.stubAuths(testOrg);
  });

  beforeEach(() => {
    process.stdin.isTTY = true;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    confirmStub = $$.SANDBOX.stub(PackageComponentRemove.prototype as any, 'confirmRemoval').resolves(true);
  });

  afterEach(() => {
    $$.restore();
    process.stdin.isTTY = originalIsTTY;
    process.exitCode = undefined;
    vi.mocked(removeInstalledPackageComponents).mockReset();
  });

  const base = (): string[] => ['--target-org', testOrg.username, '--package', 'my-core'];

  it('resolves with a dry run, confirms, then removes', async () => {
    libraryAnswers(
      [{ selector: 'ApexClass:AccountsService', id: apexClass.id, component: apexClass, status: 'would-remove' }],
      [{ selector: 'ApexClass:AccountsService', id: apexClass.id, component: apexClass, status: 'removed' }],
    );

    const result = await PackageComponentRemove.run([...base(), '--component', 'ApexClass:AccountsService']);

    expect(calls().map((options) => options.dryRun ?? false)).to.deep.equal([true, false]);
    expect(calls()[0].package).to.equal('my-core');
    // The real run targets the package the dry run resolved, by its 0A3 id.
    expect(calls()[1].package).to.equal(installed.id);
    expect(calls()[1].components).to.deep.equal(['ApexClass:AccountsService']);
    expect(confirmStub.calledOnceWith(1, 'my-core')).to.equal(true);
    expect(result.results[0].status).to.equal('removed');
    expect(process.exitCode).to.equal(undefined);
  });

  it('stops after the plan with --dry-run, without prompting', async () => {
    libraryAnswers([{ selector: 'ApexClass:AccountsService', id: apexClass.id, status: 'would-remove' }]);

    const result = await PackageComponentRemove.run([
      ...base(),
      '--component',
      'ApexClass:AccountsService',
      '--dry-run',
    ]);

    expect(calls()).to.have.lengthOf(1);
    expect(confirmStub.called).to.equal(false);
    expect(result.results[0].status).to.equal('would-remove');
  });

  it('removes nothing when the prompt is declined', async () => {
    libraryAnswers([{ selector: 'ApexClass:AccountsService', id: apexClass.id, status: 'would-remove' }]);
    confirmStub.resolves(false);

    const result = await PackageComponentRemove.run([...base(), '--component', 'ApexClass:AccountsService']);

    expect(calls()).to.have.lengthOf(1);
    expect(result.results[0].status).to.equal('would-remove');
    expect(process.exitCode).to.equal(undefined);
  });

  it('neither prompts nor removes when nothing is in the package', async () => {
    libraryAnswers([{ selector: 'ApexClass:Gone', id: '01pxx0000000009', status: 'not-in-package' }]);

    await PackageComponentRemove.run([...base(), '--component', 'ApexClass:Gone']);

    expect(calls()).to.have.lengthOf(1);
    expect(confirmStub.called).to.equal(false);
  });

  it('refuses to remove without a terminal unless --no-prompt is passed', async () => {
    process.stdin.isTTY = false;
    libraryAnswers([{ selector: 'ApexClass:AccountsService', id: apexClass.id, status: 'would-remove' }]);

    await expect(PackageComponentRemove.run([...base(), '--component', 'ApexClass:AccountsService'])).rejects.toThrow(
      /confirmation/,
    );
    expect(calls()).to.have.lengthOf(0);
  });

  it('removes without prompting with --no-prompt', async () => {
    process.stdin.isTTY = false;
    libraryAnswers(
      [{ selector: 'ApexClass:AccountsService', id: apexClass.id, status: 'would-remove' }],
      [{ selector: 'ApexClass:AccountsService', id: apexClass.id, status: 'removed' }],
    );

    await PackageComponentRemove.run([...base(), '--component', 'ApexClass:AccountsService', '--no-prompt']);

    expect(calls()).to.have.lengthOf(2);
    expect(confirmStub.called).to.equal(false);
  });

  it('removes 5 at a time by default, and passes --concurrency to the real run', async () => {
    const plan: RemoveInstalledPackageComponentsResult['results'] = [
      { selector: 'ApexClass:AccountsService', id: apexClass.id, status: 'would-remove' },
    ];
    libraryAnswers(plan, [{ ...plan[0], status: 'removed' }]);

    await PackageComponentRemove.run([...base(), '--component', 'ApexClass:AccountsService', '--no-prompt']);
    expect(calls()[1].concurrency).to.equal(5);

    vi.mocked(removeInstalledPackageComponents).mockClear();
    await PackageComponentRemove.run([
      ...base(),
      '--component',
      'ApexClass:AccountsService',
      '--no-prompt',
      '--concurrency',
      '2',
    ]);
    expect(calls()[1].concurrency).to.equal(2);
  });

  it('refuses a --concurrency outside 1 to 10', async () => {
    const run = async (value: string): Promise<unknown> =>
      PackageComponentRemove.run([...base(), '--component', 'ApexClass:AccountsService', '--concurrency', value]);
    await expect(run('0')).rejects.toThrow(/greater than or equal to 1/);
    await expect(run('11')).rejects.toThrow(/less than or equal to 10/);
    expect(calls()).to.have.lengthOf(0);
  });

  describe('progress', () => {
    const plan: RemoveInstalledPackageComponentsResult['results'] = ['A', 'B', 'C'].map((name) => ({
      selector: `ApexClass:${name}`,
      id: `01pxx000000000${name}`,
      status: 'would-remove',
    }));
    const removeArgs = (): string[] => [
      ...base(),
      ...plan.flatMap(({ selector }) => ['--component', selector]),
      '--no-prompt',
    ];

    /** The real run reports each Remove request through `onRemoveSent`, at the given times. */
    function libraryReportsSent(times: number[], now: { value: number }): void {
      vi.mocked(removeInstalledPackageComponents).mockImplementation(
        async (options: RemoveInstalledPackageComponentsOptions) => {
          if (!options.dryRun) {
            for (const [index, time] of times.entries()) {
              now.value = time;
              options.onRemoveSent?.(index + 1, times.length);
            }
          }
          return {
            package: installed,
            results: options.dryRun ? plan : plan.map((result) => ({ ...result, status: 'removed' as const })),
          };
        },
      );
    }

    it('shows a progress bar that follows each Remove request in a terminal, then verifies', async () => {
      libraryReportsSent([0, 0, 0], { value: 0 });
      const start = $$.SANDBOX.stub(Progress.prototype, 'start');
      const update = $$.SANDBOX.stub(Progress.prototype, 'update');
      const finish = $$.SANDBOX.stub(Progress.prototype, 'finish');
      const spinnerStart = $$.SANDBOX.stub(Spinner.prototype, 'start');
      const stderr = $$.SANDBOX.spy(process.stderr, 'write');

      await PackageComponentRemove.run(removeArgs());

      expect(start.firstCall.args[0]).to.equal(3);
      expect(update.args.map(([sent]) => sent)).to.deep.equal([1, 2, 3]);
      expect(finish.calledOnce).to.equal(true);
      expect(spinnerStart.calledWithMatch('Verifying removals')).to.equal(true);
      expect(stderr.args.some(([text]) => String(text).includes('Sent '))).to.equal(false);
    });

    it('writes throttled progress lines to stderr without a terminal', async () => {
      process.stdin.isTTY = false;
      const now = { value: 0 };
      $$.SANDBOX.stub(Date, 'now').callsFake(() => now.value);
      // 1 s: too soon after the start; 11 s: a line; 12 s: the last request, always a line.
      libraryReportsSent([1000, 11_000, 12_000], now);
      const start = $$.SANDBOX.stub(Progress.prototype, 'start');
      const lines: string[] = [];
      $$.SANDBOX.stub(process.stderr, 'write').callsFake((text: string | Uint8Array) => {
        lines.push(String(text).trim());
        return true;
      });

      await PackageComponentRemove.run(removeArgs());

      expect(start.called).to.equal(false);
      expect(lines.filter((line) => /Removing|Sent|Verifying/.test(line))).to.deep.equal([
        'Removing 3 components',
        'Sent 2 of 3 removals.',
        'Sent 3 of 3 removals.',
        'Verifying removals',
      ]);
    });
  });

  it('sets a non-zero exit code when a removal fails', async () => {
    libraryAnswers(
      [{ selector: 'ApexClass:AccountsService', id: apexClass.id, status: 'would-remove' }],
      [{ selector: 'ApexClass:AccountsService', id: apexClass.id, status: 'failed', error: 'Still listed.' }],
    );

    await PackageComponentRemove.run([...base(), '--component', 'ApexClass:AccountsService']);

    expect(process.exitCode).to.equal(1);
  });

  it('reads the components from --manifest', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'component-remove-'));
    const manifest = path.join(dir, 'package.xml');
    fs.writeFileSync(
      manifest,
      `<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types><members>AccountsService</members><name>ApexClass</name></types>
  <types><members>Account.Region__c</members><members>Account.Code__c</members><name>CustomField</name></types>
  <version>62.0</version>
</Package>`,
    );
    libraryAnswers([]);

    try {
      await PackageComponentRemove.run([...base(), '--manifest', manifest, '--dry-run']);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }

    expect(calls()[0].components).to.deep.equal([
      'ApexClass:AccountsService',
      'CustomField:Account.Region__c',
      'CustomField:Account.Code__c',
    ]);
  });

  it('requires exactly one of --component and --manifest', async () => {
    await expect(PackageComponentRemove.run([...base(), '--dry-run'])).rejects.toThrow(/component|manifest/);
    expect(calls()).to.have.lengthOf(0);
  });
});
