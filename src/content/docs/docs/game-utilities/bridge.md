---
title: "Bridge"
description: "Chart downloader for Clone Hero and YARG."
---

**Bridge** is a desktop app for searching and downloading Clone Hero / YARG song charts ([Geomitron/Bridge](https://github.com/Geomitron/Bridge)). The add-on installs the latest Bridge AppImage from GitHub.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **Bridge** → **Install**.

**Architecture:** x86_64 only (there is no ARM64 AppImage; the installer stops on ARM64).

## 🎮 How to use
- Open Bridge from the F1 **Applications** menu (it runs with `--no-sandbox`).
- Choose your chart library folder in Bridge's settings, then search and download charts into it.

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/add-ons/bridge/bridge.AppImage` | The app |
| `/userdata/system/add-ons/bridge/extra/bridge-icon.png` | Icon |
| `/userdata/system/configs/bridge/` | Desktop entry and its restore script (run from `/userdata/system/custom.sh` at boot; the installer creates `custom.sh` if needed and adds the line only once) |
| `/userdata/system/.config/bridge/` | Bridge's settings and cache (created on first run) |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Bridge**. It removes the AppImage and icon, the desktop entry and its restore script / `custom.sh` line. Bridge's settings in `/userdata/system/.config/bridge` are kept, and so are the charts you downloaded (in the library folder you chose).
