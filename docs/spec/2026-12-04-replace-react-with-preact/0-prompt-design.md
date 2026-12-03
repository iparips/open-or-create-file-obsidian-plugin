---
created: 2026-12-04
updated: 2026-12-04
---

# Design Prompt: Replace React with Preact

Paste into a fresh session at the repo root.

```text
Design the spec in docs/spec/2026-12-04-replace-react-with-preact/. This is design only: write no production code and change nothing under src/, package.json or the config files.

Read 2-requirements.md, then 3-decisions.md, then 4-acceptance-criteria.md. D3 (Preact over the Setting API) is settled; do not reopen it. D1 (how react resolves to Preact in the bundle) and D2 (which test library) are yours to close in the design.

The change: swap react and react-dom for preact/compat so main.js no longer contains react-dom 19's createElement("script") calls, which block the Obsidian review. Component code should keep its React-style imports.

Load the sdd skill and follow references/design-conventions.md. Load code-generation and code-unit-tests with their TypeScript references. Repo rules are in docs/rules/. This change adds no new classes or domain types, so drop any section about new interfaces or domain modelling rather than filling it.

Verify these before trusting them (read 2026-12-04):
- The bundle is built by bun build in package.json's build:no-tests script, not esbuild.
- react-dom is imported only in src/settings/common/SettingsTab.ts, for createRoot.
- use-file-picker is the only third-party package importing react.
- Four test files import @testing-library/react.

The decision with teeth is D1. Whatever it picks must apply to the bundle, to Vitest, and to use-file-picker's own react import. Show how each of the three resolves to Preact, and how the design proves main.js lost the script calls.

Secondary: updating docs/architecture (4-settings-ui.md, 7-design-decisions.md, 8-testing.md, 9-dependencies.md) and the blocking row in docs/spec/2026-12-03-obsidian-review-fixes/2-requirements.md.

Plan unit tests against the existing suites under src/settings/**/__tests__/. The swap should need few or no new tests; say which existing tests prove behaviour held.

Do not run bun run build: it runs prettier --write over the repo. Use bun run test and bun run lint to check claims.

If the spec is wrong, fix the spec and say so rather than designing around it.
```
