---
title: "Streets of Rage Remake"
description: "Enhanced fan remake of the Streets of Rage beat 'em ups."
---

![Streets of Rage Remake](https://cdn2.steamgriddb.com/thumb/091aff76cd0d6c92fa7d47613ae88827.jpg)

**Streets of Rage Remake** (SoRR) is a fan remake that combines the three Mega Drive *Streets of Rage* games into one enhanced beat 'em up. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **Streets of Rage Remake** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **Streets of Rage Remake**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/sorr.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/sorr-logo.jpg` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Streets of Rage Remake**. The uninstall script removes:
- `/userdata/roms/windows/sorr.wsquashfs`
- `/userdata/roms/windows/images/sorr-logo.jpg`
- its entry (path `./sorr.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/sorr.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
