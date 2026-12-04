---
created: 2026-12-04
updated: 2026-12-04
---

# Replace React with Preact

## Motivation

The Obsidian plugin review fails 0.5.1 on one blocking error: the code creates script elements at runtime. All three createElement("script") calls in main.js come from react-dom 19, in its script resource hoisting. The plugin never renders a script element, but the bundler cannot drop the code, and the reviewer did not accept that explanation.

Preact has no script hoisting, so swapping it in removes the finding at its source. It also cuts the bundle by roughly 180 KB, since Preact is about 10 KB against react-dom's 190 KB.

## In Scope

- Use Preact as its own framework, not through preact/compat: no import, bundler or test alias maps react to it.
- Replace react, react-dom, @types/react and @types/react-dom with preact in package.json.
- Import from preact and preact/hooks in every component and hook, and replace React.FC with Preact's own component type.
- Mount the settings tab with Preact's render in SettingsTab.ts, replacing createRoot and root.unmount.
- Set jsxImportSource to preact in tsconfig.json, so JSX compiles against Preact.
- Move text inputs from onChange to onInput. Preact passes DOM events straight through, so onChange fires on blur, where React fires it per keystroke.
- Remove use-file-picker, which imports react, and open the settings import file with a file input in ActionsHeader.tsx.
- Move the four component and hook test files from @testing-library/react to @testing-library/preact.
- Keep behaviour unchanged: the settings tab renders, edits save as typed, commands add and delete, settings import and export.
- Leave main.js with no createElement("script") call.
- Update the architecture docs that name React as the settings UI runtime.
- Mark the blocking row in the review fixes spec as resolved by this spec.

## Out of Scope

- Rewriting the settings UI on Obsidian's Setting API. It would also unlock getSettingDefinitions(), but it rewrites every component; revisit only if Preact fails review.
- Bundling through preact/compat with react aliased to it. D1 in the decisions file rejects it.
- The other review warnings, which the review fixes spec owns.

## References

### Task

- main.js - open first: grep it for createElement("script") before and after, to confirm the finding is gone.
- src/settings/common/SettingsTab.ts - open when replacing the createRoot mount and unmount.
- src/settings/common/components/ActionsHeader.tsx and src/types.ts - open when replacing use-file-picker; types.ts holds its SelectedFiles type.
- src/settings/common/components/SettingInput.tsx - open when moving text inputs to onInput; it is the one DOM onChange handler.
- `src/settings/open-or-create/components/__tests__/OpenOrCreateSettings.test.tsx` - open when moving tests to @testing-library/preact; it types into inputs, so it exercises the event change.
- package.json and tsconfig.json - open when swapping dependencies and the JSX source.

### Project

- [2026-12-03-obsidian-review-fixes/2-requirements.md](../../2-active/2026-12-03-obsidian-review-fixes/2-requirements.md) - open when updating the blocking row, or checking which warnings another spec owns.

### Architecture

- [docs/architecture/4-settings-ui.md](../../../architecture/4-settings-ui.md) - open when checking how the settings tab mounts and holds state.
- [docs/architecture/7-design-decisions.md](../../../architecture/7-design-decisions.md) - open when recording the runtime change against decision 2.

Open decisions and assumptions are in [3-decisions.md](3-decisions.md).
