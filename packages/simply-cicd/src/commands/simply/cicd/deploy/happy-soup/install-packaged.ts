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
import { Flags, SfCommand } from '@salesforce/sf-plugins-core';
import { deployHappySoup } from '@simplysf/simply-cicd-core';
import {
  debugFlag,
  deployProgressFileFlag,
  deployRulesFileFlag,
  orgAuthFlags,
  vcsFlags,
} from '../../../../../common/deploy/flags.js';
import { targetDevHubFlagOptions } from '../../../../../common/orgFlags.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-cicd', 'simply.cicd.deploy.happy-soup.install-packaged');

/** Installs packaged dependencies into the target org for a happy-soup deployment. */
export default class DeployHappySoupInstallPackaged extends SfCommand<void> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly flags = {
    ...SfCommand.baseFlags,
    ...orgAuthFlags,
    ...vcsFlags,
    ...debugFlag,
    ...deployProgressFileFlag,
    ...deployRulesFileFlag,
    'install-type': Flags.custom<'All' | 'Delta' | 'Upgrade'>({ options: ['All', 'Delta', 'Upgrade'] })({
      summary: messages.getMessage('flags.install-type.summary'),
      default: 'Upgrade',
    }),
    'upgrade-type': Flags.custom<'DeprecateOnly' | 'Mixed' | 'Delete'>({
      options: ['DeprecateOnly', 'Mixed', 'Delete'],
    })({
      summary: messages.getMessage('flags.upgrade-type.summary'),
      description: messages.getMessage('flags.upgrade-type.description'),
      default: 'Mixed',
    }),
    'target-dev-hub': Flags.string({
      ...targetDevHubFlagOptions,
      summary: messages.getMessage('flags.target-dev-hub.summary'),
    }),
  };

  public async run(): Promise<void> {
    const { flags } = await this.parse(DeployHappySoupInstallPackaged);

    await deployHappySoup({
      stage: 'install-packaged',
      alias: flags['target-org'],
      debug: flags.debug,
      deployProgressFile: flags['deploy-progress-file'],
      deployRulesFile: flags['deploy-rules-file'],
      installType: flags['install-type'],
      upgradeType: flags['upgrade-type'],
      vcsHost: flags['vcs-host'],
      vcsProvider: flags['vcs-provider'],
      packagingDevhub: flags['target-dev-hub'],
    });
  }
}
