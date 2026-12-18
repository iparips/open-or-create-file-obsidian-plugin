---
created: 2026-12-18
updated: 2026-12-18
---

# Acceptance Criteria

## Setup

- An Obsidian vault with the plugin built from this branch's main.js
- At least one command configured in the plugin's settings

### The settings tab still renders and saves

```gherkin
Given the plugin is enabled in the vault
When  the user opens the plugin's settings tab and edits a command's file pattern
Then  the edit persists after Obsidian is reloaded
```

### A configured command still opens or creates its file

```gherkin
Given a command whose pattern names a file that does not exist
When  the user runs the command from the command palette
Then  Obsidian creates the file from the command's template and opens it
```

A failure in either check after this change points at the bundle Bun produced, since no source changes in behaviour.
