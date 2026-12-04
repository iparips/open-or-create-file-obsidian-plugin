---
created: 2026-12-04
updated: 2026-12-04
---

# Export Settings on Mobile: Decisions

## Requirements

### Decisions

### D1: How does mobile export deliver the file? [resolved 2026-12-04]

Share sheet only, with no fallback. The user: if a device cannot share, the button stays hidden and users export on desktop. Research found Android cannot share from a plugin, so in practice mobile export ships for iOS.

| Option                      | Cost                                                  |
| --------------------------- | ----------------------------------------------------- |
| Share sheet only            | One path; Android keeps no mobile export              |
| Share sheet, vault fallback | Export everywhere; a second path to build and test    |
| Vault write only            | Works everywhere; the user moves the file out by hand |

### Assumptions

- Obsidian's iOS webview has navigator.share and navigator.canShare, and both take a File, per a probe on an iPhone in [obsidian-orca #272](https://github.com/zachhannum/obsidian-orca/issues/272). Obsidian offers no share call of its own. If a later iOS release drops it, the button hides itself again, which is the intended degradation.
- Obsidian's Android webview has no navigator.share, per [notebook-navigator #1537](https://github.com/johansan/notebook-navigator/issues/1537) on Obsidian 1.14.4 and the [Single HTML Export README](https://github.com/trevorwe252-arch/Obsidian-Single-HTML-Export). If a later Obsidian adds it, Android gains export with no change here.
- canShare accepts a file typed application/json. The orca probe tested PDF and text files, not JSON. If a webview refuses JSON, the button stays hidden; offering the file as text/plain is a small change, not rework.
- navigator.share needs the transient activation of the tap. Building the file is synchronous today. If the design awaits anything before calling share, the call throws NotAllowedError and every export fails.
- A cancelled share rejects with AbortError, per the orca probe. If a webview rejects a cancel with another error, cancelling shows the failure notice, which is wrong but harmless.
