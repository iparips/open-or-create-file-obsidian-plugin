---
created: 2026-12-03
updated: 2026-12-04
---

# Obsidian Review Fixes: Acceptance Criteria

## Setup

- A vault on Obsidian 1.5.7 or later, desktop and phone, linked by Obsidian Sync
- The plugin installed in copy mode with `./install`
- At least one command configured, including one with a template file

### Existing settings load after the upgrade

```gherkin
Given a data.json holding both commandConfigs and openOrCreateCommandConfigs
When  the user restarts Obsidian
Then  every command appears in the command palette
And   the settings tab shows each command's fields unchanged
```

If commands are missing, suspect the legacy-key migration in parseSettings.ts.

### Invalid fields still show the error styling

```gherkin
Given the settings tab is open
When  the user clears a required field such as the file name
Then  the field shows a thick accent-coloured border and tinted background
And   focusing it shows the accent focus ring
```

Run with the default theme and the theme you normally use. A theme with its own `!important` rules can now win over the plugin's.

### Inputs fill the width on a phone

```gherkin
Given the settings tab is open on a phone
When  the user scrolls through a command card
Then  every text input spans the full card width
```

### Reduced motion removes input transitions

```gherkin
Given the operating system's reduce-motion setting is on
When  the user hovers over or focuses a settings input
Then  the border changes instantly, with no fade
```

### Release assets carry a provenance attestation

```gherkin
Given a GitHub release created after commit e6ca64e
When  the user runs gh attestation verify main.js --repo iparips/open-or-create-file-obsidian-plugin
Then  the verification passes
```

If the workflow failed instead, check the release run's permissions for id-token and attestations.

### The review rescan clears the fixed findings

```gherkin
Given the new release is published
When  the Obsidian review rescans the plugin
Then  no finding marked Fixed in 2-requirements.md reappears
And   only the script-element finding remains blocking
```

### A missing template still shows a readable notice

```gherkin
Given a command whose template file path names a file that does not exist
When  the user runs the command from the command palette
Then  a notice reads "Template file not found"
And   it does not read "[object Object]" or start with "Error:"
```

### Import settings still opens the file picker

```gherkin
Given the settings tab is open on desktop
When  the user clicks Import settings and picks a valid settings JSON file
Then  the commands from the file appear in the settings tab
```
