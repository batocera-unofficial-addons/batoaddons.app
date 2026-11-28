---
title: "Quiver Launcher"
description: "Launcher that installs and runs Windows and Linux apps and games, adding each one to a Quiver system in EmulationStation."
---

**Quiver Launcher** ([tgeorgiadis/quiver-launcher](https://github.com/tgeorgiadis/quiver-launcher)) installs and runs Windows and Linux apps and games. The add-on installs the latest Quiver AppImage and gives it its own **Quiver Launcher** system in EmulationStation: every app you install through Quiver gets its own entry there, so you can start it straight from ES.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **Quiver Launcher** → **Install**.
3. When the install finishes, EmulationStation restarts to show the new system.

**Architecture:** x86_64 and ARM64 (aarch64).

The installer reads your Batocera version so the system uses the right launcher (`batocera-launch` on Batocera 44 and later, `emulatorlauncher` on 43 and earlier).

On a new install Quiver is set to start fullscreen. On x86_64, Windows apps are set to run through Batocera's own Wine (`batocera-wine windows play {exe}`), unless you've already set a command.

## 🎮 How to use
- Open **Quiver Launcher** from the **Quiver Launcher** system in EmulationStation, or from the F1 **Applications** menu.
- Install apps and games from Quiver. Each one gets its own entry in the Quiver Launcher system. Entries are created while Quiver is open and once more when you close it; entries for apps you removed are taken away.
- **Hotkey + Start** closes Quiver or a running app. All other buttons are left to Quiver's own gamepad support.
- The system uses Batocera's `sh` emulator, so per-system options such as video mode apply. Bezels are off by default (`quiver.bezel=none`), unless you've already chosen one.

:::note
On ARM64, Batocera has no `batocera-wine`, so Windows (`.exe`) apps get no EmulationStation entry. Linux apps work as usual.
:::

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/add-ons/quiverlauncher/` | AppImage, `Launcher` script, entry generator, and Quiver's library (`apps.json`, `settings.json`, `Apps/`, `Cache/`) |
| `/userdata/roms/quiver/` | The Quiver Launcher entry, one launcher per installed app, images and `gamelist.xml` |
| `/userdata/roms/quiver/QuiverLauncher.sh.keys` | Hotkey + Start mapping |
| `/userdata/system/configs/emulationstation/es_systems_quiver.cfg` | The Quiver Launcher system |
| `/userdata/system/configs/quiverlauncher/` | Desktop entry, restored at boot from `custom.sh` |

Reinstalling only replaces the AppImage and helper scripts; your library and installed apps are kept.

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Quiver Launcher**. It removes the AppImage **and its library (settings, app list and the apps it installed)**, the whole `/userdata/roms/quiver` folder, the ES system, all `quiver` settings in `batocera.conf`, the desktop entry and the log, then restarts EmulationStation.

## 🛠️ Troubleshooting
The launcher logs to `/userdata/system/logs/quiverlauncher.log`.
