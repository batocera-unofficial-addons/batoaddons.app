---
title: "Super Smash Bros CMC+"
description: "Fan-made Smash Bros crossover fighter."
---

![Super Smash Bros CMC+](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/main/windows/extra/cmc.jpg)

**Super Smash Bros CMC+** is a fan-made Smash Bros-style crossover fighting game. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **Super Smash Bros CMC+** → **Install**.
3. The game is downloaded from a Google Drive link (not BUA's GitHub releases) into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **Super Smash Bros CMC+**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

:::caution
The installer warns: **Needs DXVK set to OFF**. In EmulationStation, open the game's **Advanced game options** and set **DXVK** to off before launching.
:::

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/CMC+.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/cmc+-logo.jpg` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Super Smash Bros CMC+**. The uninstall script removes:
- `/userdata/roms/windows/CMC+.wsquashfs`
- `/userdata/roms/windows/images/cmc+-logo.jpg`
- its entry (path `./CMC+.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/CMC+.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
