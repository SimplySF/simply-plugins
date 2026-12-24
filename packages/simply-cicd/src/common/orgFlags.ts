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

import { ConfigAggregator, Messages, OrgConfigProperties } from '@salesforce/core';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-cicd', 'simply.cicd.deploy');

/**
 * What every `--target-org` flag shares. `--alias` is its deprecated name; the environment variable
 * keeps its original name.
 */
export const targetOrgFlagOptions = {
  char: 'o' as const,
  aliases: ['alias'],
  deprecateAliases: true,
  env: 'SIMPLY_CICD_ALIAS',
};

/**
 * What every `--target-dev-hub` flag shares. `--packaging-devhub` is its deprecated name; the
 * environment variable keeps its original name.
 */
export const targetDevHubFlagOptions = {
  char: 'v' as const,
  aliases: ['packaging-devhub'],
  deprecateAliases: true,
  env: 'SIMPLY_CICD_PACKAGING_DEVHUB',
};

/**
 * The default target org, as configured: an alias or a username.
 *
 * @throws {SfError} `NoDefaultTargetOrg` if none is set.
 */
export async function getDefaultTargetOrg(): Promise<string> {
  const aggregator = await ConfigAggregator.create();
  const targetOrg = aggregator.getPropertyValue<string>(OrgConfigProperties.TARGET_ORG);
  if (!targetOrg) {
    throw messages.createError('error.noDefaultTargetOrg');
  }
  return targetOrg;
}
