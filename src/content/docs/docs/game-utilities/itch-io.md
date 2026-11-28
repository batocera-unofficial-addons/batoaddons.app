---
title: "Itch.io"
description: "The itch.io desktop app, for indie games from the itch.io marketplace."
---

![Itch.io](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/refs/heads/main/itchio/extra/itchio-marquee.png)

**Itch.io** installs the official [itch](https://itch.io/app) desktop app, the client for the itch.io indie game marketplace. It comes from Flathub as the Flatpak `io.itch.itch`, with a launcher in **Ports**.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **Itch.io** → **Install**.
3. The installer adds the Flathub remote (user install) if needed, installs itch, and gives it access to the host filesystem.

**Architecture:** x86_64 only.

Requires Flatpak and `xmlstarlet` to add the Ports entry.

## 🎮 How to use
- Launch **itch.io** from the **Ports** system in EmulationStation, or from the desktop entry it adds.
- You may need to restart EmulationStation (or update the game lists) before the new entry shows up.
- Sign in with your itch.io account, then browse, install and launch games from the app.
- Batocera's own Flatpak entry for itch is hidden in the Flatpak system, so it only appears once, in Ports.

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/roms/ports/itchio.sh` | Ports launcher (`flatpak run io.itch.itch --no-sandbox`) |
| `/userdata/roms/ports/images/itchio-*.png` | Ports artwork |
| `/userdata/system/.local/share/applications/itchio.desktop` | Desktop entry |
| `/userdata/system/Desktop/itchio.desktop` | Desktop shortcut |
| `/userdata/system/.var/app/io.itch.itch` | itch data: sign-in, settings, downloaded games |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Itch.io**. This removes the `io.itch.itch` Flatpak (and user Flatpak runtimes nothing else uses), the Ports launcher, its images and gamelist entry, the desktop entry and Desktop shortcut, and itch's entry in the Flatpak system. The Flathub remote is kept.

Your itch data (sign-in, settings and the games itch downloaded) is kept in `/userdata/system/.var/app/io.itch.itch`, so a reinstall picks it up again. Delete that folder yourself to free the space.
