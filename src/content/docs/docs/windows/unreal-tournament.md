---
title: "Unreal Tournament"
description: "Classic competitive first-person shooter."
---

![Unreal Tournament](https://img.goodfon.com/original/1920x1080/0/73/unreal-tournament-logo-5157.jpg)

**Unreal Tournament** is Epic's classic competitive arena first-person shooter. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **Unreal Tournament** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **UnrealTournament**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

:::caution
The installer warns: **Keyboard and mouse only, no gamepad support.**
:::

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/UnrealTournament.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/ut-logo.jpg` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Unreal Tournament**. The uninstall script removes:
- `/userdata/roms/windows/UnrealTournament.wsquashfs`
- `/userdata/roms/windows/images/ut-logo.jpg`
- its entry (path `./UnrealTournament.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/UnrealTournament.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
