---
created: 2026-12-04
updated: 2026-12-04
---

# Export Settings on Mobile: Acceptance Criteria

## Setup

- A test vault with the plugin built from this branch installed, on desktop and on an Android device
- At least two configured commands in the plugin settings

Not run on iOS, for lack of a device.

### Export on Android produces a file

```gherkin
Given the plugin settings tab is open on Android
When  the tester taps Export settings
Then  the share sheet offers the settings file, or a notice names the vault path it was written to
```

Note which one appears: it says whether Android's webview can share files, and which of the checks below apply. If neither appears, the share threw and the fallback did not run.

### A shared file saves and imports back

```gherkin
Given the share sheet is open from Export settings on Android
When  the tester saves the file to device storage, deletes a command, and imports the saved file
Then  the deleted command is back
```

Skip if the previous check took the vault path.

### Cancelling the share sheet writes nothing

```gherkin
Given the share sheet is open from Export settings on Android
When  the tester dismisses it
Then  no notice appears and no settings file is added to the vault
```

Skip if the previous checks took the vault path.

### A vault export imports back

```gherkin
Given Export settings wrote a file into the vault on Android
When  the tester deletes a command and imports that file
Then  the deleted command is back
```

Skip if export opened the share sheet.

### Desktop export is unchanged

```gherkin
Given the plugin settings tab is open on desktop
When  the tester clicks Export settings
Then  a save dialog offers open-or-create-file-settings.json
```
