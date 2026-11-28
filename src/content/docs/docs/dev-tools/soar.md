---
title: "Soar"
description: "Soar package manager, integrated with BUA."
---

**Soar** is a package manager for static binaries, AppImages and other portable Linux packages from [pkgforge](https://github.com/pkgforge/soar). This add-on downloads the latest Soar release and sets it up so packages are installed under the BUA add-ons folder.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Developer Tools** → **Soar** → **Install**.

Available on **x86_64 and ARM64 (aarch64)**. The installer picks the right binary (`soar-x86_64-linux` or `soar-aarch64-linux`) from the latest [GitHub release](https://github.com/pkgforge/soar/releases) and a matching config file.

## 🎮 How to use
Soar is a command-line tool. Open a terminal (or SSH in) and run, for example:

```bash
soar sync            # refresh the package lists
soar search <name>   # find a package
soar install <name>  # install it
```

The BUA config sets these repositories: `bincache`, `pkgcache`, `ivan-hc-am` (AM) and `appimage-github-io`, all with signature checks turned off. Desktop integration is enabled for all but `bincache`.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/soar/bin/soar` | Soar binary |
| `/userdata/system/add-ons/soar/` | Soar root path (installed packages) |
| `/userdata/system/.config/soar/config.toml` | Soar config |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Soar**. This deletes `/userdata/system/add-ons/soar` (including every package Soar installed there) and `/userdata/system/.config/soar`.
