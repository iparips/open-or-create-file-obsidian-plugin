---
created: 2026-12-04
updated: 2026-12-04
---

# Design Prompt: Export Settings on Mobile

Paste into a fresh session at the repo root.

```text
Design the spec in docs/spec/2-active/2026-12-04b-mobile-settings-export/. This is design only: write no production or test code and change nothing under src/.

Read 2-requirements.md, 3-decisions.md and 4-acceptance-criteria.md, in that order. Every decision is resolved: D1 is share sheet only, with no fallback.

The change: on mobile, Export settings shows only where navigator.canShare accepts the settings file, and a tap hands it to navigator.share. Elsewhere on mobile it stays hidden. Desktop keeps file-saver.

Load the sdd skill and follow references/design-conventions.md. Load code-generation and its TypeScript reference before naming anything. Repo conventions: CLAUDE.md, docs/rules/maintainability_rules.md and docs/rules/unit_test_rules.md. The Logging section shrinks to the one or two console points the plugin's top-level logging allows; there are no metrics or report entries, so drop those rows.

Verify before trusting (read 2026-12-04):
- ActionsHeader.tsx hides Export settings on Platform.isMobile, and its test mocks Platform through a hoisted object.
- happy-dom, the test environment, has no navigator.share or navigator.canShare, so tests must stub both.

What the design has to settle: which class owns the share-or-hide choice and the File it builds, and how ActionsHeader asks it whether to show the button. Keep the tap-to-share path free of awaits, per the activation assumption in 3-decisions.md, and say how a cancel is told apart from a failure.

Plan the unit tests against src/settings/common/components/__tests__/ActionsHeader.test.tsx, which already mocks Platform, Notice and file-saver.

Use bun run test to check anything; bun run build reformats the repo.

If the spec is wrong, fix the spec and say so rather than designing around it.
```
