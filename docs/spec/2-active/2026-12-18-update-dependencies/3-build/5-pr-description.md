---
created: 2026-12-18
updated: 2026-12-18
---

# #13: Update dependencies to their latest compatible releases

Issue: [#13](https://github.com/iparips/open-or-create-file-obsidian-plugin/issues/13)

Closes #13. Spec: [docs/spec/2-active/2026-12-18-update-dependencies](docs/spec/2-active/2026-12-18-update-dependencies/index.md)

## Motivation

Bun 1.4 is out and sixteen packages had fallen behind. Updating while the gaps are small keeps the toolchain current, with the plugin's behaviour unchanged.

## Outline

`bun outdated` under Bun 1.3.13 listed every package below as behind, plus the held-back ones further down.

| Package                     | Old     | New     | Kind  |
| --------------------------- | ------- | ------- | ----- |
| bun (packageManager)        | 1.3.13  | 1.4.5   | minor |
| preact                      | 11.2.0  | 11.3.0  | minor |
| eslint                      | 10.16.0 | 10.17.0 | minor |
| fallow, fallow-type-aware   | 3.57.0  | 3.59.0  | minor |
| obsidian-typings            | 6.64.0  | 6.66.0  | minor |
| tslib                       | 2.8.1   | 2.9.1   | minor |
| typescript-eslint           | 8.74.0  | 8.76.0  | minor |
| @testing-library/user-event | 14.6.14 | 14.6.15 | patch |
| @types/node                 | 26.6.11 | 26.6.12 | patch |
| prettier                    | 3.10.2  | 3.10.3  | patch |
| vitest, @vitest/coverage-v8 | 4.1.12  | 5.1.2   | major |
| @testing-library/jest-dom   | 7.0.1   | 8.0.0   | major |
| jsdom                       | 30.1.3  | 31.3.0  | major |

- The bundle, main.js, changes with Bun 1.4.5 and preact 11.3.0. docs/CONTRIBUTING.md names the new Bun version; the workflows read it from package.json.
- The three majors needed no code or config change. Each sits in its own commit.
- No dependency was added.

### Held back

- @codemirror/view 6.44.3: obsidian 1.16.0, still the latest, pins 6.43.13 as its peer.
- typescript 7.1.2: typescript-eslint 8.76.0's peer stops below 6.1.
- obsidian: already on its latest release, 1.16.0, so minAppVersion raises no question.
- tyto-code-health: iparips/tyto-code-health-js has no tag past 0.2.1.
- The eslint-plugin-n override stays: @microsoft/eslint-plugin-sdl 1.1.0, the latest, still pins eslint-plugin-n 17.10.3.

### Already on main

`bun run verify`'s Prettier step strips the trailing blank line from .github/workflows/build-issue.yml. This branch leaves the file as main has it, since a CI agent cannot push workflow edits.

## Test plan

- `bun run verify` passed after every commit: 196 tests, coverage unchanged at 367 of 371 statements.
- By hand in Obsidian: the three checks in [the acceptance criteria](docs/spec/2-active/2026-12-18-update-dependencies/1-requirements/3-acceptance-criteria.md), since no test loads the bundle.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
