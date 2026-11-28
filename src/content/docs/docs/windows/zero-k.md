---
title: "Zero-K"
description: "Free multiplayer real-time strategy game."
---

![Zero-K](https://media.indiedb.com/images/downloads/1/30/29347/zerok1.jpg)

**Zero-K** is a free, open-source real-time strategy game with large-scale battles and multiplayer. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **Zero-K** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **Zero-K**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/ZeroK.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/ZeroK-logo.jpg` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Zero-K**. The uninstall script removes:
- `/userdata/roms/windows/ZeroK.wsquashfs`
- `/userdata/roms/windows/images/ZeroK-logo.jpg`
- its entry (path `./ZeroK.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/ZeroK.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
