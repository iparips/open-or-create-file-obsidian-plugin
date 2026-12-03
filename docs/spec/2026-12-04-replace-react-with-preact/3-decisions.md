---
created: 2026-12-04
updated: 2026-12-04
---

# Replace React with Preact: Decisions

## Requirements

### Decisions

### D1: Preact directly, or through preact/compat? [resolved 2026-12-04]

Directly. The user: treating Preact as its own framework is clearer and less magical than aliasing react to it in the bundle, Vitest and a third-party package.

| Option                       | Cost                                                                                   |
| ---------------------------- | -------------------------------------------------------------------------------------- |
| Import preact directly       | Every component's imports and types change; use-file-picker goes; tests switch library |
| Alias react to preact/compat | No component edits; a resolution trick in three places; compat hides event differences |

### D2: Which test library drives component tests? [resolved 2026-12-04]

@testing-library/preact, which follows from D1: @testing-library/react imports react-dom, which no longer ships.

### D3: Preact or Obsidian's Setting API? [resolved 2026-12-04]

Preact. The user asked for the Preact spec after weighing both: it swaps the runtime rather than rewriting every component on a different model.

| Option               | Cost                                                    |
| -------------------- | ------------------------------------------------------- |
| Preact               | Imports, types and events change; same component model  |
| Obsidian Setting API | Rewrites every settings component; adds settings search |

### Assumptions

- The review scanner flags the literal createElement("script") call. If it also flags other DOM patterns Preact uses, such as innerHTML assignment, the swap does not clear the blocker and D3 reopens.
- The code uses no React API Preact lacks. The 2026-12-04 read found useState, useEffect, useRef, React.FC and one React.createElement; Preact has all of them under preact and preact/hooks. A gap found during design is a call-site change, not a reason to fall back to compat.
- The tests pass locally before the swap. The clean-environment failure at OpenOrCreateSettings.test.tsx:163 belongs to the review fixes spec; if it is still open, run the suite on a fresh clone first, or a regression from the swap cannot be told apart from it.
