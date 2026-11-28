---
title: "VLC"
description: "VLC media player."
---

![VLC](https://raw.githubusercontent.com/batocera-unofficial-addons/batocera-unofficial-addons/main/vlc/extra/VLC-Logo.jpg)

**[VLC](https://www.videolan.org/vlc/)** is the free, open-source media player that plays almost any video or audio file, disc image or network stream. This add-on installs VLC as an AppImage from the BUA releases.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **VLC** → **Install**.

Available on **x86_64 only**.

## 🎮 How to use
- Launch **VLC** from **Ports**, or press **F1** and start **VLC** from **Applications**.
- Open files from `/userdata` (for example a `videos` or `music` folder) through VLC's **Media** menu.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/vlc/vlc.AppImage` | The app |
| `/userdata/roms/ports/VLC.sh` | Ports launcher |
| `/userdata/roms/ports/images/vlc-logo.jpg` | Ports image |
| `/userdata/system/configs/vlc/VLC.desktop` | Saved desktop entry, restored at boot via `custom.sh` |
| `/userdata/system/logs/vlc.log` | Launch log |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **VLC**. This closes VLC, removes the AppImage, Ports launcher, image, gamelist entry, log, desktop entry and its `custom.sh` line, and deletes VLC's settings.

## 🛠️ Troubleshooting
- VLC does not open: check `/userdata/system/logs/vlc.log`.
