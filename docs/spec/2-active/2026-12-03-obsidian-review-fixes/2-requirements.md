---
created: 2026-12-03
updated: 2026-12-04
---

# Obsidian Review Fixes: Issues

The Obsidian plugin review scanned 0.5.1 (commit a07730e) and failed it on one blocking error. The scan reads the latest GitHub release, so fixes land only once a new release is published.

A rescan of 0.5.4 cleared both blocking findings and left the warnings marked Open below. The remaining work is designed in [5-design-remaining-warnings.md](5-design-remaining-warnings.md).

## Blocking

| Finding                                  | Location                    | Status | Resolution                                                           |
| ---------------------------------------- | --------------------------- | ------ | -------------------------------------------------------------------- |
| Code creates script elements at runtime  | main.js, from react-dom     | Fixed  | React replaced with Preact; see 2026-12-04-replace-react-with-preact |
| Disabling no-explicit-any is not allowed | parseSettings.ts:22, 26, 29 | Fixed  | Legacy commandConfigs key typed instead (84381e4)                    |

## Warnings

| Finding                                         | Location                            | Status    | Resolution                                                                                                   |
| ----------------------------------------------- | ----------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------ |
| APIs newer than minAppVersion                   | obsidianAdapter.ts                  | Fixed     | minAppVersion raised to 1.5.7 (3473b65)                                                                      |
| Avoid !important                                | styles.css                          | Fixed     | Removed; scoped selectors outrank Obsidian's (92ba083)                                                       |
| No artifact attestations                        | Release workflow                    | Fixed     | Release assets attested with build provenance (e6ca64e)                                                      |
| happy-dom advisory GHSA-834v-8h66-3h79          | package.json                        | Fixed     | Bumped to 21.0.4 (a16cfc7)                                                                                   |
| getSettingDefinitions not implemented           | SettingsTab.ts:9                    | Won't fix | Only adds settings search on 1.13; duplicates every setting                                                  |
| Release name lacks the version                  | GitHub release                      | Open      | Prefix the release name with the version                                                                     |
| require() style imports                         | eslint.config.js:1-4                | Fixed     | Renamed to eslint.config.mjs with import and export (2bee3ff)                                                |
| builtin-modules should be replaced              | package.json:35                     | Fixed     | Unused; removed (0776f06)                                                                                    |
| Promise rejection reasons are not Error objects | obsidianAdapter.ts:22, 52           | Fixed     | Reject with new Error; the Notice shows the error's message (649445f)                                        |
| document.createElement instead of createEl      | ActionsHeader.tsx:50                | Fixed     | Built with document.body.createEl (81158ad)                                                                  |
| Unnecessary console logging                     | CommandCard.tsx:108, 109            | Fixed     | Debug lines deleted (3325782)                                                                                |
| Promise passed where void is expected           | OpenOrCreateSettings.tsx:43, 50, 51 | Fixed     | Async handlers wrapped with void at the call site (3325782)                                                  |
| Dependency advisories (10 packages)             | bun.lock                            | Fixed     | bun update, typescript-eslint 8.74.0, codemirror pins follow obsidian 1.16.0, bun.lock regenerated (57ca6dc) |
| README placeholder text                         | README.md                           | Fixed     | TODO link renamed to Feature history                                                                         |
| Build fails in a clean environment              | OpenOrCreateSettings.test.tsx:163   | Open      | Not reproduced locally; try a fresh clone with npm ci and npm test                                           |

## Out of Scope

- getSettingDefinitions stays unimplemented. The declarative settings API needs Obsidian 1.13, and minAppVersion is 1.5.7.
  - Lost: the plugin's settings do not appear in Obsidian's settings search on 1.13 or later.
  - Lost: the review scanner keeps reporting it as a warning on every release. It does not block the release.
  - Gained: users on Obsidian 1.5.7 to 1.12 keep the plugin, with no version check in the code.
  - Gained: each setting is described once, in the Preact settings UI. Implementing the API alongside it would describe every field twice, and the copies could drift.
  - Gained: the Preact UI keeps its per-command cards, inline validation, and import and export, with no rewrite into the declarative format.
  - Revisit when raising minAppVersion to 1.13. The declarative UI could then replace the Preact one rather than duplicate it.
- The release-name and clean-build rows are not part of the source-code cleanup. They stay Open for separate work.
- Major upgrades the advisories do not need: TypeScript 7, vitest 5, jsdom 31, @testing-library/jest-dom 8.
