---
created: 2026-12-04
updated: 2026-12-04
---

# Implementation Prompt: Replace React with Preact

Paste into a fresh session at the repo root.

```text
Build the spec in docs/spec/3-archived/2026-12-04-replace-react-with-preact/: replace React with Preact, used directly, so main.js stops creating script elements.

Read 2-requirements.md and 3-decisions.md up front; every decision is resolved. Work through 7-tasks.md in order. Read 4-acceptance-criteria.md before task 8, and the architecture docs only at task 9.

Conventions: CLAUDE.md, docs/rules/maintainability_rules.md and docs/rules/unit_test_rules.md. Load the code-generation and code-unit-tests skills with their TypeScript references before touching source or tests.

Verify before trusting (read 2026-12-04):
- Eight non-test files under src/settings import react; SettingsTab.ts is the only one importing react-dom.
- SettingInput.tsx holds the only DOM onChange on a text input. SettingToggle.tsx wraps Obsidian's ToggleComponent and needs no event change.
- use-file-picker is used only in ActionsHeader.tsx, and SelectedFiles in src/types.ts only there.
- No other package in node_modules that ships in main.js imports react.

The end-to-end check the suite cannot make is the acceptance criteria: install the build in a test vault and run them, including the Android import check against the current release first. Leave the checks for me if you cannot reach a vault, and say which you ran.

If the spec is wrong, fix the spec and say so rather than building around it.
```
