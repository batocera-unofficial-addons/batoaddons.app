---
title: "Riverhorse"
description: "Riverhorse PlayStation emulator, selectable alongside DuckStation in EmulationStation."
---

**Riverhorse** is a PlayStation (PS1) emulator based on the DuckStation that Batocera ships ([thenotoriousfox/riverhorse](https://github.com/thenotoriousfox/riverhorse)). This add-on doesn't create a new system: it adds Riverhorse as another emulator for Batocera's existing **PlayStation** (`psx`) system, next to DuckStation. You pick it per system or per game.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **Riverhorse** → **Install**.
3. The installer downloads the latest Riverhorse AppImage for your machine from GitHub and restarts EmulationStation.

**Architecture:** x86_64 and ARM64 (aarch64).

Requirements the installer checks:
- **Batocera's DuckStation** must be on the device. It's only built for boards with OpenGL ES 3 / Vulkan graphics; boards that only have DuckStation Legacy (e.g. RK3326) can't use Riverhorse.
- The Batocera version decides the launcher:
  - **Batocera 44 and later:** a `batocera-launch` emulator entry point built on Batocera's own DuckStation emulator.
  - **Batocera 43 and earlier:** a configgen generator, plus BUA's Python hook (`usercustomize.py`).

The psx emulator list and the ES options are copied from your Batocera's own DuckStation entries, so they match the installed version.

## 🎮 How to use
Your PS1 games stay in the PlayStation system. To play them with Riverhorse:
- **For all PlayStation games:** **Main Menu** → **Game Settings** → **Per System Advanced Configuration** → **PlayStation** → **Emulator** → **Riverhorse**.
- **For one game:** open the game's options menu → **Advanced Game Options** → **Emulator** → **Riverhorse**.

DuckStation stays the default; games you don't change keep using it. Riverhorse gets the same ES options as DuckStation (graphics, BIOS patches, rewind and so on), since it reads the same settings. From ES it starts fullscreen with no UI.

Riverhorse also has an entry in the F1 **Applications** menu to open its own window.

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/add-ons/riverhorse/Riverhorse.AppImage` | The emulator |
| `/userdata/system/add-ons/riverhorse/generator/` | configgen generator (Batocera 43 and earlier) |
| `/userdata/system/.local/lib/python3*/site-packages/batocera_launch_riverhorse/` | batocera-launch emulator (Batocera 44+) |
| `/userdata/system/configs/emulationstation/es_systems_psx.cfg` | Adds Riverhorse to the PlayStation emulator list |
| `/userdata/system/configs/emulationstation/es_features_riverhorse.cfg` | ES options for Riverhorse |
| `/userdata/system/configs/riverhorse/` | Riverhorse settings and the desktop entry (restored at boot from `custom.sh`) |
| `/userdata/saves/psx/` | Memory cards and save states |

If you already had an `es_systems_psx.cfg` (from another add-on or your own edits), Riverhorse is added to that file instead of replacing it.

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Riverhorse**. It removes the AppImage, the generator / batocera-launch emulator, the ES options, the desktop entry and its `custom.sh` line, then restarts EmulationStation. `es_systems_psx.cfg` is deleted only if the installer created it; otherwise just the Riverhorse entry is taken out.

Your settings (`/userdata/system/configs/riverhorse`), memory cards and save states (`/userdata/saves/psx`) are kept.
