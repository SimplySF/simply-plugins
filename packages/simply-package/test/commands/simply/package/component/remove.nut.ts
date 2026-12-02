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
import { execCmd, TestSession } from '@salesforce/cli-plugins-testkit';
import { Duration } from '@salesforce/kit';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { ListInstalledPackageComponentsResult } from '../../../../../src/commands/simply/package/component/list.js';
import type { RemoveInstalledPackageComponentsResult } from '../../../../../src/commands/simply/package/component/remove.js';

/**
 * The 04t version ID of a no-namespace unlocked package to install and take apart: force-di
 * (`steampunk-force-di`, which has no dependencies) is what design 0072 uses. The suite is skipped
 * when it isn't set, since the ID depends on the Dev Hub that built the package.
 */
const packageVersionId = process.env.SIMPLY_NUT_FORCE_DI_VERSION_ID;
const components = ['ApexClass:di_Injector', 'CustomField:di_Binding__mdt.Type__c'];

describe.skipIf(!packageVersionId)('simply package component list/remove', () => {
  let session: TestSession;
  let username: string;
  let packageName: string;

  beforeAll(async () => {
    session = await TestSession.create({
      devhubAuthStrategy: 'AUTO',
      project: { sourceDir: path.join(process.cwd(), 'test/reference-projects/standard-project') },
      scratchOrgs: [{ setDefault: true, config: path.join('config', 'project-scratch-def.json') }],
    });
    username = [...session.orgs.keys()][0];
    execCmd(`package install --package ${packageVersionId!} --target-org ${username} --wait 30 --no-prompt`, {
      cli: 'sf',
      ensureExitCode: 0,
      timeout: Duration.minutes(35).milliseconds,
    });
  });

  afterAll(async () => {
    await session?.clean();
  });

  const run = (flags: string): RemoveInstalledPackageComponentsResult =>
    execCmd<RemoveInstalledPackageComponentsResult>(
      `simply package component remove --target-org ${username} --package ${packageName} ${components
        .map((component) => `--component ${component}`)
        .join(' ')} ${flags} --json`,
      { ensureExitCode: 0, timeout: Duration.minutes(10).milliseconds },
    ).jsonOutput!.result;

  it('lists the installed package by its subscriber package ID', () => {
    const subscriberPackageId = execCmd<Array<{ SubscriberPackageId: string; SubscriberPackageVersionId: string }>>(
      `package installed list --target-org ${username} --json`,
      { cli: 'sf', ensureExitCode: 0 },
    ).jsonOutput!.result.find((row) =>
      row.SubscriberPackageVersionId.startsWith(packageVersionId!.slice(0, 15)),
    )!.SubscriberPackageId;

    const result = execCmd<ListInstalledPackageComponentsResult>(
      `simply package component list --target-org ${username} --package ${subscriberPackageId} --json`,
      { ensureExitCode: 0 },
    ).jsonOutput!.result;

    packageName = result.package.id;
    expect(result.components.some((component) => component.label === 'di_Injector')).to.equal(true);
  });

  it('plans with --dry-run without removing anything', () => {
    expect(run('--dry-run').results.map((result) => result.status)).to.deep.equal(['would-remove', 'would-remove']);
  });

  it('removes the components with --no-prompt', () => {
    expect(run('--no-prompt').results.map((result) => result.status)).to.deep.equal(['removed', 'removed']);
  });

  it('reports them as not in the package when run again', () => {
    expect(run('--no-prompt').results.map((result) => result.status)).to.deep.equal([
      'not-in-package',
      'not-in-package',
    ]);
  });
});
