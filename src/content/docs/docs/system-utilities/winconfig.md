---
title: "Winconfig (Windows Game Fix)"
description: "Tool that simplifies dependencies and configuration for Windows games (DRL Edition)."
---

![Windows Game Fix](https://github.com/DRLEdition19/DRLEdition_Interface/blob/main/extra/Windows%20Game%20Fix%20on%20Batocera.png?raw=true)

**Winconfig - Windows Game Fix** is a tool by [DRL Edition](https://github.com/DRLEdition19/DRLEdition_Interface) for getting Windows games running in Batocera's Wine. It installs the Windows runtimes (redistributables) a game needs, manages Wine prefixes with backup and restore, and includes a Winetricks manager for DLLs, fonts and settings. It is available in Portuguese (Brazil), English, Spanish, Italian and French.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **Winconfig (Windows Game Fix)** → **Install**.
3. A terminal window opens at the end: **choose the language** for the tool.

Available on **x86_64 only**.

The installer downloads `Winconfig_Files_full_6.5.DRL` from the DRL Edition releases, unpacks its `/userdata` files (including AntiMicroX for controller support) and puts its programs in `/userdata/system/add-ons/winconfig/bin`, which BUA links onto the PATH.

## 🎮 How to use
- Launch **- Windows Game Fix** from **Ports**, or press **F1** and start **WinConfig - Windows Game Fix** from **Applications**.
- Pick your Windows games and let it install their dependencies, or use the Redist and Winetricks tools for a prefix.
- The built-in **Help** button has guides. The full manual is in the [DRL Edition repository](https://github.com/DRLEdition19/DRLEdition_Interface/blob/main/extra/README_MANUAL_WINCONFIG.md).

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/ports/- Windows Game Fix.sh` | Ports launcher |
| `/userdata/system/add-ons/winconfig/bin/` | WinConfig programs |
| `/userdata/system/configs/bat-drl/WinConfig/` | Settings and game backups |
| `/userdata/system/configs/bat-drl/redist/` | Redist Wine prefix |
| `/userdata/system/configs/bat-drl/AntiMicroX/` | AntiMicroX (controller) |
| `/userdata/system/.local/share/applications/WinConfig.desktop` | F1 Applications entry |
| `/userdata/saves/winetricks_manager_cache/` | Winetricks cache |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Winconfig (Windows Game Fix)**. This removes the WinConfig programs and their links, the Ports launcher, keys, images and gamelist entry, the F1 and desktop entries, the redist Wine prefix, DRL Edition's own remover, and WinConfig's settings, logs and Winetricks cache.

- It **asks** before deleting the game backups WinConfig made, and before removing AntiMicroX and its controller profile when another installed add-on still uses them. LB+RB on the installed apps screen answers yes to everything.
- Changes WinConfig made to your Windows games (`autorun.cmd` and `batocera.plus` files, renamed or compressed game folders) are **kept**: the games still start without it, and the originals cannot be brought back.
