---
title: "Raspberry Pi Imager"
description: "Flash OS images to USB drives and SD cards."
---

![Raspberry Pi](https://raw.githubusercontent.com/iiiypuk/rpi-icon/master/raspberry-pi-logo_resized_256.png)

**[Raspberry Pi Imager](https://github.com/raspberrypi/rpi-imager)** writes operating system images (Raspberry Pi OS, Batocera and many others) to SD cards and USB drives. This add-on installs the official AppImage from the latest GitHub release.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **Raspberry Pi Imager** → **Install**.

Available on **x86_64 and ARM64 (aarch64)**. The installer picks the `desktop-x86_64.AppImage` or `desktop-aarch64.AppImage` asset from the [latest release](https://github.com/raspberrypi/rpi-imager/releases/latest).

## 🎮 How to use
- Press **F1**, open **Applications** and start **Raspberry Pi Imager**.
- Choose the device, the OS image and the target drive, then write.

:::caution
Writing an image erases the target drive. Double-check you picked the right one, and never select the drive Batocera runs from.
:::

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/rpi/rpi.AppImage` | The app |
| `/userdata/system/add-ons/rpi/extra/rpi-icon.png` | Icon |
| `/userdata/system/configs/rpi/rpi.desktop` | Saved desktop entry (copied to `/usr/share/applications`) |
| `/userdata/system/configs/rpi/restore_desktop_entry.sh` | Restores the entry at boot, called from `/userdata/system/custom.sh` |
| `/userdata/system/.config/Raspberry Pi/` and `.cache/Raspberry Pi/` | Imager settings and cache |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Raspberry Pi Imager**. This closes Imager if it is running and removes the AppImage, icon, desktop entry, restore script and its `custom.sh` lines, plus Imager's own settings, cache (OS list and last downloaded image) and `rpi-imager://` URL handler.
