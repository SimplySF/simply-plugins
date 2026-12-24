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

import { ConfigAggregator, Lifecycle } from '@salesforce/core';
import {
  deployHappySoup,
  deployProject,
  projectNotifyBeforeScript,
  publishUtamPageObjects,
} from '@simplysf/simply-cicd-core';
import { afterEach, beforeEach, describe, expect, it, type MockInstance, vi } from 'vitest';
import DeployHappySoupInstallPackaged from '../../src/commands/simply/cicd/deploy/happy-soup/install-packaged.js';
import DeployProjectPostDeploy from '../../src/commands/simply/cicd/deploy/project/post-deploy.js';
import BuildPublishUtamPageObjects from '../../src/commands/simply/cicd/build/publish-utam-page-objects.js';
import NotifyProject from '../../src/commands/simply/cicd/notify/project.js';

vi.mock('@simplysf/simply-cicd-core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@simplysf/simply-cicd-core')>()),
  deployHappySoup: vi.fn(),
  deployProject: vi.fn(),
  projectNotifyBeforeScript: vi.fn(),
  publishUtamPageObjects: vi.fn(),
}));

/** Points `@salesforce/core` at a default target org (`undefined`: none is set). */
function stubDefaultTargetOrg(value: string | undefined): void {
  vi.spyOn(ConfigAggregator.prototype, 'getPropertyValue').mockReturnValue(value);
}

