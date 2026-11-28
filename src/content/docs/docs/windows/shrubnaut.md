---
title: "SHRUBNAUT"
description: "Space exploration and mining game."
---

![SHRUBNAUT](https://img.itch.zone/aW1hZ2UvNjczODEvMzE4ODcxLnBuZw==/original/xEN0vN.png)

**SHRUBNAUT** is a small freeware space exploration and mining game. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **SHRUBNAUT** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **SHRUBNAUT**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/SHRUBNAUT.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/SHRUBNAUT-logo.png` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **SHRUBNAUT**. The uninstall script removes:
- `/userdata/roms/windows/SHRUBNAUT.wsquashfs`
- `/userdata/roms/windows/images/SHRUBNAUT-logo.png`
- its entry (path `./SHRUBNAUT.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/SHRUBNAUT.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
