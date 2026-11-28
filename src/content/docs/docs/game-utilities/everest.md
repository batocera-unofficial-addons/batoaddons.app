---
title: "Everest"
description: "Celeste mod loader, installed through its Olympus mod manager."
---

![Everest](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/blob/main/everest/extra/everest-marquee.jpg?raw=true)

**Everest** is the mod loader for *Celeste* ([everestapi](https://github.com/EverestAPI)). The add-on installs **Olympus**, Everest's installer and mod manager, as the Flatpak `io.github.everestapi.Olympus` from Flathub, and adds a launcher for it to **Ports**.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **Everest** → **Install**.
3. The installer adds the Flathub remote (user install) if needed, installs Olympus, and gives it full filesystem access (`/userdata`, `/media` and the host).

**Architecture:** x86_64 only.

Requires Flatpak and `xmlstarlet` to add the Ports entry.

## 🎮 How to use
- Launch **Everest** from the **Ports** system in EmulationStation, or from the desktop entry it adds.
- You may need to restart EmulationStation (or update the game lists) before the new entry shows up.
- Batocera's own Flatpak entry for Olympus ("Everest Team") is hidden in the Flatpak system, so it only appears once, in Ports.

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/roms/ports/Everest.sh` | Ports launcher (`flatpak run io.github.everestapi.Olympus`) |
| `/userdata/roms/ports/images/Everest-*.png` | Ports artwork |
| `/userdata/system/.local/share/applications/Everest.desktop` | Desktop entry |
| `/userdata/system/Desktop/Everest.desktop` | Desktop shortcut (only if the Desktop folder already exists) |
| `/userdata/system/.var/app/io.github.everestapi.Olympus/` | Olympus settings |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Everest**. This removes only Everest's own files:

- the Olympus Flatpak (`io.github.everestapi.Olympus`) and its filesystem override
- `/userdata/roms/ports/Everest.sh`, its two images and its entry in the Ports `gamelist.xml`
- `Everest.desktop` in `/userdata/system/.local/share/applications` and `/userdata/system/Desktop`
- the hidden "Everest Team" entry in the Flatpak system list

Other Ports entries and other desktop entries are not touched. Olympus settings in `/userdata/system/.var/app/io.github.everestapi.Olympus` are kept, and so are Celeste and its mods.
