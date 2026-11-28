---
title: "KytyPS5"
description: "Experimental PS5 emulator that adds a PlayStation 5 system to EmulationStation."
---

**KytyPS5** is an experimental PlayStation 5 emulator ([KytyPS5/KytyPS5](https://github.com/KytyPS5/KytyPS5)). The add-on installs the latest official Linux build and adds a **PlayStation 5** system to EmulationStation.

:::caution
KytyPS5 is an experimental emulator: treat it as a preview, not a way to play your PS5 library.
:::

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **KytyPS5** → **Install**.
3. The installer downloads the newest `Linux-x86_64` build from the KytyPS5 releases, checks its SHA-256 checksum, and restarts EmulationStation.

**Architecture:** x86_64 only.

The installer reads your Batocera version and sets up the matching launcher: a `batocera-launch` emulator on **Batocera 44 and later**, a configgen generator (with BUA's Python hook) on **43 and earlier**.

To install a specific build instead of the latest, run the installer with `KYTY_URL=<direct .tar.gz link>`.

## 🎮 How to use
1. Put your PS5 games in `/userdata/roms/ps5`. Supported extensions: `.elf`, `.bin`, `.self`, `.json`, `.ps5`. A game can also be a folder: Kyty is given its `eboot.bin` (or `sce_module/eboot.bin`).
2. Launch them from the **PlayStation 5** system in EmulationStation. Games start fullscreen; on AMD CPUs the `--amd-cpu` flag is added for you.
3. **Hotkey + Start** exits.

Kyty's own launcher window (settings, input mapping, game list) opens from the F1 **Applications** menu (**KytyPS5**). Settings you save there are passed to the emulator when you launch from EmulationStation.

The installer sets `ps5.emulator=kyty`, `ps5.core=kyty` and `ps5.bezel=none` in `batocera.conf` (Batocera has no default emulator for ps5, and no bezel menu for it).

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/add-ons/kytyps5/` | Emulator, launch wrapper (`kyty.sh`), generator (Batocera 43 and earlier) |
| `/userdata/system/.local/lib/python3*/site-packages/batocera_launch_kyty/` | batocera-launch emulator (Batocera 44+) |
| `/userdata/system/configs/emulationstation/es_systems_ps5.cfg` | The PlayStation 5 system |
| `/userdata/system/configs/kytyps5/` | Desktop entry, restored at boot from `custom.sh` |
| `/userdata/roms/ps5/` | Your games |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **KytyPS5**. It removes the emulator and its generator / batocera-launch emulator, the PlayStation 5 system, the F1 entry, the `ps5` settings the installer added to `batocera.conf` and the logs, then restarts EmulationStation. Games in `/userdata/roms/ps5` are kept.

## 🛠️ Troubleshooting
| Issue | Where to look |
|---|---|
| A game exits right away | `/userdata/system/logs/kyty.log` |
| The F1 launcher window doesn't open | `/userdata/system/logs/kyty-launcher.log` |
