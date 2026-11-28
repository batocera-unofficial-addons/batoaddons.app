---
title: "Super Crate Box"
description: "Fast-paced arcade platformer."
---

![Super Crate Box](https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/212800/capsule_616x353.jpg)

**Super Crate Box** is a free, fast-paced arcade platformer by Vlambeer: grab crates for random weapons while surviving waves of enemies. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **Super Crate Box** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **Super Crate Box**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/SuperCrateBox.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/scb-logo.jpg` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Super Crate Box**. The uninstall script removes:
- `/userdata/roms/windows/SuperCrateBox.wsquashfs`
- `/userdata/roms/windows/images/scb-logo.jpg`
- its entry (path `./SuperCrateBox.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/SuperCrateBox.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
