---
created: 2026-12-04
updated: 2026-12-04
---

# Design Prompt: Replace React with Preact

Paste into a fresh session at the repo root.

```text
Design the spec in docs/spec/2026-12-04-replace-react-with-preact/. This is design only: write no production code and change nothing under src/, package.json or the config files.

Read 2-requirements.md, then 3-decisions.md, then 4-acceptance-criteria.md. Every decision is settled: Preact used directly, with no preact/compat and no alias (D1), @testing-library/preact (D2), and Preact over the Setting API (D3). Do not reopen them.

The change: replace React with Preact as its own framework, so main.js no longer contains react-dom 19's createElement("script") calls, which block the Obsidian review. Imports, component types, the mount in SettingsTab.ts and text input events all change; use-file-picker goes.

Load the sdd skill and follow references/design-conventions.md. Load code-generation and code-unit-tests with their TypeScript references. Repo rules are in docs/rules/. This change adds no new classes or domain types, so drop any section about new interfaces or domain modelling rather than filling it.

Verify these before trusting them (read 2026-12-04):
- The bundle is built by bun build in package.json's build:no-tests script, not esbuild.
- react-dom is imported only in src/settings/common/SettingsTab.ts, for createRoot.
- use-file-picker is the only third-party package importing react, used once in ActionsHeader.tsx.
- SettingInput.tsx holds the only DOM onChange handler on a text input.
- Four test files import @testing-library/react.
- The only React namespace uses are React.FC (seven) and one React.createElement.

With no open decision, the part with teeth is the file input replacing use-file-picker: how ActionsHeader opens it, reads the chosen file, and hands the text to parseSettings, and whether SelectedFiles in src/types.ts goes with it. Also say how the design proves main.js lost the script calls, and that no react import survives anywhere, node_modules dependents included.

Secondary: updating docs/architecture (4-settings-ui.md, 7-design-decisions.md, 8-testing.md, 9-dependencies.md) and the blocking row in docs/spec/2026-12-03-obsidian-review-fixes/2-requirements.md.

Plan unit tests against the existing suites under src/settings/**/__tests__/. Say which existing tests prove behaviour held, and plan new ones for the file input and for per-keystroke updates through onInput.

Do not run bun run build: it runs prettier --write over the repo. Use bun run test and bun run lint to check claims.

If the spec is wrong, fix the spec and say so rather than designing around it.
```
