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
import {
  type AlmProviderKind,
  type CicdSfDevRc,
  listAlmProviderKinds,
  loadCicdSfDevRc,
} from '@simplysf/simply-cicd-core';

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

/** The issue tracker used when neither the flag nor `.sfdevrc.json` names one. */
export const DEFAULT_ALM_PROVIDER: AlmProviderKind = 'jira';

export type ResolveAlmProviderOptions = {
  /** Reads `.sfdevrc.json` with the `SIMPLY_*` variables overlaid. Defaults to `loadCicdSfDevRc`. */
  loadConfig?: () => CicdSfDevRc;
  /** Receives the warning when `.sfdevrc.json` or a `SIMPLY_*` variable is malformed. */
  warn?: (message: string) => void;
};

/**
 * Picks the issue tracker: `--alm-provider` (`SIMPLY_CICD_ALM_PROVIDER`) > `alm.provider` in
 * `.sfdevrc.json` (or `SIMPLY_ALM_PROVIDER`) > `jira`. A malformed config is reported through
 * `warn` and treated as unset, because a notification shouldn't be what fails a pipeline.
 */
export function resolveAlmProvider(
  explicit: AlmProviderKind | undefined,
  { loadConfig = (): CicdSfDevRc => loadCicdSfDevRc().config, warn }: ResolveAlmProviderOptions = {},
): AlmProviderKind {
  if (explicit) {
    return explicit;
  }
  try {
    return loadConfig().alm?.provider ?? DEFAULT_ALM_PROVIDER;
  } catch (error) {
    warn?.(
      messages.getMessage('warning.almConfigUnreadable', [
        DEFAULT_ALM_PROVIDER,
        error instanceof Error ? error.message : String(error),
      ]),
    );
    return DEFAULT_ALM_PROVIDER;
  }
}

/**
 * Maps the parsed {@link almFlags} onto the notify functions' ALM options, resolving the provider
 * with {@link resolveAlmProvider}.
 */
export function almOptions(
  flags: AlmFlagValues,
  options: ResolveAlmProviderOptions = {},
): {
  almProvider: AlmProviderKind;
  almHost?: string;
  almProjectPath?: string;
  almProjectKey?: string;
  almBaseUrl?: string;
} {
  return {
    almProvider: resolveAlmProvider(flags['alm-provider'], options),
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
