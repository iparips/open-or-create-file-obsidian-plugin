---
created: 2026-12-18
updated: 2026-12-18
---

# Update Dependencies

## Motivation

Several packages in package.json are behind their latest release, and Bun 1.4 is out. Updating now keeps the toolchain current while the gaps are small. The plugin's behaviour must not change.

## In Scope

- Raise Bun to its latest stable release first, in its own commit: package.json's packageManager, bun.lock, and the version named in docs/CONTRIBUTING.md. No workflow may name the old version.
- Apply every minor and patch update in one commit, with bun.lock refreshed.
- Apply each major update in its own commit, after reading its changelog or migration guide, fixing whatever it breaks.
- Run `bun run verify` after each commit and commit the reformatting it produces. It passes on the final commit, locally and in CI.
- Keep vitest and @vitest/coverage-v8 on one version, and fallow and fallow-type-aware on one exact version.
- Keep exact pins exact and caret ranges caret.
- Get past a failure by fixing the code: no eslint-disable, fallow-ignore or v8 ignore comments, and no config that loosens a rule, a limit or the coverage gate.
- No feature or refactor work beyond what an update forces.
- Hold back a major update needing more than a small, mechanical code change, as an open decision for Ilya, and ship the rest.

## The Pull Request Description

- Every package `bun outdated` reports as behind.
- A table of each updated package's old version, new version, and whether the update is patch, minor or major.
- Each update held back, and why.
- A note that the bundle, main.js, changes with the Bun update.
- Whether the eslint-plugin-n override stayed or went, and why.

## Out of Scope

CLAUDE.md's Constraints cover the first, second, fifth and sixth of these; the issue adds the rest.

- @codemirror/state and @codemirror/view: pinned to the versions obsidian lists as peerDependencies.
- typescript: stays on 6.x until typescript-eslint supports TS 7.
- obsidian: its types must not pass what minAppVersion in manifest.json supports without that being raised as a decision first.
- tyto-code-health: a git tag, bumped only if iparips/tyto-code-health-js has a newer tag.
- The eslint-plugin-n override: dropped only once @microsoft/eslint-plugin-sdl moves past eslint-plugin-n 17.10.3.
- main.js: never edited by hand.

## References

### Task

- [Issue #13](https://github.com/iparips/open-or-create-file-obsidian-plugin/issues/13) - open first, when checking what done means.
- package.json and bun.lock - open when changing a version or the packageManager pin.
- vite.config.mts - open when a vitest major changes the config shape.
- .github/workflows/ - open when checking no workflow names the old Bun version.
- [CLAUDE.md](../../../../../CLAUDE.md) - open when a pinning constraint is in doubt.
- [docs/CONTRIBUTING.md](../../../../CONTRIBUTING.md) - open when changing the Bun version it names.
