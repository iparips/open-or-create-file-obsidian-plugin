---
created: 2026-12-18
updated: 2026-12-18
---

# Design: Update Dependencies

## Goal

Move Bun and every package `bun outdated` lists to its latest release the stack allows, one commit per step, with the plugin's behaviour unchanged.

## Behaviour Change

| Concern           | Today                     | New                                  |
|-------------------|---------------------------|--------------------------------------|
| Plugin behaviour  | as shipped in 0.5.7       | unchanged                            |
| Bundle (main.js)  | built by Bun 1.3.13       | built by Bun 1.4.5, so its bytes move |
| Test runner       | vitest 4.1.12             | vitest 5.1.2                         |
| Gate              | `bun run verify` passes   | `bun run verify` passes              |

No sequence diagram, interfaces or log points: no runtime path, type or log line changes.

## The Updates

Versions read from `bun outdated` under Bun 1.3.13 on 2026-12-18. Bun's latest stable on npm is 1.4.5.

| Package                     | Old     | New     | Kind  | Commit |
|-----------------------------|---------|---------|-------|--------|
| bun (packageManager)        | 1.3.13  | 1.4.5   | minor | 1      |
| preact                      | 11.2.0  | 11.3.0  | minor | 2      |
| eslint                      | 10.16.0 | 10.17.0 | minor | 2      |
| fallow, fallow-type-aware   | 3.57.0  | 3.59.0  | minor | 2      |
| obsidian-typings            | 6.64.0  | 6.66.0  | minor | 2      |
| tslib                       | 2.8.1   | 2.9.1   | minor | 2      |
| typescript-eslint           | 8.74.0  | 8.76.0  | minor | 2      |
| @testing-library/user-event | 14.6.14 | 14.6.15 | patch | 2      |
| @types/node                 | 26.6.11 | 26.6.12 | patch | 2      |
| prettier                    | 3.10.2  | 3.10.3  | patch | 2      |
| vitest, @vitest/coverage-v8 | 4.1.12  | 5.1.2   | major | 3      |
| @testing-library/jest-dom   | 7.0.1   | 8.0.0   | major | 4      |
| jsdom                       | 30.1.3  | 31.3.0  | major | 5      |

Held, per the requirements' Out of Scope: @codemirror/view 6.44.3 (obsidian 1.16.0 pins 6.43.13), typescript 7.1.2 (typescript-eslint's peer stops below 6.1), tyto-code-health (no tag past 0.2.1), and the eslint-plugin-n override (sdl 1.1.0 still pins 17.10.3).

## How Each Pin Moves

- Exact pins stay exact: fallow, fallow-type-aware, tslib, typescript-eslint, eslint-plugin-obsidianmd.
- Caret ranges stay caret, raised to the new version, so bun.lock and package.json agree.
- typescript stays "6".

## What The Majors Ask

- vitest 5: needs Node 22.12 or later and Vite 6.4 or later. clearMocks now defaults to true, coverage include and exclude match relative to the root without picomatch's contains, and artefacts land in .vitest/. vite.config.mts uses root-relative globs already, so coverage's file set should hold. A test relying on mock history surviving across tests would fail and gets fixed in the test.
- @testing-library/jest-dom 8: its peer is vitest ">=5 <6", so it follows commit 3. No source file imports it.
- jsdom 31: needs Node 22.22.2, 24.15 or 26 and later. No source file imports it; the suite runs on happy-dom.

A major needing more than a small mechanical change is held back as an open decision, per the requirements.

## Unit Tests

No new tests. The existing suite and coverage gate, run by `bun run verify` after every commit, are the check that behaviour holds.

## Build Order

1. Bun 1.4.5: packageManager in package.json, bun.lock reinstalled under it, docs/CONTRIBUTING.md's Setup step 1. The workflows read the version from package.json (bun-version-file), so none needs editing.
2. Minor and patch updates, bun.lock refreshed.
3. vitest and @vitest/coverage-v8 to 5.1.2, with any fix vitest 5 forces.
4. @testing-library/jest-dom to 8.0.0.
5. jsdom to 31.3.0.

Each commit carries the formatting `bun run verify` produces and leaves verify green.

## Out of Scope

- Removing jsdom or @testing-library/jest-dom, though no file imports either: that is a cleanup, not an update.

## References

- [Requirements](../1-requirements/1-requirements.md)
- [Vitest 5 migration guide](https://vitest.dev/guide/migration)
- package.json:6 - the packageManager pin
- docs/CONTRIBUTING.md:7 - the Bun version named in Setup
- vite.config.mts:10-28 - the test and coverage config vitest 5 reads
- .github/workflows/build.yml:54, build.yml:126, build-issue.yml:46 - bun-version-file: package.json
