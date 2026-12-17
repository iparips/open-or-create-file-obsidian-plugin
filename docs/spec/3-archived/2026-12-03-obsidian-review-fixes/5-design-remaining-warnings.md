---
created: 2026-12-04
updated: 2026-12-04
---

# Obsidian Review Fixes: Remaining Warnings

## Goal

Clear every Open source-code and dependency warning from the 0.5.4 rescan, so the next release scans clean apart from the Won't fix row. No user-visible behaviour changes except the wording of two error notices.

## Behaviour Change

| Concern                         | Today                                         | New                                        |
| ------------------------------- | --------------------------------------------- | ------------------------------------------ |
| ESLint config module format     | CommonJS require in eslint.config.js          | ESM import and export in eslint.config.mjs |
| openFile rejection reason       | string                                        | Error with the same message                |
| Template-not-found rejection    | string                                        | Error with the same message                |
| Notice on a failed open         | the string                                    | err.message, so the text is unchanged      |
| Import dialog input element     | document.createElement plus appendChild       | document.body.createEl, which appends it   |
| Toggling previous-note template | two console.log lines per toggle              | silent                                     |
| Async handlers in settings      | promise handed to onClick, onUpdate, onDelete | void-wrapped arrow at the call site        |
| npm audit                       | 39 advisories across 10 packages              | none                                       |

No sequence diagram: no runtime flow changes shape.

## Changes

### ESLint config

- Rename eslint.config.js to eslint.config.mjs. package.json has no "type": "module", so the extension is what makes ESM legal; flat config finds .mjs on its own.
- Replace the four require calls with default imports, and module.exports with export default.
- The '**/\*.js', '**/*.mjs' block already gives .mjs Node globals; keep it.

### builtin-modules

- Delete the devDependency. Nothing imports it: the build is bun build with --external obsidian.

### Error rejections (Notes)

- ObsidianAdapter (Notes).openFile rejects with a new Error carrying today's message.
- ObsidianAdapter (Notes).loadTemplateContent rejects with new Error('Template file not found').
- commandCallback.ts:73 changes to .catch((err: unknown) => new Notice(err instanceof Error ? err.message : String(err))). Notice takes a string, and an Error passed directly would render as "Error: ..." at best.

### File input (Settings)

- openJsonFileDialog in ActionsHeader.tsx builds the input with document.body.createEl('input', { type: 'file', attr: { accept: '.json', hidden: true } }) and drops the appendChild call.
- happy-dom has no createEl, and ActionsHeader.test.tsx exercises the import path. createEl is a prototype augmentation Obsidian installs at runtime, not a module export, so the obsidian module mock cannot supply it. Add src/testUtils/obsidianDomGlobals.ts (new), which polyfills HTMLElement.prototype.createEl for the fields this code uses (type, attr) and appends the element, and register it under test.setupFiles in vite.config.mts.

### Console logging and void handlers (Settings)

- Delete CommandCard.tsx:108-109; the onChange becomes a one-line call to onUpdate.
- In OpenOrCreateSettings.tsx pass onClick={() => void addCommand()}, onUpdate={(i, k, v) => void updateCommand(i, k, v)} and onDelete={(i) => void deleteCommand(i)}. The CommandCard (Settings) prop types stay void-returning.

### Dependencies

Trialled in a scratch copy on 2026-12-04:

1. bun update: obsidian 1.16.0 brings moment 2.31.0 and peers on @codemirror/state 6.7.6 and @codemirror/view 6.43.13. vitest 4.1.12, jsdom 30.1.3 and eslint 10.16 clear @vitest/mocker, undici and flatted.
2. Pin @typescript-eslint/eslint-plugin and @typescript-eslint/parser to 8.74.0, which clears minimatch and brace-expansion. It still supports TypeScript 6.
3. Delete bun.lock and run bun install. bun update leaves stale transitive versions of cross-spawn, ws, vite and source-map-js; a fresh resolve takes in-range fixed versions.
4. bun audit then reports no vulnerabilities.

Check after: @codemirror/state and @codemirror/view sit at 6.7.6 and 6.43.13, the exact peers obsidian 1.16.0 lists, and typescript stays 6.x, per CLAUDE.md.

## Unit Tests

| Test file                  | Change                                                            |
| -------------------------- | ----------------------------------------------------------------- |
| obsidianAdapter.test.ts:34 | rejects.toThrow with today's message                              |
| obsidianAdapter.test.ts:68 | rejects.toThrow('Template file not found')                        |
| noteCreator.test.ts:51, 60 | mockRejectedValue(new Error(...)), assert with rejects.toThrow    |
| ActionsHeader.test.tsx     | existing import tests pass against the createEl path; no new case |

The void wrapping and console removal are covered by the existing OpenOrCreateSettings and CommandCard tests.

## Build Order

One commit per heading under Changes, in this order: ESLint config, builtin-modules, error rejections, file input, console and void handlers, dependencies. Run bun run build after each; the dependency commit last among code changes so a lint rule change in typescript-eslint 8.74 surfaces on clean code.

## Decisions

- No unit test for the commandCallback.ts:73 change. The file has no tests and the obsidian mock exports no Notice; building both for a one-line catch is out of proportion. The acceptance check covers it.

- Extend this spec rather than open a new one: the rescan's findings are the Open rows already listed here.
- getSettingDefinitions stays Won't fix, as decided on 2026-12-03.
- Rename to .mjs rather than add "type": "module" to package.json. The latter would mark main.js, a CommonJS bundle Obsidian loads with require, as ESM to any tool that reads package.json.

## Out of Scope

- Adding eslint-plugin-obsidianmd to the repo's lint. Worth doing to catch these before a scan, but it is new tooling, not a fix.
- The Release-name and clean-build rows in 2-requirements.md.
- Removing the stale untracked src/main.js and src/main.js.map.

## References

- [2-requirements.md](2-requirements.md)
- eslint.config.js:1-6
- package.json:30-46
- src/notes/obsidianAdapter.ts:21-23, 49-52
- src/command/open-or-create/commandCallback.ts:73
- src/settings/common/components/ActionsHeader.tsx:49-61
- src/settings/open-or-create/components/CommandCard.tsx:107-110
- src/settings/open-or-create/components/OpenOrCreateSettings.tsx:43, 50, 51
- src/notes/\_\_tests\_\_/obsidianAdapter.test.ts:31-35, 68-69
- src/notes/\_\_tests\_\_/noteCreator.test.ts:51-64
- src/testUtils/\_\_mocks\_\_/obsidian.ts
