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

import { Messages } from '@salesforce/core';
import { Flags } from '@salesforce/sf-plugins-core';
import { type AlmProviderKind, listAlmProviderKinds } from '@simplysf/simply-cicd-core';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-cicd', 'simply.cicd.notify');

/**
 * The issue-tracker flags shared by the `notify build`, `notify project`, and `notify happy-soup`
 * commands. The tracker's link URL is built by its ALM provider from `--alm-host` (and
 * `--alm-project-path` for GitLab Issues). See simply-plugins-core design doc 0068.
 */
export const almFlags = {
  'alm-provider': Flags.custom<AlmProviderKind>({ options: listAlmProviderKinds() })({
    summary: messages.getMessage('flags.alm-provider.summary'),
    default: 'jira',
    env: 'SIMPLY_CICD_ALM_PROVIDER',
  }),
  'alm-host': Flags.string({
    summary: messages.getMessage('flags.alm-host.summary'),
    description: messages.getMessage('flags.alm-host.description'),
    env: 'SIMPLY_CICD_ALM_HOST',
  }),
  'alm-project-path': Flags.string({
    summary: messages.getMessage('flags.alm-project-path.summary'),
    env: 'SIMPLY_CICD_ALM_PROJECT_PATH',
  }),
  'alm-project-key': Flags.string({
    summary: messages.getMessage('flags.alm-project-key.summary'),
    env: 'SIMPLY_CICD_ALM_PROJECT_KEY',
  }),
  'alm-base-url': Flags.string({
    summary: messages.getMessage('flags.alm-base-url.summary'),
    env: 'SIMPLY_CICD_ALM_BASE_URL',
  }),
};

type AlmFlagValues = {
  'alm-provider'?: AlmProviderKind;
  'alm-host'?: string;
  'alm-project-path'?: string;
  'alm-project-key'?: string;
  'alm-base-url'?: string;
};

/** Maps the parsed {@link almFlags} onto the notify functions' ALM options. */
export function almOptions(flags: AlmFlagValues): {
  almProvider?: AlmProviderKind;
  almHost?: string;
  almProjectPath?: string;
  almProjectKey?: string;
  almBaseUrl?: string;
} {
  return {
    almProvider: flags['alm-provider'],
    almHost: flags['alm-host'],
    almProjectPath: flags['alm-project-path'],
    almProjectKey: flags['alm-project-key'],
    almBaseUrl: flags['alm-base-url'],
  };
}

/** The deprecation warning for `--alm-base-url`, or `undefined` when it isn't set. */
export function almBaseUrlDeprecationWarning(flags: AlmFlagValues): string | undefined {
  return flags['alm-base-url'] ? messages.getMessage('warning.almBaseUrlDeprecated') : undefined;
}
