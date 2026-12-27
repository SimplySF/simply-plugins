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

import { readFile } from 'node:fs/promises';
import { Messages, SfdcUrl, SfError } from '@salesforce/core';
import { Flags, SfCommand } from '@salesforce/sf-plugins-core';
import { authenticateClientCredentials } from '@simplysf/simply-core';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-org', 'simply.org.login.client-credentials');

/** Holds the consumer secret when `--client-secret-file` isn't passed. */
const SECRET_ENV_VAR = 'SIMPLY_ORG_CLIENT_SECRET';

/** Shared login hosts, which don't serve the client credentials flow. */
const SHARED_LOGIN_HOSTS = ['login.salesforce.com', 'test.salesforce.com'];

export type OrgLoginClientCredentialsResult = {
  username: string;
  orgId: string;
  instanceUrl: string;
  alias?: string;
};

export default class OrgLoginClientCredentials extends SfCommand<OrgLoginClientCredentialsResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly flags = {
    ...SfCommand.baseFlags,
    'client-id': Flags.string({
      char: 'i',
      summary: messages.getMessage('flags.client-id.summary'),
      required: true,
    }),
    'client-secret-file': Flags.file({
      char: 'f',
      summary: messages.getMessage('flags.client-secret-file.summary'),
      exists: true,
    }),
    'instance-url': Flags.url({
      char: 'r',
      summary: messages.getMessage('flags.instance-url.summary'),
      description: messages.getMessage('flags.instance-url.description'),
      required: true,
    }),
    alias: Flags.string({ char: 'a', summary: messages.getMessage('flags.alias.summary') }),
    'set-default': Flags.boolean({ char: 's', summary: messages.getMessage('flags.set-default.summary') }),
    'set-default-dev-hub': Flags.boolean({
      char: 'd',
      summary: messages.getMessage('flags.set-default-dev-hub.summary'),
    }),
  };

  public async run(): Promise<OrgLoginClientCredentialsResult> {
    const { flags } = await this.parse(OrgLoginClientCredentials);
    const loginUrl = resolveLoginUrl(flags['instance-url']);
    const consumerSecret = await resolveSecret(flags['client-secret-file']);

    try {
      const { username, orgId, instanceUrl } = await authenticateClientCredentials({
        loginUrl,
        consumerKey: flags['client-id'],
        consumerSecret,
        alias: flags.alias,
        setDefault: flags['set-default'],
        setDefaultDevHub: flags['set-default-dev-hub'],
      });
      this.logSuccess(messages.getMessage('info.success', [username, orgId]));
      return { username, orgId, instanceUrl, ...(flags.alias ? { alias: flags.alias } : {}) };
    } catch (error) {
      if (error instanceof SfError && error.name === 'ClientCredentialsAuthError') {
        error.actions = messages.getMessages('error.loginRejected.actions');
      }
      throw error;
    }
  }
}

function resolveLoginUrl(instanceUrl: URL): string {
  const url = new SfdcUrl(instanceUrl.href);
  if (SHARED_LOGIN_HOSTS.includes(url.hostname) || url.isLightningDomain()) {
    throw messages.createError('error.notMyDomain', [url.origin]);
  }
  return url.origin;
}

async function resolveSecret(secretFile: string | undefined): Promise<string> {
  if (secretFile) {
    const secret = (await readFile(secretFile, 'utf8')).trim();
    if (!secret) {
      throw messages.createError('error.emptySecretFile', [secretFile]);
    }
    return secret;
  }
  const secret = process.env[SECRET_ENV_VAR]?.trim();
  if (!secret) {
    throw messages.createError('error.missingSecret');
  }
  return secret;
}
