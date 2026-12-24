# 0080 — Turborepo for build, lint, and test tasks

**Status:** Implemented
**Package:** repo tooling — root config, every `packages/*/package.json` (`scripts` and `wireit` only), CI, and git hooks
**Date:** 2026-12-24

This brings over the change `simply-plugins-core` made in its
[0084](https://github.com/SimplySF/simply-plugins-core/blob/main/docs/design/0084-turborepo-task-running.md).
That doc has the full reasoning. This one records what applies here and what differs.

## Problem

Task running is split across two tools. `lerna run` orders packages by dependency, and Wireit caches
the scripts inside each package. Each package's Wireit config lists only its own files as inputs, so
a cached run can miss a change in a workspace package it depends on. Both of these were reproduced
here with a warm cache:

- Removing the `requireConnection` export from `simply-plugin-kit` breaks the plugins that use it,
  but `lerna run compile` still exits 0.
- Changing a flag in `simply-plugin-kit`'s shared `targetOrgFlags` changes the snapshots of nine
  packages, but `pnpm run build` in `simply-flow` and `simply` regenerates neither one's
  `command-snapshot.json`.

`test.yml` restores a Wireit cache, so CI was exposed too.

Measured on 4 cores with all 17 packages (single runs, so treat small differences as noise):

| Scenario                      | Lerna + Wireit | Turborepo |
| ----------------------------- | -------------: | --------: |
| `build`, cold                 |           157s |      150s |
| `test` straight after `build` |           160s |      132s |
| `build`, nothing changed      |             9s |      0.9s |
| Shared export removed, warm   |     **passes** | **fails** |
| Shared flag changed, warm     |  not picked up | picked up |

Cold builds barely change. That time is `tsc`, ESLint, and loading the plugins, not the task runner.

## Decision

Replace `lerna run` and Wireit with Turborepo. Keep Lerna for versioning, changelogs, GitHub
releases, and publishing.

## Behavior

The root commands contributors type stay the same:

| Command              | Ran before            | Runs now                                                                        |
| -------------------- | --------------------- | ------------------------------------------------------------------------------- |
| `pnpm run build`     | `lerna run build`     | `turbo run compile command-snapshot tool-snapshot lint`                         |
| `pnpm run compile`   | `lerna run compile`   | `turbo run compile`                                                             |
| `pnpm run lint`      | `lerna run lint`      | `turbo run lint`                                                                |
| `pnpm test`          | `lerna run test`      | `turbo run test:compile test:only test:command-reference test:json-schema lint` |
| `pnpm run test:only` | `lerna run test:only` | `turbo run test:only`                                                           |
| `pnpm run format`    | `lerna run format`    | `turbo run format` (uncached, because it writes to `src`)                       |

Task rules:

| Task                     | Waits for                                     | Cached output             |
| ------------------------ | --------------------------------------------- | ------------------------- |
| `compile`                | `compile` in every upstream workspace package | `lib/**`, `*.tsbuildinfo` |
| `lint`                   | `compile` in every upstream workspace package | none (pass result only)   |
| `command-snapshot`       | the package's own `compile`                   | `command-snapshot.json`   |
| `tool-snapshot`          | the package's own `compile`                   | `test/tool-snapshot.json` |
| `test:compile`           | the package's own `compile`                   | none                      |
| `test:only`              | the package's own `compile`                   | none                      |
| `test:command-reference` | the package's own `compile`                   | `tmp/root/**`             |
| `test:json-schema`       | the package's own `compile`                   | none                      |

A task's cache key covers its package's files, the keys of the tasks it waits for, the lockfile, and
the shared root config. `CHANGELOG.md` and `README.md` are left out.

### What differs from `simply-plugins-core`

- **Snapshots are committed files that a task writes.** They are outputs, so a cached build restores
  them and CI's `git diff --exit-code` still works. They are left out of the cache keys, so
  regenerating one doesn't invalidate the task that wrote it. The exception is `test:only`, which
  keeps `test/tool-snapshot.json` in its key because a `simply-sf-mcp` test reads it.
- **The orchestrator needs no special wiring.** `simply` listed every bundled plugin's `compile` by
  hand in its Wireit config. Turborepo gets that from its `dependencies`, so a newly bundled plugin
  needs no extra step.
- **`pre-push` runs `build` and then `test`, not one combined command.** Turborepo works out cache
  keys when a run starts, so a combined run could test against a snapshot it was rewriting.
- **Windows sets `SHELL`.** When it's unset, oclif starts PowerShell to detect the shell each time it
  loads, which is once per `Command.run()` in a test. Under Turborepo, which hides undeclared
  environment variables from tasks, that took about 17s a time and tests hit the 30s timeout. Which
  hidden variable slows PowerShell down wasn't tracked down. `vitest.setup.ts` sets `SHELL` for tests,
  and `test.yml` sets it for the other tasks. Building locally on Windows without it still works, but
  the snapshot tasks are slower.
- **Windows CI runs `pnpm test --concurrency=2`**, so at most two packages run vitest at once, as
  before.
- **`docs.yml` is unchanged.** The site is built from READMEs, not compiled packages.

In CI, `test.yml` restores and saves a cache per OS, Node version, and commit. It also runs on `main`
when the release workflow completes, because new branches start from the release commit and can read
caches saved on `main`. `release.yml` restores nothing: what gets published is always built from
scratch.

## Alternatives considered

- **List upstream packages in each Wireit config.** `simply`'s `command-snapshot` did this. It has to
  be maintained by hand in 17 files, and nothing fails when an entry is missing.
- **Use Lerna's own task cache (Nx).** `simply-plugins-core` rejected it, and one setup across the two
  repos is worth more than a different choice here.

## Testing

- A cold `pnpm run build` and `pnpm test` pass, with all 797 unit tests, and leave the snapshots
  unchanged. A repeat run is fully cached.
- The two problems above are caught with a warm cache.
- A hand-edited `command-snapshot.json` is put right by the next build.
- `npm pack` lists the same files as before for `simply-flow`, `simply-sf-mcp`, and
  `simply-plugin-kit`.

## Known limitation

Wireit deleted a package's old output when a source file was removed. Turborepo does not, so a
deleted command's output stays in a local `lib/`, where oclif can still find it, until `lib/` and
`tsconfig.tsbuildinfo` are deleted. Published packages are not affected, because releases build from
a fresh checkout.
