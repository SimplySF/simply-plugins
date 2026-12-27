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

import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { OAuth2 } from '@jsforce/jsforce-node';
import { AuthInfo, SfError } from '@salesforce/core';
import { TestContext } from '@salesforce/core/testSetup';
import { stubSfCommandUx } from '@salesforce/sf-plugins-core';
import sinon from 'sinon';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import OrgLoginClientCredentials from '../../../../../src/commands/simply/org/login/client-credentials.js';

const INSTANCE_URL = 'https://acme.my.salesforce.com';
const SECRET_ENV_VAR = 'SIMPLY_ORG_CLIENT_SECRET';

describe('simply org login client-credentials', () => {
  const $$ = new TestContext({ sinon });
  let dir: string;
  let secretFile: string;
  let requestToken: sinon.SinonStub;
  let handleAliasAndDefaultSettings: sinon.SinonStub;

  beforeAll(async () => {
    dir = await mkdtemp(path.join(tmpdir(), 'simply-org-'));
    secretFile = path.join(dir, 'secret.txt');
    await writeFile(secretFile, 'secret-from-file\n');
  });

  afterAll(async () => {
    await rm(dir, { recursive: true, force: true });
  });

  beforeEach(() => {
    delete process.env[SECRET_ENV_VAR];
    // Only Salesforce's answers are faked, so these tests also cover what simply-core does with the options.
    requestToken = $$.SANDBOX.stub(OAuth2.prototype, 'requestToken').resolves({
      // eslint-disable-next-line camelcase -- OAuth2 wire format
      access_token: 'the-access-token',
      // eslint-disable-next-line camelcase -- OAuth2 wire format
      instance_url: INSTANCE_URL,
    } as Awaited<ReturnType<OAuth2['requestToken']>>);
    handleAliasAndDefaultSettings = $$.SANDBOX.stub().resolves();
    $$.SANDBOX.stub(AuthInfo, 'create').resolves({
      save: $$.SANDBOX.stub().resolves(),
      handleAliasAndDefaultSettings,
      getUsername: () => 'ci@acme.com',
      getFields: () => ({ orgId: '00D000000000001AAA' }),
    } as unknown as AuthInfo);
  });

  afterEach(() => {
    $$.restore();
    delete process.env[SECRET_ENV_VAR];
    process.exitCode = undefined;
  });

  const login = (instanceUrl: string, args: string[]): Promise<unknown> =>
    OrgLoginClientCredentials.run(['--client-id', 'the-key', '--instance-url', instanceUrl, ...args]);
  const run = (...args: string[]): Promise<unknown> => login(INSTANCE_URL, args);

  const oauth2 = (): OAuth2 => requestToken.firstCall.thisValue as OAuth2;

  it('logs in with the secret from the file, without its trailing newline', async () => {
    const result = await run('--client-secret-file', secretFile, '--alias', 'ci', '--set-default-dev-hub');

    expect(oauth2()).toMatchObject({ loginUrl: INSTANCE_URL, clientId: 'the-key', clientSecret: 'secret-from-file' });
    expect(handleAliasAndDefaultSettings.firstCall.args[0]).toStrictEqual({
      alias: 'ci',
      setDefault: false,
      setDefaultDevHub: true,
    });
    expect(result).toStrictEqual({
      username: 'ci@acme.com',
      orgId: '00D000000000001AAA',
      instanceUrl: INSTANCE_URL,
      alias: 'ci',
    });
  });

  it('reads the secret from the environment, and prefers the file when both are given', async () => {
    process.env[SECRET_ENV_VAR] = 'secret-from-env';

    await run();
    expect(oauth2().clientSecret).toBe('secret-from-env');

    requestToken.resetHistory();
    await run('--client-secret-file', secretFile);
    expect(oauth2().clientSecret).toBe('secret-from-file');
  });

  it('fails without a request when there is no secret', async () => {
    const emptyFile = path.join(dir, 'empty.txt');
    await writeFile(emptyFile, '\n');

    await expect(run()).rejects.toMatchObject({ name: 'MissingSecretError' });
    await expect(run('--client-secret-file', emptyFile)).rejects.toMatchObject({ name: 'EmptySecretFileError' });
    expect(requestToken.called).toBe(false);
  });

  it.each([
    'https://login.salesforce.com',
    'https://test.salesforce.com/',
    'https://acme.lightning.force.com',
    'https://acme--dev.sandbox.lightning.force.com',
  ])('refuses %s, which is not a My Domain URL', async (url) => {
    await expect(login(url, ['--client-secret-file', secretFile])).rejects.toMatchObject({
      name: 'NotMyDomainError',
    });
    expect(requestToken.called).toBe(false);
  });

  it('says what to check when Salesforce rejects the login', async () => {
    requestToken.rejects(new Error('no client credentials user enabled'));

    const error = (await run('--client-secret-file', secretFile).catch((e: unknown) => e)) as SfError;

    expect(error.message).toContain('no client credentials user enabled');
    expect(error.actions?.join(' ')).toContain('user to run as');
  });

  it('never prints the secret or the access token', async () => {
    const ux = stubSfCommandUx($$.SANDBOX);

    const result = await run('--client-secret-file', secretFile, '--json');
    await run('--client-secret-file', secretFile);

    const printed = JSON.stringify([result, ...Object.values(ux).flatMap((stub) => stub.args as unknown[])]);
    expect(printed).toContain('ci@acme.com');
    expect(printed).not.toContain('secret-from-file');
    expect(printed).not.toContain('the-access-token');
  });
});
