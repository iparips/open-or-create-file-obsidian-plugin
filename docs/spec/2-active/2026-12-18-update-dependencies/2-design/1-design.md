---
created: 2026-12-18
updated: 2026-12-18
---

# Design: Update Dependencies

## Goal

Raise Bun and every package in package.json to its latest compatible release, in commits that each pass `bun run verify`, with no change to what the plugin does.

## Behaviour Change

| Concern                  | Today                                | New                                                         |
| ------------------------ | ------------------------------------ | ----------------------------------------------------------- |
| Plugin behaviour         | as shipped in 0.5.7                  | unchanged                                                   |
| Bun pinned in CI         | 1.3.13                               | 1.4.5                                                       |
| main.js bundle           | built by Bun 1.3.13                  | built by Bun 1.4.5, so its bytes differ                     |
| Test runner              | vitest 4.1.12                        | vitest 5.1.2                                                |
| Coverage report location | coverage/coverage-final.json         | unchanged: the gate and fallow read it there                |
| Held at today's version  | -                                    | typescript, @codemirror/view, obsidian, tyto-code-health    |

No source path changes, so the design carries no sequence diagram, new interfaces, logging or unit-test plan. The existing suite and the coverage gate are the check that behaviour holds.

## Versions

From `bun outdated` under Bun 1.3.13 on 2026-12-18.

| Package                     | Pin   | Old     | New     | Kind  |
| --------------------------- | ----- | ------- | ------- | ----- |
| Bun (packageManager)        | exact | 1.3.13  | 1.4.5   | minor |
| preact                      | caret | 11.2.0  | 11.3.0  | minor |
| @testing-library/user-event | caret | 14.6.14 | 14.6.15 | patch |
| @types/node                 | caret | 26.6.11 | 26.6.12 | patch |
| eslint                      | caret | 10.16.0 | 10.17.0 | minor |
| fallow, fallow-type-aware   | exact | 3.57.0  | 3.59.0  | minor |
| obsidian-typings            | caret | 6.64.0  | 6.66.0  | minor |
| prettier                    | caret | 3.10.2  | 3.10.3  | patch |
| tslib                       | exact | 2.8.1   | 2.9.1   | minor |
| typescript-eslint           | exact | 8.74.0  | 8.76.0  | minor |
| vitest, @vitest/coverage-v8 | caret | 4.1.12  | 5.1.2   | major |
| @testing-library/jest-dom   | caret | 7.0.1   | 8.0.0   | major |
| jsdom                       | caret | 30.1.3  | 31.3.0  | major |

A caret range moves its floor to the new version, so `^11.2.0` becomes `^11.3.0`.

## Held Back

- typescript 7.1.2: typescript-eslint 8.76.0 declares typescript below 6.1.0 as its peer.
- @codemirror/view 6.44.3: obsidian 1.16.0 lists 6.43.13 as its peer, and obsidian is already on its latest release.
- The eslint-plugin-n 17.24.0 override stays: @microsoft/eslint-plugin-sdl 1.1.0, its latest, still pins 17.10.3.
- tyto-code-health stays on tag 0.2.1, the newest on iparips/tyto-code-health-js.

## What Each Major Breaks

- vitest 5: requires Node 22 and Vite 6.4, clears mocks before each test by default, and fails a test whose async assertion is not awaited. Any test leaning on mock state from an earlier test, or on an unawaited assertion, fails and is fixed in the test. Its new `.vitest` directory convention covers the json, junit, blob and UI reporters, not coverage, so coverage/coverage-final.json stays where the gate and fallow read it.
- @testing-library/jest-dom 8: drops support for vitest below 5, so it lands after vitest. No API change.
- jsdom 31: changes its canvas backend, CSS engine and parsing. The suite runs on happy-dom and nothing in src imports jsdom, so no code changes.

## Build Order

Each commit passes `bun run verify` under Bun 1.4.5 and carries the formatting it produces.

1. Raise Bun to 1.4.5: package.json's packageManager, bun.lock reinstalled under it, and the version named in docs/CONTRIBUTING.md's Setup step 1. The workflows read the version from package.json through `bun-version-file`, so none names it.
2. Apply every minor and patch update in the Versions table, refreshing bun.lock with `bun install`.
3. Raise vitest and @vitest/coverage-v8 to 5.1.2 together, fixing any test vitest 5 fails.
4. Raise @testing-library/jest-dom to 8.0.0.
5. Raise jsdom to 31.3.0.

A major needing more than a small, mechanical change is reverted and raised in this stage's decisions file instead.

## Out of Scope

- Holding obsidian's types to manifest.json's minAppVersion of 1.5.7: they already run past it at 1.16.0, which this update leaves alone.
- Dropping jsdom and @testing-library/jest-dom, which nothing in src imports: removing a dependency is not an update.

## References

- [Requirements](../1-requirements/1-requirements.md)
- package.json lines 30-63: the devDependencies, overrides and dependencies blocks
- docs/CONTRIBUTING.md line 7: names Bun 1.3.13
- .github/workflows/build.yml lines 52-54 and .github/workflows/build-issue.yml lines 44-46: read Bun's version from package.json
- vite.config.mts line 14: the test environment, happy-dom
- scripts/coverage-gate.mjs line 7: reads coverage/coverage-final.json
