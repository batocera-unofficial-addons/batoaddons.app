---
title: "AM2R"
description: "Another Metroid 2 Remake, a fan remake of Metroid II."
---

![AM2R](https://cdn2.steamgriddb.com/thumb/e4343ac10dbaada982a3108b5ae6315f.png)

**AM2R** (*Another Metroid 2 Remake*) is a fan remake of *Metroid II: Return of Samus*, rebuilt with modern visuals and controls. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **AM2R** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **Another Metroid 2 Remake**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/AM2R.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/AM2R-logo.png` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **AM2R**. The uninstall script removes:
- `/userdata/roms/windows/AM2R.wsquashfs`
- `/userdata/roms/windows/images/AM2R-logo.png`
- its entry (path `./AM2R.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/AM2R.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
