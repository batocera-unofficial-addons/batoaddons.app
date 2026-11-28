---
title: "Input Leap"
description: "Share a keyboard and mouse between Batocera and other computers."
---

![Input Leap](https://raw.githubusercontent.com/input-leap/input-leap/master/res/input-leap.png)

**[Input Leap](https://github.com/input-leap/input-leap)** lets you use one keyboard and mouse across several computers over the network (a fork of Barrier/Synergy). This add-on installs it as a Flatpak from Flathub.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **Input Leap** → **Install**.

Available on **x86_64 only**.

The installer adds the Flathub remote if it is missing, installs `io.github.input_leap.input-leap` system-wide and runs `batocera-flatpak-update`. It hides the default Input Leap entry in the Flatpak system list and adds an Input Leap entry to the F1 **Applications** menu instead.

## 🎮 How to use
- Press **F1**, open **Applications** and start **InputLeap**.
- Set Batocera up as server or client in Input Leap and connect your other computers.
- The desktop entry is restored at every boot by a line in `/userdata/system/custom.sh`.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/configs/inputleap/inputleap.desktop` | Saved desktop entry (copied to `/usr/share/applications`) |
| `/userdata/system/configs/inputleap/restore_desktop_entry.sh` | Restores the entry at boot |
| `/userdata/system/add-ons/inputleap/extra/inputleap-icon.png` | Icon |
| `/userdata/roms/flatpak/gamelist.xml` | Hidden Flatpak list entry |
| `/userdata/system/.var/app/io.github.input_leap.input-leap/` | Input Leap settings |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Input Leap**. This removes:

- the Input Leap Flatpak (`io.github.input_leap.input-leap`)
- the F1 Applications entry (`/usr/share/applications/inputleap.desktop`), its saved copy and restore script in `/userdata/system/configs/inputleap`, and the restore line in `custom.sh`
- the icon in `/userdata/system/add-ons/inputleap`
- the hidden entry in the Flatpak system list
- an Input Leap shortcut in `/userdata/system/Desktop`, if you put one there (other icons in that folder stay)

Input Leap's own settings in `/userdata/system/.var/app/io.github.input_leap.input-leap` are kept.
