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

import { ConfigAggregator, Lifecycle, Messages, OrgConfigProperties } from '@salesforce/core';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-cicd', 'simply.cicd.deploy');

/** The variables that `SIMPLY_CICD_TARGET_ORG` and `SIMPLY_CICD_TARGET_DEV_HUB` replaced. */
const DEPRECATED_ENV_VARS = {
  'target-org': { deprecated: 'SIMPLY_CICD_ALIAS', current: 'SIMPLY_CICD_TARGET_ORG' },
  'target-dev-hub': { deprecated: 'SIMPLY_CICD_PACKAGING_DEVHUB', current: 'SIMPLY_CICD_TARGET_DEV_HUB' },
} as const;

/** The part of oclif's parse context these flags use: `token` is only set for command-line input. */
type FlagParseContext = { token?: unknown };

/** Reads a flag's deprecated variable, warning when it holds a value. A blank one counts as unset. */
async function readDeprecatedEnvVar(flag: keyof typeof DEPRECATED_ENV_VARS): Promise<string | undefined> {
  const { deprecated, current } = DEPRECATED_ENV_VARS[flag];
  const value = process.env[deprecated];
  if (!value?.trim()) {
    return undefined;
  }
  await Lifecycle.getInstance().emitWarning(
    messages.getMessage('warning.deprecatedEnvVar', [deprecated, current, flag]),
  );
  return value;
}

/**
 * What every `--target-org` flag shares. `--alias` and `SIMPLY_CICD_ALIAS` are its deprecated names.
 *
 * oclif reads one variable per flag, and treats an empty one as unset, so the deprecated variable is
 * the flag's default. `parse` covers a variable holding only spaces, which oclif does pass on.
 */
export const targetOrgFlagOptions = {
  char: 'o' as const,
  aliases: ['alias'],
  deprecateAliases: true,
  env: DEPRECATED_ENV_VARS['target-org'].current,
  parse: async (input: string, context: FlagParseContext): Promise<string> =>
    input.trim() || context.token ? input : ((await readDeprecatedEnvVar('target-org')) ?? ''),
  default: async (): Promise<string | undefined> => readDeprecatedEnvVar('target-org'),
  defaultHelp: (): Promise<undefined> => Promise.resolve(undefined),
  noCacheDefault: true,
};

/**
 * What every `--target-dev-hub` flag shares. `--packaging-devhub` and `SIMPLY_CICD_PACKAGING_DEVHUB`
 * are its deprecated names. The variables work as they do for {@link targetOrgFlagOptions}.
 */
export const targetDevHubFlagOptions = {
  char: 'v' as const,
  aliases: ['packaging-devhub'],
  deprecateAliases: true,
  env: DEPRECATED_ENV_VARS['target-dev-hub'].current,
  parse: async (input: string, context: FlagParseContext): Promise<string> =>
    input.trim() || context.token ? input : ((await readDeprecatedEnvVar('target-dev-hub')) ?? ''),
  default: async (): Promise<string | undefined> => readDeprecatedEnvVar('target-dev-hub'),
  defaultHelp: (): Promise<undefined> => Promise.resolve(undefined),
  noCacheDefault: true,
};

/**
 * {@link targetOrgFlagOptions} for the commands that need an org: when nothing names one, or the
 * flag is blank, they use the default org.
 */
export const targetOrgOrDefaultFlagOptions = {
  ...targetOrgFlagOptions,
  parse: async (input: string, context: FlagParseContext): Promise<string> =>
    (await targetOrgFlagOptions.parse(input, context)).trim() || getDefaultTargetOrg(),
  default: async (): Promise<string> => (await targetOrgFlagOptions.default()) ?? getDefaultTargetOrg(),
};

/**
 * The default target org, as configured: an alias or a username.
 *
 * @throws {SfError} `NoDefaultTargetOrgError` if none is set.
 */
async function getDefaultTargetOrg(): Promise<string> {
  const aggregator = await ConfigAggregator.create();
  const targetOrg = aggregator.getPropertyValue<string>(OrgConfigProperties.TARGET_ORG);
  if (!targetOrg) {
    throw messages.createError('error.noDefaultTargetOrg');
  }
  return targetOrg;
}
