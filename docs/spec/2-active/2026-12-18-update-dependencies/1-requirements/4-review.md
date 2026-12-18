---
created: 2026-12-18
updated: 2026-12-18
---

# Requirements Review: Update Dependencies

## Requirements Review

2026-12-18: not ready, four findings; all fixed, so the stage is ready.

### Req-1: In Scope drops the issue's pull request asks and CI [fixed]

The issue's Done when asks for a version table, held-back updates, a bundle note, the override note, verify passing in CI, and no refactoring; In Scope carried only the outdated list.

Fixed: In Scope now says verify passes in CI and rules out refactoring, and a Pull Request Description section lists each ask.

### Req-2: Out of Scope credits CLAUDE.md with constraints it does not hold [fixed]

CLAUDE.md's Constraints cover codemirror, typescript, the override and main.js, not obsidian's minAppVersion, tyto-code-health or the suppressions rule.

Fixed: the lead-in now says which items come from CLAUDE.md and which from the issue.

### Req-3: A template check with no template in setup [fixed]

Check 2 expected the note created from its template, but Setup named none, and src/notes/obsidianAdapter.ts:45 gives an empty note without one.

Fixed: Setup names a template note and check 2 expects its text.

### Req-4: A how-rule under Out of Scope and missing Task references [fixed]

The no-suppressions rule sat under Out of Scope, bun.lock and the workflows were missing from Task, and two documents were bare paths.

Fixed: the rule moved to In Scope, bun.lock and .github/workflows/ joined Task, and the documents are links.
