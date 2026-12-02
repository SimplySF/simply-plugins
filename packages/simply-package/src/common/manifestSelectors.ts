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

import { SfError } from '@salesforce/core';
import { XMLParser } from 'fast-xml-parser';

type RawManifestType = { name?: unknown; members?: unknown };
type RawManifest = { Package?: { types?: RawManifestType | RawManifestType[] } };

const asArray = <T>(value: T | T[] | undefined): T[] =>
  value === undefined ? [] : Array.isArray(value) ? value : [value];

/**
 * Turns a `package.xml` into `Type:FullName` component selectors, one per `<members>` of each
 * `<types>` block, in file order.
 *
 * @param xml - The manifest's text.
 * @returns The selectors.
 * @throws {SfError} `ManifestWildcardError` for a `*` member, since a wildcard could empty a whole
 * package, and `EmptyManifestError` when the file names no members at all.
 */
export function manifestSelectors(xml: string): string[] {
  // Keep every value a string: a member such as `1234` must not become a number.
  const parsed = new XMLParser({ parseTagValue: false }).parse(xml) as RawManifest;

  const selectors: string[] = [];
  const wildcardTypes: string[] = [];
  for (const type of asArray(parsed.Package?.types)) {
    const name = typeof type.name === 'string' ? type.name.trim() : '';
    if (!name) continue;
    for (const member of asArray(type.members)) {
      if (typeof member !== 'string' || !member.trim()) continue;
      if (member.trim() === '*') {
        wildcardTypes.push(name);
        continue;
      }
      selectors.push(`${name}:${member.trim()}`);
    }
  }

  if (wildcardTypes.length > 0) {
    throw new SfError(
      `The manifest uses a "*" wildcard for ${wildcardTypes.join(', ')}. Wildcards aren't supported.`,
      'ManifestWildcardError',
      ['List each component by name, so that a wildcard can never remove a whole package by mistake.'],
    );
  }
  if (selectors.length === 0) {
    throw new SfError('The manifest names no components.', 'EmptyManifestError', [
      'Check that the file is a package.xml with <types> blocks that hold <members> and <name>.',
    ]);
  }
  return selectors;
}
