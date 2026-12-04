---
created: 2026-12-04
updated: 2026-12-04
---

# Export Settings on Mobile: Acceptance Criteria

## Setup

- A test vault with the plugin built from this branch installed, on desktop and on an Android device
- At least two configured commands in the plugin settings

The share path runs on iOS, and there is no iOS device to run it on. The unit suite covers it against a stubbed navigator; the checks below cover what can be reached.

### Export stays hidden on Android

```gherkin
Given the plugin settings tab is open on Android
When  the tester looks at the buttons above the commands
Then  Import settings shows and Export settings does not
```

If Export settings shows, the webview reports it can share a JSON file. Tap it: a share sheet means Android gained sharing and the next two checks apply there; nothing happening means the detection is wrong.

### A shared file saves and imports back

```gherkin
Given Export settings opens the share sheet on a mobile device
When  the tester saves the file to device storage, deletes a command, and imports the saved file
Then  the deleted command is back
```

Run only on a device where Export settings shows.

### Cancelling the share sheet shows nothing

```gherkin
Given the share sheet is open from Export settings on a mobile device
When  the tester dismisses it
Then  no notice appears
```

Run only on a device where Export settings shows.

### Desktop export is unchanged

```gherkin
Given the plugin settings tab is open on desktop
When  the tester clicks Export settings
Then  a save dialog offers open-or-create-file-settings.json
```
