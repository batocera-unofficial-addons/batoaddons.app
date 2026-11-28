---
title: "Jellyfin Player"
description: "Jellyfin media player client with controller support."
---

![Jellyfin Player](https://raw.githubusercontent.com/batocera-unofficial-addons/batocera-unofficial-addons/main/jellyfin-client/extra/jellyfin-player-logo.jpg)

**Jellyfin Player** is a client for watching media from a [Jellyfin](https://jellyfin.org/) server on Batocera, with a controller mapping for couch use. It does not include a server: to host your own media library on Batocera, see the [Jellyfin](/docs/docker-apps/jellyfin/) Docker app.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **Jellyfin Player** → **Install**.

Available on **x86_64 and ARM64 (aarch64)**. The installer downloads `JellyfinPlayer-x86_64.AppImage` or `JellyfinPlayer-aarch64.AppImage` from the BUA releases.

## 🎮 How to use
- Launch **Jellyfin Player** from **Ports** and sign in to your Jellyfin server.
- Any running `electron` process is closed before it starts.

Controller mapping (from `JellyfinPlayer.sh.keys`):

| Button | Action |
|--------|--------|
| D-pad / left stick | Arrow keys |
| A | Enter |
| B / Select | Esc |
| Start | Space (play/pause) |
| Right stick | Mouse pointer |
| R3 | Left click |
| L1 / R1 | Page Up / Page Down |
| L2 / R2 | Volume down / up |
| Hotkey + Start | Alt+F4 (close) |

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/jellyfin-player/JellyfinPlayer.AppImage` | The app |
| `/userdata/system/add-ons/jellyfin-player/Launcher` | Launcher |
| `/userdata/roms/ports/JellyfinPlayer.sh` | Ports launcher (+ `.keys`) |
| `/userdata/roms/ports/images/jellyfin-player-logo.jpg` | Ports image |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Jellyfin Player**. This removes the add-on folder, the Ports launcher, keys, logo and gamelist entry.
