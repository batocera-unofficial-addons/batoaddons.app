---
title: "ITGMania"
description: "In The Groove-focused rhythm game, a fork of StepMania with ITG improvements."
---

![ITGMania](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/main/itgmania/extra/itgmania-logo.png)

**ITGMania** is a fork of StepMania 5 focused on *In The Groove*-style play, with improvements for competitive and pad players. BUA installs the latest Linux release from [itgmania/itgmania](https://github.com/itgmania/itgmania/releases) (the full build with songs, not the `no-songs` one).

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Games** → **ITGMania** → **Install**.
3. The installer looks up the latest release through the GitHub API, downloads the `Linux.tar.gz` build and extracts it to `/userdata/system/add-ons/itgmania/`.

Architecture: **x86_64 only**.

Reinstalling (to update) replaces only the files of the previously installed release, which the installer lists in `/userdata/system/add-ons/itgmania/.bua-files`. Your settings, profiles and scores, and songs, courses, themes or noteskins you added, are kept.

## 🎮 How to use
- Launch **ITGMania** from the **Ports** section of EmulationStation.
- The launcher sets `HOME=/userdata/system/add-ons/itgmania`, so ITGMania's settings, profiles and scores are kept in `/userdata/system/add-ons/itgmania/.itgmania/`.
- Add your own songs to `/userdata/system/add-ons/itgmania/Songs/`.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/itgmania/` | Game files, and songs/themes you add (`HOME` for the game) |
| `/userdata/system/add-ons/itgmania/.itgmania/` | Settings, profiles and scores |
| `/userdata/system/add-ons/itgmania/.bua-files` | List of the release's files, used on reinstall and uninstall |
| `/userdata/roms/ports/ITGMania.sh` | Ports launcher |
| `/userdata/roms/ports/images/itgmania-logo.png` | Ports image |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **ITGMania**. The uninstall script removes the game files that came with the release, the Ports launcher, the logo and the Ports `gamelist.xml` entry, then reloads game lists.

Your data is kept in `/userdata/system/add-ons/itgmania/`: settings, profiles and scores in `.itgmania/`, and songs, courses, themes and noteskins you added. A reinstall picks them up again; delete the folder yourself to free the space. (For installs made before the installer kept its file list, only the program folders are removed and the bundled songs, themes and noteskins stay too.)