describe('--target-org and --target-dev-hub', () => {
  let emitWarning: MockInstance<Lifecycle['emitWarning']>;

  beforeEach(() => {
    vi.clearAllMocks();
    for (const name of [
      'SIMPLY_CICD_TARGET_ORG',
      'SIMPLY_CICD_TARGET_DEV_HUB',
      'SIMPLY_CICD_ALIAS',
      'SIMPLY_CICD_PACKAGING_DEVHUB',
    ]) {
      vi.stubEnv(name, undefined);
    }
    emitWarning = vi.spyOn(Lifecycle.prototype, 'emitWarning').mockResolvedValue(undefined);
    stubDefaultTargetOrg(undefined);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('accepts the short flags without a deprecation warning', async () => {
    const warn = vi.spyOn(DeployHappySoupInstallPackaged.prototype, 'warn');

    await DeployHappySoupInstallPackaged.run(['-o', 'my-org', '-v', 'my-hub']);

    expect(deployHappySoup).toHaveBeenCalledWith(
      expect.objectContaining({ alias: 'my-org', packagingDevhub: 'my-hub' }),
    );
    expect(warn).not.toHaveBeenCalled();
  });

  it('still accepts --alias and --packaging-devhub, warning about each', async () => {
    const warn = vi.spyOn(DeployHappySoupInstallPackaged.prototype, 'warn');

    await DeployHappySoupInstallPackaged.run(['--alias', 'my-org', '--packaging-devhub', 'my-hub']);

    expect(deployHappySoup).toHaveBeenCalledWith(
      expect.objectContaining({ alias: 'my-org', packagingDevhub: 'my-hub' }),
    );
    const warnings = warn.mock.calls.map(([message]) => (message instanceof Error ? message.message : message));
    expect(warnings).toHaveLength(2);
    expect(warnings).toContainEqual(expect.stringMatching(/--alias.*deprecated.*--target-org/s));
    expect(warnings).toContainEqual(expect.stringMatching(/--packaging-devhub.*deprecated.*--target-dev-hub/s));
  });

  it('reads the environment variables without a warning, ahead of the deprecated ones', async () => {
    vi.stubEnv('SIMPLY_CICD_TARGET_ORG', 'env-org');
    vi.stubEnv('SIMPLY_CICD_TARGET_DEV_HUB', 'env-hub');
    vi.stubEnv('SIMPLY_CICD_ALIAS', 'old-org');
    vi.stubEnv('SIMPLY_CICD_PACKAGING_DEVHUB', 'old-hub');

    await DeployHappySoupInstallPackaged.run([]);

    expect(deployHappySoup).toHaveBeenCalledWith(
      expect.objectContaining({ alias: 'env-org', packagingDevhub: 'env-hub' }),
    );
    expect(emitWarning).not.toHaveBeenCalled();
  });

  it.each([
    ['unset', undefined],
    ['empty', ''],
    ['only spaces', '  '],
  ])('reads the deprecated variables, warning about each, when the new ones are %s', async (_, value) => {
    vi.stubEnv('SIMPLY_CICD_TARGET_ORG', value);
    vi.stubEnv('SIMPLY_CICD_TARGET_DEV_HUB', value);
    vi.stubEnv('SIMPLY_CICD_ALIAS', 'old-org');
    vi.stubEnv('SIMPLY_CICD_PACKAGING_DEVHUB', 'old-hub');
    stubDefaultTargetOrg('default-org');

    await DeployHappySoupInstallPackaged.run([]);

    expect(deployHappySoup).toHaveBeenCalledWith(
      expect.objectContaining({ alias: 'old-org', packagingDevhub: 'old-hub' }),
    );
    expect(emitWarning.mock.calls.flat().sort()).toEqual([
      'SIMPLY_CICD_ALIAS is deprecated and will be removed in a future major version. Set SIMPLY_CICD_TARGET_ORG (or pass --target-org) instead.',
      'SIMPLY_CICD_PACKAGING_DEVHUB is deprecated and will be removed in a future major version. Set SIMPLY_CICD_TARGET_DEV_HUB (or pass --target-dev-hub) instead.',
    ]);
  });

  it('prefers the flags to every variable', async () => {
    vi.stubEnv('SIMPLY_CICD_TARGET_ORG', 'env-org');
    vi.stubEnv('SIMPLY_CICD_PACKAGING_DEVHUB', 'old-hub');

    await DeployHappySoupInstallPackaged.run(['--target-org', 'my-org', '--target-dev-hub', 'my-hub']);

    expect(deployHappySoup).toHaveBeenCalledWith(
      expect.objectContaining({ alias: 'my-org', packagingDevhub: 'my-hub' }),
    );
    expect(emitWarning).not.toHaveBeenCalled();
  });

  it('accepts a deprecated variable for a required --target-dev-hub, and still requires one', async () => {
    await expect(BuildPublishUtamPageObjects.run([])).rejects.toThrow(/target-dev-hub/);

    vi.stubEnv('SIMPLY_CICD_PACKAGING_DEVHUB', 'old-hub');
    await BuildPublishUtamPageObjects.run([]);

    expect(publishUtamPageObjects).toHaveBeenCalledWith(expect.objectContaining({ packagingDevhub: 'old-hub' }));
  });

  it('reads the deprecated variable in notify project', async () => {
    vi.stubEnv('SIMPLY_CICD_ALIAS', 'old-org');

    await NotifyProject.run(['--before-script', '--enabled', '--teams-webhook-url', 'https://example.com/hook']);

    expect(projectNotifyBeforeScript).toHaveBeenCalledWith(expect.objectContaining({ alias: 'old-org' }));
  });

  it.each([
    ['the flag is omitted', []],
    ['--target-org is blank', ['--target-org', '']],
    ['the deprecated --alias is blank', ['--alias', '']],
  ])('uses the default org when %s', async (_, args) => {
    stubDefaultTargetOrg('default-org');

    await DeployHappySoupInstallPackaged.run(args);
    await DeployProjectPostDeploy.run(['--ci-job-token', 'tok', ...args]);

    expect(deployHappySoup).toHaveBeenCalledWith(expect.objectContaining({ alias: 'default-org' }));
    expect(deployProject).toHaveBeenCalledWith(expect.objectContaining({ alias: 'default-org' }));
  });

  it.each(['', '  '])('uses the default org when both variables are blank: %j', async (value) => {
    vi.stubEnv('SIMPLY_CICD_TARGET_ORG', value);
    vi.stubEnv('SIMPLY_CICD_ALIAS', value);
    stubDefaultTargetOrg('default-org');

    await DeployHappySoupInstallPackaged.run([]);

    expect(deployHappySoup).toHaveBeenCalledWith(expect.objectContaining({ alias: 'default-org' }));
  });

  it.each([[[]], [['--target-org', '']]])('fails when there is no default org to use: %j', async (args) => {
    await expect(DeployHappySoupInstallPackaged.run(args)).rejects.toThrow(/no default org is set/);
    expect(deployHappySoup).not.toHaveBeenCalled();
  });

  it('does not fall back to the default org for notify project, which skips the lookup instead', async () => {
    stubDefaultTargetOrg('default-org');

    await NotifyProject.run(['--before-script', '--enabled', '--teams-webhook-url', 'https://example.com/hook']);

    expect(projectNotifyBeforeScript).toHaveBeenCalledWith(expect.objectContaining({ alias: undefined }));
  });
});
