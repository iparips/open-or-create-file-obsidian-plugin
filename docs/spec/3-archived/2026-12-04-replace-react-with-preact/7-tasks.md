---
created: 2026-12-04
updated: 2026-12-04
---

# Replace React with Preact: Tasks

No design doc: the change is mechanical apart from the file input, which these tasks specify. The suite will not compile between tasks 1 and 6; run it from task 6 on.

## Build Order

1. Swap dependencies in package.json: remove react, react-dom, @types/react, @types/react-dom, use-file-picker and @testing-library/react; add preact and @testing-library/preact. Set jsxImportSource to preact in tsconfig.json.
2. Move the eight components and hooks that import react to preact and preact/hooks; SettingsTab.ts, the ninth importer, is task 3. Replace React.FC with FunctionComponent (preact), and drop default React imports the JSX transform no longer needs.
3. Mount the settings tab with render (preact) in SettingsTab.ts: render the component into containerEl in display(), and render null into it in hide() in place of root.unmount.
4. Change the text input in SettingInput.tsx from onChange to onInput, reading the value from e.currentTarget. Its onBlur reads e.currentTarget too, since Preact types e.target as a plain EventTarget.
5. Replace useFilePicker in ActionsHeader.tsx with a file input the import button clicks:
   - Create a hidden input with type file and accept .json, append it to document.body, and click it, as use-file-picker does in node_modules/use-file-picker/dist/index.mjs:4-21.
   - On change, read the first file with File.text(), pass the parsed JSON through parseSettings, and update settings as today. Remove the input on change and on cancel.
   - Drop the loading flag that disabled the button; File.text() resolves before a second click can matter.
   - Delete SelectedFiles from src/types.ts; nothing else uses it.
6. Move the four test files to @testing-library/preact:
   - In ActionsHeader.test.tsx, replace the use-file-picker mock with a test that intercepts the created input and fires change with a File.
   - In OpenOrCreateSettings.test.tsx, move the CommandCard stub's input from onChange to onInput, as in task 4.
   - In useSettings.test.ts, wait for offref after unmount. Preact 11 runs effect cleanups after render(null) returns, not during it.
7. Add tests:
   - ActionsHeader: importing a valid file updates settings; an invalid file leaves them unchanged.
   - The invalid-file test needs ActionsHeader to compare the parsed settings with DEFAULT by value. DEFAULT is a getter building a new instance, so the old reference check never matched, and an invalid import replaced settings with the defaults.
   - SettingInput or OpenOrCreateSettings: each typed character reaches onChange before the input blurs.
8. Run bun run build, then grep main.js for createElement("script") and for react-dom. Both must find nothing.
9. Update docs/architecture: 4-settings-ui.md, 7-design-decisions.md (decision 2), 8-testing.md and 9-dependencies.md.
10. In docs/spec/3-archived/2026-12-03-obsidian-review-fixes/2-requirements.md, set the script-element row to Fixed, citing this spec, and remove its Out of Scope line about Preact.
