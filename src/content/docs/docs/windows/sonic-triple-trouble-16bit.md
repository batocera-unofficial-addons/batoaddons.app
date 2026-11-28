---
title: "Sonic Triple Trouble 16bit"
description: "16-bit fan remake of Sonic Triple Trouble."
---

![Sonic Triple Trouble 16bit](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/main/windows/extra/sonic.jpg)

**Sonic Triple Trouble 16-bit** is a fan remake of the Game Gear game *Sonic Triple Trouble*, redone in a Mega Drive-style 16-bit look. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **Sonic Triple Trouble 16bit** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **Sonic Triple Trouble**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/sonic-triple-trouble.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/stt-logo.jpg` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Sonic Triple Trouble 16bit**. The uninstall script removes:
- `/userdata/roms/windows/sonic-triple-trouble.wsquashfs`
- `/userdata/roms/windows/images/stt-logo.jpg`
- its entry (path `./sonic-triple-trouble.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/sonic-triple-trouble.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
