---
title: "AzaharPlus"
description: "AzaharPlus 3DS emulator, selectable alongside Azahar in EmulationStation."
---

**AzaharPlus** is a fork of the Azahar Nintendo 3DS emulator ([AzaharPlus/AzaharPlus](https://github.com/AzaharPlus/AzaharPlus)). This add-on doesn't create a new system: it adds AzaharPlus as a second emulator for Batocera's existing **Nintendo 3DS** system, next to the Azahar that Batocera ships. You pick it per system or per game.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **AzaharPlus** → **Install**.
3. The installer downloads the latest AzaharPlus AppImage from GitHub and restarts EmulationStation.

**Architecture:** x86_64 only.

The installer reads your Batocera version and sets up the matching launcher:
- **Batocera 44 and later:** a `batocera-launch` emulator entry point that builds on Batocera's own Azahar emulator (same settings, controllers and ES options) and only swaps the program.
- **Batocera 43 and earlier:** a configgen generator, plus BUA's Python hook (`usercustomize.py`) that lets `emulatorlauncher` find it.

If the expected launcher isn't present, the install stops without changing anything.

## 🎮 How to use
Your 3DS games stay where they are (the `3ds` system). To use AzaharPlus instead of Azahar:
- **For all 3DS games:** **Main Menu** → **Game Settings** → **Per System Advanced Configuration** → **Nintendo 3DS** → **Emulator** → **AzaharPlus**.
- **For one game:** open the game's options menu → **Advanced Game Options** → **Emulator** → **AzaharPlus**.

Azahar stays the default; games you don't change keep using it.

The usual 3DS options (screen layout, rendering resolution, graphics API, shaders, New 3DS mode and so on) are available for AzaharPlus in the same menus. The installer also gives AzaharPlus a copy of Batocera's Azahar controller-to-mouse mapping (right stick moves the touch-screen pointer, R3 clicks).

AzaharPlus also has an entry in the F1 **Applications** menu to open its own window.

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/add-ons/azaharplus/azahar.AppImage` | The emulator |
| `/userdata/system/add-ons/azaharplus/generator/` | configgen generator (Batocera 43 and earlier) |
| `/userdata/system/.local/lib/python3*/site-packages/batocera_launch_azaharplus/` | batocera-launch emulator (Batocera 44+) |
| `/userdata/system/configs/emulationstation/es_systems_3ds.cfg` | Adds AzaharPlus to the 3DS emulator list |
| `/userdata/system/configs/emulationstation/es_features_azaharplus.cfg` | ES options for AzaharPlus |
| `/userdata/system/configs/evmapy/azaharplus.keys` | Controller-to-mouse mapping |
| `/userdata/system/configs/azahar-emu/` | Settings on Batocera 44+ (shared with Azahar) |
| `/userdata/system/configs/azaharplus-emu/` | Settings on Batocera 43 and earlier |
| `/userdata/system/configs/azaharplus/` | Desktop entry, restored at boot from `custom.sh` |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **AzaharPlus**. It removes the add-on folder, the batocera-launch emulator, both ES config files, the desktop entry and its `custom.sh` line, then restarts EmulationStation. The controller mapping is only removed if you haven't changed it. Your games and emulator settings are kept.
