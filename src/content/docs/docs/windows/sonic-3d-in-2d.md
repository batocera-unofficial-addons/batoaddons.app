---
title: "Sonic 3D in 2D"
description: "2D demake of Sonic 3D Blast."
---

![Sonic 3D in 2D](https://img.itch.zone/aW1nLzM0OTQzNzYucG5n/508x254%23mb/WkuAoQ.png)

**Sonic 3D in 2D** is a fan-made demake that turns *Sonic 3D Blast* into a classic side-scrolling 2D Sonic game. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **Sonic 3D in 2D** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **Sonic 3D in 2D**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/S3D2d.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/S3D2d-logo.png` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Sonic 3D in 2D**. The uninstall script removes:
- `/userdata/roms/windows/S3D2d.wsquashfs`
- `/userdata/roms/windows/images/S3D2d-logo.png`
- its entry (path `./S3D2d.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/S3D2d.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
