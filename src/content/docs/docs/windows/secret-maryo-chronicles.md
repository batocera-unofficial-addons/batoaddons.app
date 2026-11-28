---
title: "Secret Maryo Chronicles"
description: "Super Mario-inspired open-source platformer."
---

![Secret Maryo Chronicles](https://raw.githubusercontent.com/MrStahlfelge/SMC-libgdx/master/_market/Screenshot_2017-11-01-19-36-52.png)

**Secret Maryo Chronicles** is an open-source 2D platformer inspired by the classic Super Mario games. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **Secret Maryo Chronicles** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **Secret Maryo Chronicles**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/SMC.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/SMC-logo.png` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Secret Maryo Chronicles**. The uninstall script removes:
- `/userdata/roms/windows/SMC.wsquashfs`
- `/userdata/roms/windows/images/SMC-logo.png`
- its entry (path `./SMC.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/SMC.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
