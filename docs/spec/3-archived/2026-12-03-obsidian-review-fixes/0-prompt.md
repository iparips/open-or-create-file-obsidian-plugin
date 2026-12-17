---
created: 2026-12-04
updated: 2026-12-04
---

# Implementation Prompt: Remaining Review Warnings

Paste into a fresh session at the repo root.

```text
Build the design in docs/spec/3-archived/2026-12-03-obsidian-review-fixes/5-design-remaining-warnings.md: clear the Open source-code and dependency warnings from the 0.5.4 Obsidian review rescan.

Read 2-requirements.md and the design up front; its Decisions section is settled. Commit per the design's Build Order, running bun run build after each. Read 3-acceptance-criteria.md once the code commits are in. As each row lands, set it to Fixed in 2-requirements.md with the commit hash.

Conventions: CLAUDE.md, docs/rules/maintainability_rules.md and docs/rules/unit_test_rules.md. Load the code-generation and code-unit-tests skills with their TypeScript references before touching source or tests.

Verify before trusting (read 2026-12-04):
- Nothing imports builtin-modules; the build is bun build, not esbuild.
- commandCallback.ts:73 is the only place a rejection from ObsidianAdapter reaches the user.
- ActionsHeader.test.tsx reads the file input from the spied click's context, so it should survive the createEl change once the polyfill is registered.
- The dependency trial was in a scratch copy: confirm bun audit is clean after a fresh bun install, and that @codemirror/state, @codemirror/view and typescript stay where CLAUDE.md pins them.

The end-to-end check is the acceptance criteria in a test vault (install with ./install). Leave them for me if you cannot reach a vault, and say which you ran.

Leave the Release-name and clean-build rows Open. Do not publish a release.

If the spec is wrong, fix the spec and say so rather than building around it.
```
