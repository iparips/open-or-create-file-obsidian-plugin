---
created: 2026-12-03
updated: 2026-12-03
---

# Release Notes: 0.5.2

Title: 0.5.2: Settings layout and plugin review fixes

```markdown
## What's Changed

### Breaking

- Requires Obsidian 1.5.7 or later. The plugin uses vault APIs introduced in that version; earlier versions were never supported in practice.

### Fixes

- Settings: labels and inputs no longer sit flush against the edges of each setting card.

### Plugin review compliance

- Removed every `!important` from the stylesheet. Error highlighting, the mobile layout and reduced-motion support look and behave as before.
- Raised `minAppVersion` to match the Obsidian APIs the plugin uses.

### Tooling

- Release assets (`main.js`, `manifest.json`, `styles.css`) now carry a GitHub build provenance attestation. Verify with `gh attestation verify main.js --repo iparips/open-or-create-file-obsidian-plugin`.
- Reorganised the docs: architecture under `docs/architecture`, code rules under `docs/rules`, and one folder per feature under `docs/spec`.

Full changelog: https://github.com/iparips/open-or-create-file-obsidian-plugin/compare/0.5.1...0.5.2
```
