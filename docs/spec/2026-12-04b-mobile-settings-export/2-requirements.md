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

- Show the Export settings button on mobile again. ActionsHeader.tsx hides it on Platform.isMobile until export works there.
- On mobile, share the exported settings file through the system share sheet, where the webview can share files.
- Where it cannot, write the file into the vault and show a notice naming its path.
- Cancelling the share sheet ends the export: no vault file and no notice.
- A share that fails for any reason other than cancelling falls back to the vault write.
- Keep the file's content and name as desktop export writes them, so a mobile export imports anywhere a desktop one does.

## Out of Scope

- Changing desktop export. Its save dialog works, so writing to the vault on every platform would only take it away.
- Changing import, which already works on Android through the file input from the Preact swap.

## References

### Task

- src/settings/common/components/ActionsHeader.tsx - open first: exportSettings is the code that fails on mobile.
- src/settings/common/SettingsTab.ts - open when the export needs the vault: it holds app, and nothing below it receives app today.
- src/settings/common/components/SettingsLayout.tsx - open when threading a new prop from SettingsTab down to ActionsHeader.
- `src/test-support/__mocks__/obsidian.ts` - open when testing the platform branch: it exports no Platform and no Notice today.
- `src/settings/common/components/__tests__/ActionsHeader.test.tsx` - open when planning tests: it mocks file-saver and intercepts the import file input.

### Project

- [2026-12-04-replace-react-with-preact/7-tasks.md](../2026-12-04-replace-react-with-preact/7-tasks.md) - open when matching the import file input's approach, task 5.

### Architecture

- [docs/architecture/4-settings-ui.md](../../architecture/4-settings-ui.md) - open when checking how the settings tab mounts and what each component receives.

Open decisions and assumptions are in [3-decisions.md](3-decisions.md).
