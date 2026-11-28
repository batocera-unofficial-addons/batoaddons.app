---
title: "RunImage Desktop"
description: "RunImage-based Linux desktop with overlay support, opened from Ports."
---

![RunImage Desktop](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/main/desktop/extra/desktop-logo.png)

**RunImage Desktop** is a full Linux desktop packed as a [RunImage](https://github.com/VHSgunzo/runimage) container. It runs without Docker: the desktop starts in a full-screen Xephyr window on Batocera's display, and changes you make inside it (installed packages, settings) are kept in an overlay folder.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **RunImage Desktop** → **Install**.

Available on **x86_64 and ARM64 (aarch64)**. The installer downloads `ri-desktop-x86_64.tar.xz` or `ri-desktop-arm64.tar.xz` from the BUA releases and unpacks it into `/userdata/system/add-ons/ri-desktop`.

## 🎮 How to use
- Launch **RunImage Desktop** from **Ports**.
- `/userdata` and `/media` are available inside the desktop at the same paths.
- The launcher uses **overlay mode** (RunImage's `rim-desktop` with a kept overlay named `desktop`) when FUSE works. If `/dev/fuse` is not available, it falls back to **unpacked mode** and runs the extracted image from the `runtime` folder.
- Only one session runs at a time. Starting it again while it is open does nothing.

Controller mapping (from `RunImageDesktop.sh.keys`):

| Button | Action |
|--------|--------|
| Right stick | Mouse pointer |
| R3 / L3 | Left / right click |
| D-pad | Arrow keys |
| Left stick up / down | Page Up / Page Down |

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/ri-desktop/runimage` | RunImage container |
| `/userdata/system/add-ons/ri-desktop/launcher.sh` | Launcher |
| `/userdata/system/add-ons/ri-desktop/overlays/` | Saved changes (overlay mode) |
| `/userdata/system/add-ons/ri-desktop/cache/`, `runtime/` | Cache and unpacked-mode files |
| `/userdata/roms/ports/RunImageDesktop.sh` | Ports launcher |
| `/userdata/roms/ports/images/ri-desktop-logo.png`, `ri-desktop-marquee.png` | Ports images |
| `/userdata/system/add-ons/ri-desktop/overlay.log` | Log |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **RunImage Desktop**. If the desktop is running, it asks before closing it (LB+RB on the installed apps screen skips the question). It then removes the Ports launcher, keys, its own `ri-desktop-*.png` images (Desktop (Docker)'s images are left alone), gamelist entry and the whole `/userdata/system/add-ons/ri-desktop` folder, including everything saved in the overlay.

## 🛠️ Troubleshooting
- Check `/userdata/system/add-ons/ri-desktop/overlay.log`. If overlay mode fails while FUSE is present, the log lists the likely causes: an overlay still busy from a previous run, a damaged overlay folder, a display error or a crash of `rim-desktop`.
- If the Ports image is missing after uninstalling [Desktop (Docker)](/docs/system-utilities/desktop-docker/), reinstall RunImage Desktop: installs from before it had its own `ri-desktop-*.png` images still point at Desktop (Docker)'s `desktop-logo.png`.
