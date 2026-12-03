---
created: 2026-12-04
updated: 2026-12-04
---

# Replace React with Preact

## Motivation

The Obsidian plugin review fails 0.5.1 on one blocking error: the code creates script elements at runtime. All three createElement("script") calls in main.js come from react-dom 19, in its script resource hoisting. The plugin never renders a script element, but the bundler cannot drop the code, and the reviewer did not accept that explanation.

Preact has no script hoisting, so swapping it in removes the finding at its source. It also cuts the bundle by roughly 180 KB, since Preact is about 10 KB against react-dom's 190 KB.

## In Scope

- Replace the react and react-dom runtime dependencies with preact, through its compat layer, so component code keeps its React-style imports.
- Point the production bundle (bun build in package.json) at Preact for every react and react-dom import, including those inside use-file-picker.
- Point the Vitest run (vite.config.ts) at Preact, so the four React test files exercise the runtime that ships.
- Keep the TypeScript types and the jsx setting in tsconfig.json consistent with the runtime that ships.
- Keep behaviour unchanged: the settings tab renders, edits save, commands add and delete, settings import and export.
- Leave main.js with no createElement("script") call.
- Update the architecture docs that name React as the settings UI runtime.
- Mark the blocking row in the review fixes spec as resolved by this spec.

## Out of Scope

- Rewriting the settings UI on Obsidian's Setting API. It would also unlock getSettingDefinitions(), but it rewrites every component; revisit only if Preact fails review.
- The other review warnings, which the review fixes spec owns.

## References

### Task

- main.js - open first: grep it for createElement("script") before and after, to confirm the finding is gone.
- package.json - open when changing dependencies or the build:no-tests bundle command.
- vite.config.ts - open when aliasing the test runtime; it already aliases obsidian to a mock.
- src/settings/common/SettingsTab.ts - open when replacing the createRoot mount and unmount.
- src/settings/common/components/ActionsHeader.tsx - open when checking use-file-picker runs under Preact.
- `src/settings/open-or-create/components/__tests__/OpenOrCreateSettings.test.tsx` - open when checking the test library works against Preact.

### Project

- [2026-12-03-obsidian-review-fixes/2-requirements.md](../2026-12-03-obsidian-review-fixes/2-requirements.md) - open when updating the blocking row, or checking which warnings another spec owns.

### Architecture

- [docs/architecture/4-settings-ui.md](../../architecture/4-settings-ui.md) - open when checking how the settings tab mounts and holds state.
- [docs/architecture/7-design-decisions.md](../../architecture/7-design-decisions.md) - open when recording the runtime change against decision 2.

Open decisions and assumptions are in [3-decisions.md](3-decisions.md).
