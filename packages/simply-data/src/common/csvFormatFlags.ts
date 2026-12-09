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

import os from 'node:os';
import { Messages } from '@salesforce/core';
import { Flags } from '@salesforce/sf-plugins-core';
import { COLUMN_DELIMITERS, type ColumnDelimiter, type LineEnding } from '@simplysf/simply-data-core';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-data', 'csvFormat');

const DELIMITER_NAMES = Object.keys(COLUMN_DELIMITERS) as ColumnDelimiter[];

/**
 * `--column-delimiter`, shared by `simply data import` (reading) and `simply data export` (writing), with
 * the names and default `sf data import/export bulk` use.
 */
export const columnDelimiterFlag = {
  'column-delimiter': Flags.option({
    summary: messages.getMessage('flags.column-delimiter.summary'),
    options: DELIMITER_NAMES,
    default: 'COMMA' as ColumnDelimiter,
  })(),
};

/**
 * `--line-ending`, for `simply data export`. Unset means the OS's line ending, as with
 * `sf data export bulk`; read it through {@link resolveLineEnding}. There's no flag `default`, so that
 * generated help (and the README built on Windows) doesn't state one machine's value as everyone's.
 * `import` has no such flag: reading detects line endings.
 */
export const lineEndingFlag = {
  'line-ending': Flags.option({
    summary: messages.getMessage('flags.line-ending.summary'),
    options: ['LF', 'CRLF'] as const,
  })(),
};

/**
 * The line ending to write: the flag's, or the OS's when it's unset.
 *
 * @param flag - The `--line-ending` value.
 * @returns `CRLF` or `LF`.
 */
export function resolveLineEnding(flag: LineEnding | undefined): LineEnding {
  return flag ?? (os.EOL === '\r\n' ? 'CRLF' : 'LF');
}
