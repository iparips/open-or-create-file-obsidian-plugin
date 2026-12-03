---
created: 2026-12-04
updated: 2026-12-04
---

# Replace React with Preact: Decisions

## Requirements

### Decisions

### D1: How does the bundle resolve react to Preact? [open]

The build uses bun build, which has no alias flag like esbuild's.

| Option                                                      | Cost                                                                    |
| ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| Package aliases: "react": "npm:@preact/compat" and likewise | Bundler and Vitest both resolve it with no config; lockfile reads oddly |
| tsconfig paths mapping react to preact/compat               | Bun honours it; Vitest needs a matching alias                           |
| Switch the bundle command to esbuild with alias flags       | esbuild is already a dev dependency; changes the build command          |

The design picks one. Any of them meets the requirements.

### D2: Which test library drives component tests? [open]

| Option                                                | Cost                                                    |
| ----------------------------------------------------- | ------------------------------------------------------- |
| Keep @testing-library/react, aliased to preact/compat | No test edits if act and createRoot resolve             |
| Switch to @testing-library/preact                     | Import changes in four test files; officially supported |

### D3: Preact or Obsidian's Setting API? [resolved 2026-12-04]

Preact. The user asked for the Preact spec after weighing both: it is a dependency swap rather than a rewrite of every component.

| Option                | Cost                                                    |
| --------------------- | ------------------------------------------------------- |
| Preact through compat | Build and test config; small behaviour differences      |
| Obsidian Setting API  | Rewrites every settings component; adds settings search |

### Assumptions

- The review scanner flags the literal createElement("script") call. If it also flags other DOM patterns Preact uses, such as innerHTML assignment, the swap does not clear the blocker and D3 reopens.
- preact/compat covers every React API the code uses: useState, useEffect, useRef, createRoot from react-dom/client, and React.FC types. A gap means a small code change at that call site, most likely SettingsTab mounting with Preact's render.
- use-file-picker runs under preact/compat. If it does not, ActionsHeader falls back to a hidden file input, as ImportExportSettings already does.
- The tests pass locally before the swap. The clean-environment failure at OpenOrCreateSettings.test.tsx:163 belongs to the review fixes spec; if it is still open, run the suite on a fresh clone first, or a regression from the swap cannot be told apart from it.
