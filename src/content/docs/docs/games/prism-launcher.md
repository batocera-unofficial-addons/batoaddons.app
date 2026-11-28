---
title: "Prism Launcher"
description: "Open-source Minecraft launcher with mod management and multi-instance support."
---

![Prism Launcher](https://cdn2.steamgriddb.com/grid/3e07c460e84a27fa5b2426b05ad4b479.png)

**Prism Launcher** is an open-source Minecraft launcher that manages multiple separate instances, mod loaders and mod packs. BUA installs the latest AppImage from [PrismLauncher/PrismLauncher](https://github.com/PrismLauncher/PrismLauncher/releases).

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Games** → **Prism Launcher** → **Install**.
3. The installer picks `PrismLauncher-Linux-x86_64.AppImage` or `PrismLauncher-Linux-aarch64.AppImage` for your system from the latest release.

Architecture: **x86_64 and ARM64 (aarch64)**.

Reinstalling replaces only the AppImage, launch wrapper and icon. Your instances, worlds, accounts and settings in `/userdata/system/add-ons/prismlauncher/data/` are kept.

## 🎮 How to use
- Launch **Prism Launcher** from the **Ports** section of EmulationStation, or from the **F1 Applications** menu / desktop entry.
- On first launch, sign in with your Microsoft account to play Minecraft.
- The launcher runs with `HOME=/userdata/system/add-ons/prismlauncher` and `--dir .../data`, so all instances, mods and settings live in the install folder.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/prismlauncher/prismlauncher.AppImage` | Prism Launcher AppImage |
| `/userdata/system/add-ons/prismlauncher/data/` | Instances, mods, worlds and settings |
| `/userdata/system/add-ons/prismlauncher/launch.sh` | Desktop launch wrapper |
| `/userdata/roms/ports/PrismLauncher.sh` | Ports launcher |
| `/userdata/system/configs/prismlauncher/prismlauncher.desktop` | Persistent desktop entry (copied to `/usr/share/applications/`) |
| `/userdata/system/configs/prismlauncher/restore_desktop_entry.sh` | Restores the desktop entry at boot (called from `/userdata/system/custom.sh`) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Prism Launcher**. The uninstall script removes the AppImage, launch wrapper and icon, `/userdata/system/configs/prismlauncher/`, the desktop entries, the Ports launcher, logo and `gamelist.xml` entry, its line in `custom.sh` and the log.

Your Minecraft data (instances, worlds, accounts, settings) is kept in `/userdata/system/add-ons/prismlauncher/data/`, and a reinstall picks it up again. Delete that folder yourself to free the space.

## 🛠️ Troubleshooting
- Launcher output is written to `/userdata/system/logs/prismlauncher.log`.
