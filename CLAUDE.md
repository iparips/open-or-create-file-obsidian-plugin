# Open or Create File - Obsidian Plugin

## Commands

- Test: `bun run test`
- Verify: `bun run verify` (type-checks, tests with the coverage gate, lints, runs fallow, formats, bundles). CI runs the same checks as separate steps.
- Build: `bun run build` (bundles to main.js at repo root, nothing else)
- Version bump: `bun run version:patch` (also updates manifest.json and versions.json)

## Constraints

- @codemirror/state and @codemirror/view must stay pinned to the exact versions
  obsidian lists as peerDependencies. Don't let `bun update --latest` bump them.
- typescript must stay on 6.x until typescript-eslint supports TS 7.
- main.js at repo root is a build artefact; never edit it.
- Bun is pinned in package.json's packageManager, and CI builds with that version. Raising it changes the bundle: say the new version in docs/CONTRIBUTING.md too.
- The eslint-plugin-n override clears a minimatch advisory. @microsoft/eslint-plugin-sdl, via
  eslint-plugin-obsidianmd, pins 17.10.3. Drop the override once sdl moves past it.

## Docs

- Architecture overview: docs/architecture/README.md
- Specs live under docs/spec/ (not spec/), one folder per feature named YYYY-MM-DD-<slug> for the date work started, laid out per the sdd skill.
- Each spec sits in a stage folder: 1-ideas (ideas for the future), 2-active (being built), 3-archived (shipped). Moving a spec between stages is the user's call.
- Code rules live in docs/rules/.

## Review Tooling

- Gate: `bun run verify`

## Skill Inputs

| Skill | Variable                  | Value                         |
| ----- | ------------------------- | ----------------------------- |
| sdd   | work_dir                  | docs/spec                     |
| sdd   | sdd.work_lifecycle_stages | 1-ideas, 2-active, 3-archived |
