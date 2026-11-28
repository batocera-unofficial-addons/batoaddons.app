---
title: "Sandtrix"
description: "Falling sand physics puzzle game."
---

![Sandtrix](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/main/sandtrix/extra/sandtrix-logo.png)

**Sandtrix** is a falling-block puzzle game where the pieces crumble into physics-driven sand. BUA installs the Linux build (Sandtrix 3.0), hosted in the BUA repo, which bundles its own Java runtime.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Games** → **Sandtrix** → **Install**.
3. `Sandtrix_3.0_LINUX.tar.gz` is downloaded and extracted to `/userdata/system/add-ons/sandtrix/`, and the game is added to Ports.

Architecture: **x86_64 only**.

Reinstalling replaces only the game files and bundled JRE. Saves and high scores in `/userdata/system/add-ons/sandtrix/save/` are kept.

## 🎮 How to use
- Launch **Sandtrix** from the **Ports** section of EmulationStation.
- The launcher runs `/userdata/system/add-ons/sandtrix/Sandtrix` from that folder with `DISPLAY=:0.0`.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/sandtrix/` | Game files and bundled JRE |
| `/userdata/system/add-ons/sandtrix/save/` | Saves, settings, high scores and error log |
| `/userdata/roms/ports/Sandtrix.sh` | Ports launcher |
| `/userdata/roms/ports/images/sandtrix-logo.png` | Ports image |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Sandtrix**. The uninstall script stops the game if it is running, then removes the game files and bundled JRE, the Ports launcher, logo and `gamelist.xml` entry.

Your saves, settings and high scores are kept in `/userdata/system/add-ons/sandtrix/save/`, and a reinstall picks them up again. Delete that folder yourself to free the space.

## 🛠️ Troubleshooting
- The game writes its error log into `/userdata/system/add-ons/sandtrix/save/`.
