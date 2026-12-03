# Baseline Requirements

Features built before the spec folders were split per feature, with the original progress checklist.

- [4-acceptance-criteria.md](4-acceptance-criteria.md) - Smoke tests run by hand before a release
- [1-last-period-note-as-template](1-last-period-note-as-template/1-index.md) - Use the previous period's note as the template
- [2-settings-syncing](2-settings-syncing/1-index.md) - Reload settings when Obsidian Sync changes them
- [3-folder-archiving](3-folder-archiving/1-index.md) - Move old dated folders into archive folders (not built)
- [4-issue-7-partial-invalid-commands](4-issue-7-partial-invalid-commands/1-index.md) - Keep valid commands when a synced settings file holds invalid ones

## Progress

- [x] Proof of concept note creator with hardcoded file paths
- [x] Hook up configuration
- [x] Convert settings panel to React
- [x] Add config validations
  - [x] That settings > file name ends with MD
  - [x] That new command that was added has been configured
  - [x] That template file has .md extension
  - [x] Apply same validations to configuration imported from file
- [x] Make configuration responsive
- [x] Move processPattern method from main.ts
- [x] Add test for importing config from file
- [x] Add test for exporting config to file
- [x] Improve the date pattern parsing
- [x] Improve user docs
- [x] Review validateSettings.test.ts
- [x] Add Github actions based build
- [x] Remove v from version tags
- [x] Release
- [x] Add time shift that would support format like "Next Monday"
- [x] Use last period's note as a template
  - [x] Make the label and description wider in settings
- [x] Make settings sync
  - [x] Tidy up the new code
  - [x] Show a notification when settings have been updated
  - [x] Fix: invalid commands during external reload replace all commands with default (issue 7)
- [ ] Folder archiving
