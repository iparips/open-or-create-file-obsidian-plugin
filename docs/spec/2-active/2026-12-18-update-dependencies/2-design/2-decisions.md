---
created: 2026-12-18
updated: 2026-12-18
---

# Design Decisions: Update Dependencies

No open decisions.

## Assumptions

- Bun 1.4.5 is the latest stable release: npm's bun package lists 1.4.5, with only canaries after it. If a 1.4.6 ships before merge, it waits for a later update.
- CI's Node satisfies vitest 5 and jsdom 31. No workflow runs setup-node, so vitest runs on the runner image's Node, which is v24.24.0 on the runner building this spec. If CI fails on the engine, the fix is a setup-node step, a workflow edit this agent cannot make.
