---
created: 2026-12-04
updated: 2026-12-04
---

# Export Settings on Mobile

## Motivation

Export settings does nothing on Obsidian mobile. It hands a blob to file-saver's saveAs, which clicks a temporary download link. Desktop Obsidian runs on Electron, which handles the download and opens a save dialog. The mobile webview ignores downloads, so the tap produces no file and no error.

A mobile plugin cannot open a save dialog either. Android and iOS webviews lack showSaveFilePicker, Android's document picker needs native code a plugin cannot ship, and Obsidian's API writes only inside the vault. The system share sheet is the nearest thing to choosing a location: from it a user can save to Files, Drive or another app.

## Steps to Replicate

1. Open Obsidian on an Android device with the plugin installed.
2. Open the plugin's settings tab and tap Export settings.
3. Nothing happens: no dialog, no file, no notice.

Reproduced on origin/main at 45b8438, before the Preact swap, on 2026-12-04.

## In Scope

- On mobile, show Export settings only where the webview can share a JSON file, and hand the file to the system share sheet when tapped. ActionsHeader.tsx hides the button on every mobile device today.
- Keep the button hidden on mobile where the webview cannot share the file. Those users export on desktop.
- Cancelling the share sheet ends the export with no notice.
- A share that fails for any other reason shows a notice saying the export failed.
- Keep the file's content and name as desktop export writes them, so a mobile export imports anywhere a desktop one does.

## Out of Scope

- Changing desktop export. Its save dialog works.
- Writing the file into the vault, or anywhere else, where sharing is unavailable. D1 in the decisions file rejects a fallback.
- Changing import, which already works on Android through the file input from the Preact swap.

## References

### Task

- src/settings/common/components/ActionsHeader.tsx - open first: exportSettings is the code that fails on mobile, and the Platform.isMobile check hides its button.
- `src/settings/common/components/__tests__/ActionsHeader.test.tsx` - open when planning tests: it mocks Platform, Notice and file-saver, and stubs a DOM method to intercept the import input.
- [obsidian-orca PR #319](https://github.com/zachhannum/obsidian-orca/pull/319) - open when designing the share call: another plugin's iOS share, with its probe results, cancel handling and tap timing.

### Architecture

- [docs/architecture/4-settings-ui.md](../../../architecture/4-settings-ui.md) - open when checking how the settings tab mounts and what each component receives.

Open decisions and assumptions are in [3-decisions.md](3-decisions.md).
