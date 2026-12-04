---
created: 2026-12-04
updated: 2026-12-04
---

# Design Prompt: Export Settings on Mobile

Paste into a fresh session at the repo root.

```text
Design the spec in docs/spec/2026-12-04b-mobile-settings-export/. This is design only: write no production or test code and change nothing under src/.

Read 2-requirements.md, 3-decisions.md and 4-acceptance-criteria.md, in that order. D1 is settled: share sheet on mobile, vault write as the fallback. D2, where the fallback writes and what happens when the file exists, is yours to close in the design.

The change: on mobile, export shares the settings file through navigator.share where the webview can share files, and otherwise writes it into the vault with a notice naming the path. Desktop keeps file-saver.

Load the sdd skill and follow references/design-conventions.md. Load code-generation and its TypeScript reference before naming anything. Repo conventions: CLAUDE.md, docs/rules/maintainability_rules.md and docs/rules/unit_test_rules.md. The Logging section shrinks to the one or two console points the plugin's top-level logging allows; there are no metrics or report entries, so drop those rows.

Verify before trusting (read 2026-12-04):
- ActionsHeader.tsx receives no app, and SettingsTab.ts is the only settings class holding one.
- The obsidian mock in src/test-support/__mocks__/obsidian.ts exports neither Platform nor Notice.
- Obsidian's typings declare Platform.isMobile and Vault.create(path, data).

The decision with teeth is where the export logic lives and how it reaches the vault. ActionsHeader has no app today, so the design either threads one down from SettingsTab through SettingsLayout or passes in a narrower port. Say which, name the class that owns the share-or-write choice, and keep the click-to-share path free of awaits, per the activation assumption in 3-decisions.md.

Plan the unit tests against src/settings/common/components/__tests__/ActionsHeader.test.tsx, which already mocks file-saver and stubs a DOM API to intercept the import input.

Use bun run test to check anything; bun run build reformats the repo.

If the spec is wrong, fix the spec and say so rather than designing around it.
```
