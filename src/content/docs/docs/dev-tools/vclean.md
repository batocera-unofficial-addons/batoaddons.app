---
title: "VClean"
description: "Service that cleans the Batocera version string (removes extra flags)."
---

**VClean** (service name `versionclean`) replaces the output of `batocera-version` with a clean version string. With it running, `batocera-version` prints only the contents of `/usr/share/batocera/batocera.version`, and `batocera-version --extra` prints `none`.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Developer Tools** → **VClean** → **Install**.

Available on **x86_64 and ARM64 (aarch64)**. The installer downloads the service, then enables and starts it.

## 🎮 How to use
The service runs at every boot. Its actions:
- **start**: backs up `/usr/bin/batocera-version` to `/usr/bin/batocera-version.bak` and writes the clean version script in its place. If the backup already exists, it does nothing.
- **stop**: restores the original from the backup.
- **status**: shows whether the clean version is active.

```bash
batocera-services stop versionclean
batocera-services start versionclean
```

You can also toggle it under **Main Menu → System Settings → Services**.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/services/versionclean` | Service script |
| `/usr/bin/batocera-version.bak` | Backup of the original, while active |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **VClean**. This stops the service (restoring the original `batocera-version`), disables it and removes the service script.
