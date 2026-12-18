---
created: 2026-12-18
updated: 2026-12-18
---

# Decisions: Update Dependencies

No open decisions: the issue settles what moves and what stays.

## Assumptions

- obsidian 1.16.0 is both the installed and the latest release on npm, so its types do not move and minAppVersion raises no question. If a newer release appears before merge, it waits for a later update.
- The newest @microsoft/eslint-plugin-sdl, 1.1.0, still pins eslint-plugin-n 17.10.3, so the override stays. If sdl releases past it, the override can go in a follow-up.
- typescript-eslint 8.76.0 declares typescript ">=4.8.4 <6.1.0" as its peer, so TypeScript 7.1.2 is held. If that peer is wrong, TS 7 still waits for the constraint in CLAUDE.md to lift.
- iparips/tyto-code-health-js has no tag past 0.2.1, so tyto-code-health stays. If one appears, it waits for a later update.
