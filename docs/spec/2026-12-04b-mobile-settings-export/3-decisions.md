---
created: 2026-12-04
updated: 2026-12-04
---

# Export Settings on Mobile: Decisions

## Requirements

### Decisions

### D2: Where does the vault fallback write, and what if the file exists? [open]

The file needs a stable path the notice can name, and a second export meets the first one's file.

| Option                             | Cost                                                    |
| ---------------------------------- | ------------------------------------------------------- |
| Vault root, fixed name, overwrite  | Simplest; a second export silently replaces the first   |
| Vault root, name with a timestamp  | Never overwrites; exports pile up for the user to clean |
| Plugin folder under the config dir | Out of sight; hidden from most system file managers     |

The design closes it. The build proceeds either way, since only the path changes.

### D1: Share sheet or vault write on mobile? [resolved 2026-12-04]

Share sheet, falling back to a vault write where the webview cannot share files. The user chose the share route: it is the closest a mobile plugin gets to choosing where the file goes.

| Option                        | Cost                                                 |
| ----------------------------- | ---------------------------------------------------- |
| Vault write only              | Always works; the user moves the file out by hand    |
| Share sheet, vault fallback   | Closer to a save dialog; two paths to build and test |
| Vault write on every platform | Simplest; desktop loses its save dialog              |

### Assumptions

- Obsidian's iOS webview exposes navigator.share and navigator.canShare with file support, as Safari has since iOS 15. Unverified, for lack of an iOS device. If it does not, iOS takes the vault fallback, which is a working export rather than rework.
- Obsidian's Android webview may not expose navigator.share at all: Android WebView leaves it to the host app. If it does not, Android always takes the vault fallback, and the share path runs only on iOS.
- navigator.share needs the transient activation of the click. Building the file is synchronous today. If the design awaits anything before calling share, the call throws NotAllowedError and every export falls back to the vault.
- canShare accepts a file typed application/json. If a webview refuses that type, the vault fallback runs; trying text/plain first would be a small change in the design, not rework.
- Obsidian's file explorer hides .json files unless "Detect all file extensions" is on. The notice therefore names the path, so the user can find the file through the system file manager or the import file input.
