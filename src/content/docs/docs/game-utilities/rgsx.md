---
title: "RGSX"
description: "Retro Game Sets Xtra: a free, user-friendly ROM downloader for Batocera."
---

![RGSX](https://raw.githubusercontent.com/RetroGameSets/RGSX/main/ports/images/RGSX.png)

**RGSX** (Retro Game Sets Xtra) is a free ROM downloader for Batocera, made by RetroGameSets ([RetroGameSets/RGSX](https://github.com/RetroGameSets/RGSX)). It runs as a port in Batocera.

:::note
RGSX is maintained outside BUA by the RetroGameSets team. BUA runs their own installer (`bit.ly/rgsx-install`); report problems with RGSX itself on [their GitHub](https://github.com/RetroGameSets/RGSX).
:::

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **RGSX** → **Install**.
3. The installer checks for an internet connection, downloads the latest `RGSX_Full_latest.zip` release, extracts it into Ports, adds RGSX to the Ports game list and reloads the game lists. Progress is shown fullscreen if `xterm` is available.

**Architecture:** x86_64 and ARM64 (aarch64).

## 🎮 How to use
- Launch **RGSX** from the **Ports** system in EmulationStation.
- If it doesn't appear, update the game lists: **Main Menu** → **Game Settings** → **Update Gamelists**.

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/roms/ports/RGSX/` | RGSX itself |
| `/userdata/roms/ports/gamelist.xml` | Ports list, with the RGSX entry added |
| `/userdata/roms/ports/RGSX_INSTALL_LOGS/rgsx_install.log` | Install log |

Reinstalling replaces `/userdata/roms/ports/RGSX` with the latest release.

## 🗑️ Uninstall
**Uninstall** in BUA removes `/userdata/roms/ports/RGSX`, its Ports logo, video and game list entry, and the Windows (Retrobat) files the RGSX installer also unpacks into `/userdata/roms/windows` (`python.zip`, `RGSX Retrobat.bat`, logo, video, firewall script). Your RGSX settings in `/userdata/saves/ports/rgsx` and the games it downloaded are kept. (RGSX has no uninstaller of its own, so BUA ships this one.)

## 🛠️ Troubleshooting
If the install fails, read `/userdata/roms/ports/RGSX_INSTALL_LOGS/rgsx_install.log`.
