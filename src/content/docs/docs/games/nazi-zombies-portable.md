---
title: "Nazi Zombies Portable"
description: "Classic Nazi Zombies (Call of Duty zombies mode) remade for modern platforms."
---

![Nazi Zombies Portable](https://media.moddb.com/images/articles/1/51/50682/nzp.png)

**Nazi Zombies: Portable** (NZP) is a fan-made, Quake-engine take on the classic Call of Duty *Nazi Zombies* wave-survival mode. BUA installs the native Linux build from the [nzp-team/nzportable](https://github.com/nzp-team/nzportable) nightly releases, so it runs without Wine.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **Nazi Zombies Portable** → **Install**.
3. The installer detects your architecture, downloads the matching nightly build (`nzportable-linux64.zip` or `nzportable-linuxarm64.zip`) and adds it to Ports.

Architecture: **x86_64 and ARM64 (aarch64)**.

:::note
Although it is listed under **Windows Freeware** in the BUA menu, this is a native Linux port and shows up in **Ports**, not in the Windows system.
:::

## 🎮 How to use
- Launch **Nazi Zombies Portable** from the **Ports** section of EmulationStation.
- The launcher changes into the game folder and runs `nzportable64-sdl` (x86_64) or `nzportablearm64-sdl` (ARM64).

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/ports/nzp/` | Game files (extracted nightly build) |
| `/userdata/roms/ports/Nazi Zombies Portable.sh` | Ports launcher |
| `/userdata/roms/ports/images/nzp-logo.png` | Ports image |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Nazi Zombies Portable**. The uninstall script:
- asks before continuing if the game is running, then closes it (`--ignore-warning`, or LB+RB on the installed apps screen, skips the question),
- removes `/userdata/roms/ports/nzp/` (game files and anything stored inside it), the Ports launcher and logo,
- removes the game's entry from the Ports `gamelist.xml` and reloads game lists.
