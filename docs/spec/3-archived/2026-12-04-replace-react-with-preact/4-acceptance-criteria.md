---
created: 2026-12-04
updated: 2026-12-04
---

# Replace React with Preact: Acceptance Criteria

## Setup

- A test vault with the plugin built from this branch installed
- At least two configured commands in the plugin settings
- A settings JSON file exported from the current release, for the import check

### The bundle creates no script elements

```gherkin
Given main.js built from this branch
When  the tester searches it for createElement("script")
Then  there are no matches
```

### The settings tab renders and edits save

```gherkin
Given the plugin settings tab is open
When  the tester changes a command name and reopens the tab
Then  the new name shows, and the command palette lists it
```

### Typing updates validation per keystroke

```gherkin
Given the plugin settings tab is open
When  the tester clears a command name one character at a time
Then  the validation message appears as the last character goes, before the field loses focus
```

If it appears only after leaving the field, that input still listens on onChange, which Preact fires on blur.

### Commands add and delete

```gherkin
Given the plugin settings tab is open
When  the tester adds a command, then deletes another
Then  the list shows the new command and not the deleted one
```

### Settings import and export

```gherkin
Given the plugin settings tab is open
When  the tester imports the exported settings file
Then  the commands from the file replace the current ones
And   exporting again downloads a file holding the same commands
```

The import button opens the file input that replaced use-file-picker, so a dialog that never opens points there.

### Settings import works on Android

```gherkin
Given Obsidian on an Android device, with the plugin from this branch installed
And   the exported settings file saved on the device
When  the tester taps Import settings and picks the file
Then  the commands from the file replace the current ones
```

Run it on the current release first, as a baseline. If the file shows greyed out in both, the Android file provider is labelling it with a type other than JSON, which the swap did not cause. Not run on iOS, for lack of a device.

### Reopening the tab leaves one copy of the UI

```gherkin
Given the plugin settings tab has been opened and closed three times
When  the tester opens it again
Then  the settings UI appears once, with no duplicated cards
```
