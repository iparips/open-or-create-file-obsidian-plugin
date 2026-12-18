---
created: 2026-12-18
updated: 2026-12-18
---

# Design Review: Update Dependencies

## Design Review

2026-12-18: not ready on text-generation only, three findings; all fixed, so the stage is ready. The reviewer confirmed each build step green in scratch copies, and coverage unchanged under vitest 5.

### Des-1: Bullets past two sentences [fixed]

The vitest 5 bullet in 1-design.md held five sentences, and the CI Node assumption in 2-decisions.md three.

Fixed: the vitest bullet split into three, and the assumption is two sentences.

### Des-2: Four held-back items in one sentence [fixed]

1-design.md listed the four held-back updates in one 35-word sentence.

Fixed: they are a bullet list.

### Des-3: Backticks in a table [fixed]

The Gate row of the Behaviour Change table carried `bun run verify` in both cells.

Fixed: the cells read "verify passes".
