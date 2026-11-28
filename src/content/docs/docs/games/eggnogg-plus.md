---
title: "EGGNOGG+"
description: "Award-winning 2-player sword fighting game."
---

![EGGNOGG+](https://img.itch.zone/aW1hZ2UvMzM5LzUxNjY1LnBuZw==/original/F%2F9iSJ.png)

**EGGNOGG+** is a fast, chaotic two-player sword duel game by Madgarden: race past your opponent to the far end of the level while stabbing, throwing and dodging. BUA installs the native Linux build, packaged in BUA's GitHub releases (`eggnoggplus.zip`).

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Games** → **EGGNOGG+** → **Install**.
3. The game is downloaded, extracted to `/userdata/system/add-ons/eggnogg+/` and added to Ports.

Architecture: **x86_64 only**.

## 🎮 How to use
- Launch **EGGNOGG+** from the **Ports** section of EmulationStation.
- The launcher loads Batocera's session environment, sets `DISPLAY=:0.0` and runs `./eggnoggplus` from the install folder.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/eggnogg+/` | Game files |
| `/userdata/roms/ports/EGGNOGG+.sh` | Ports launcher |
| `/userdata/roms/ports/images/eggnogg+-logo.png` | Ports image |
| `/.madgarden/eggnoggplus/` | Settings and key config the game writes on first run (the launcher inherits `HOME=/`) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **EGGNOGG+**. The uninstall script removes:
- the game folder, Ports launcher, logo and Ports `gamelist.xml` entry (the game is also removed from EmulationStation's memory first, so play stats don't bring the entry back),
- the game's settings in `/.madgarden/eggnoggplus` and `/userdata/system/.madgarden/eggnoggplus`; the shared `.madgarden` folder is only removed when it is empty.
