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

import { SfCommand, Flags } from '@salesforce/sf-plugins-core';
import { Messages } from '@salesforce/core';
import { requireConnection, targetOrgFlags } from '@simplysf/simply-plugin-kit';
import {
  listInstalledPackageComponents,
  type ListInstalledPackageComponentsResult,
} from '@simplysf/simply-package-core';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-package', 'simply.package.component.list');

export type { ListInstalledPackageComponentsResult };

/**
 * Lists the components of a package installed in an org, as Setup's View Components page shows
 * them. The work is simply-package-core's `listInstalledPackageComponents` (see design 0072).
 */
export default class PackageComponentList extends SfCommand<ListInstalledPackageComponentsResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly flags = {
    ...SfCommand.baseFlags,
    ...targetOrgFlags,
    package: Flags.string({
      summary: messages.getMessage('flags.package.summary'),
      description: messages.getMessage('flags.package.description'),
      char: 'p',
      required: true,
    }),
  };

  /** @returns The resolved package and every row of its components page. */
  public async run(): Promise<ListInstalledPackageComponentsResult> {
    const { flags } = await this.parse(PackageComponentList);

    this.spinner.start(messages.getMessage('info.loading'));
    const result = await listInstalledPackageComponents({
      connection: requireConnection(flags),
      package: flags.package,
    });
    this.spinner.stop();

    const components = [...result.components].sort(
      (a, b) => a.typeLabel.localeCompare(b.typeLabel) || a.label.localeCompare(b.label),
    );

    this.styledHeader(messages.getMessage('info.header', [result.package.name, result.package.id]));
    this.table({
      data: components.map((component) => ({
        name: component.label,
        parent: component.parentLabel ?? '',
        type: component.typeLabel,
        id: component.id,
        removable: component.removable ? 'yes' : 'no',
      })),
      columns: [
        { key: 'name', name: 'NAME' },
        { key: 'parent', name: 'PARENT' },
        { key: 'type', name: 'TYPE' },
        { key: 'id', name: 'ID' },
        { key: 'removable', name: 'REMOVABLE' },
      ],
    });
    this.info(messages.getMessage('info.summary', [components.length]));

    return { package: result.package, components };
  }
}
