---
title: "Flathub"
description: "Browse Flatpak applications on Flathub."
---

![Flathub](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/main/flathub/extra/flathub-logo.jpg)

**Flathub** adds a **Ports** entry that opens [flathub.org](https://flathub.org) full screen in Google Chrome, so you can browse the Flatpak app catalogue from EmulationStation.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **Flathub** → **Install**.
3. Confirm the prompt. Flathub needs [Google Chrome](/docs/system-utilities/chrome/): if Chrome is not installed yet, the BUA Chrome installer runs first.

Available on **x86_64 only**.

## 🎮 How to use
- Launch **flathub** from **Ports**. Chrome opens `flathub.org` full screen with a 1.6 scale factor.
- This is the Flathub website only. To install Flatpaks, use Batocera's own Flatpak support.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/ports/flathub.sh` | Ports launcher |
| `/userdata/roms/ports/flathub.sh.keys` | Controller mapping (the same one Netflix and the other Chrome ports use: right stick moves the mouse, **Hotkey + Start** closes Chrome) |
| `/userdata/roms/ports/images/flathub-logo.jpg` | Ports image |
| `/userdata/system/add-ons/google-chrome/GoogleChrome.AppImage` | Chrome, used to open the site |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Flathub**. This removes the Ports launcher, keys file, image and its entry in the Ports `gamelist.xml`. Google Chrome stays installed, since other ports use it too; remove it separately if you no longer need it.
