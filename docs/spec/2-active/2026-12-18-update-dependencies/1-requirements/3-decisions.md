---
created: 2026-12-18
updated: 2026-12-18
---

# Requirements Decisions

No open decisions.

## Assumptions

- obsidian is already on its latest release, 1.16.0, so it is not bumped and the @codemirror pins stay at its peer versions, 6.7.6 and 6.43.13. Its types already run past manifest.json's minAppVersion of 1.5.7; this update leaves that as it found it and the pull request flags it. If the lead wants the types held to 1.5.7, that is a separate change with its own decision.
- typescript-eslint 8.76.0, the latest, still declares typescript below 6.1.0 as its peer, so typescript stays on 6.x. If a newer typescript-eslint lands mid-build, the hold is rechecked.
- @microsoft/eslint-plugin-sdl 1.1.0, the latest, still pins eslint-plugin-n 17.10.3, so the override stays. If sdl moves on, the override is dropped in its own commit.
- tyto-code-health's newest tag is 0.2.1, the one already pinned, so it stays.
