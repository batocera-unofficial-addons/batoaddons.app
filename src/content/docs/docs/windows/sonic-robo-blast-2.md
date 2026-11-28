---
title: "Sonic Robo Blast 2"
description: "3D Sonic fan game built on a modified Doom engine."
---

![Sonic Robo Blast 2](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/main/windows/extra/srb2-logo.png)

**Sonic Robo Blast 2** (SRB2) is a long-running 3D Sonic fan game built on a modified Doom engine. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **Sonic Robo Blast 2** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **Sonic Robo Blast 2**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/SRB2.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/srb2-logo.png` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Sonic Robo Blast 2**. The uninstall script removes:
- `/userdata/roms/windows/SRB2.wsquashfs`
- `/userdata/roms/windows/images/srb2-logo.png`
- its entry (path `./SRB2.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/SRB2.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
