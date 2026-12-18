---
created: 2026-12-18
updated: 2026-12-18
---

# Update Dependencies

## Motivation

Several packages in package.json are behind their latest release, and Bun is behind too. Keeping them current keeps security fixes flowing and keeps each future update small. Nothing in the plugin's behaviour should change.

## In Scope

- Run `bun outdated` and list every package that is behind, in the pull request's description.
- Raise Bun to its latest stable release first, in its own commit: package.json's packageManager, bun.lock reinstalled under it, and the version named in docs/CONTRIBUTING.md. Check no workflow names the old version, and note in the pull request that the bundle changes with it.
- Apply every minor and patch update in one commit, with bun.lock refreshed by `bun install`.
- Apply each major update in its own commit, after reading its changelog or migration guide, fixing whatever it breaks.
- Run `bun run verify` after each commit, committing the reformatting it produces.
- Keep vitest and @vitest/coverage-v8 on the same version, and fallow and fallow-type-aware on the same exact version.
- Keep exact pins exact and caret ranges caret.
- Hold back any major update needing more than a small, mechanical code change, raise it as an open decision, and ship the rest.
- Write the pull request's table of each package's old version, new version and update kind (patch, minor or major), with every held-back update and why.

## Out of Scope

These stay where they are unless the conditions below change, per CLAUDE.md's Constraints:

- @codemirror/state and @codemirror/view stay on the exact versions obsidian lists as peerDependencies, moving only if obsidian moves.
- typescript stays on 6.x until typescript-eslint supports TypeScript 7.
- obsidian's types go no further than manifest.json's minAppVersion supports, unless raising minAppVersion is raised as an open decision first.
- The eslint-plugin-n override stays until @microsoft/eslint-plugin-sdl, through eslint-plugin-obsidianmd, moves past eslint-plugin-n 17.10.3. The pull request says which way it went.
- tyto-code-health moves only to a newer tag on iparips/tyto-code-health-js.
- No suppression comment, and no config loosening a rule, limit or the coverage gate, to get past a failure.
- No feature or refactor work beyond what an update forces.

## References

### Task

- [Issue #13](https://github.com/iparips/open-or-create-file-obsidian-plugin/issues/13) - open first: the full brief and its done-when list.
- package.json - open when bumping a version: which pins are exact and which are caret.
- [CLAUDE.md](../../../../../CLAUDE.md) - open when an update touches a constrained package.
- [docs/CONTRIBUTING.md](../../../../CONTRIBUTING.md) - open when raising Bun: it names the pinned version.
- .github/workflows/build.yml - open when raising Bun: it reads the version from package.json.
