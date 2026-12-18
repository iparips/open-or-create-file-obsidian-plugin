---
created: 2026-12-18
updated: 2026-12-18
---

# Acceptance Criteria: Update Dependencies

The suite, lint, fallow and the coverage gate run in `bun run verify`. These checks need a real Obsidian, since the bundle changes with Bun and preact.

## Setup

- main.js built from the branch with `bun run build`
- A vault with the plugin linked in, per docs/CONTRIBUTING.md
- A template note holding one line of text
- One command configured to open or create a dated note from that template

### The plugin loads

```gherkin
Given Obsidian started on the vault
When  the user opens Settings > Community plugins
Then  Open or Create File shows as enabled, with no error in the developer console
```

### A command creates a missing file

```gherkin
Given the configured command's target note does not exist
When  the user runs the command from the command palette
Then  the note is created holding the template's text, and opened
```

### The settings tab renders and saves

```gherkin
Given the plugin's settings tab is open
When  the user edits a command's name and reopens the tab
Then  the edited name shows
```

A failure here with a clean verify most likely points at the preact update or the Bun bundler, not the plugin's code.
