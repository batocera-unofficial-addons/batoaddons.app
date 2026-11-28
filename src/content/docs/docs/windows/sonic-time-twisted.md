---
title: "Sonic Time Twisted"
description: "Time-travelling Sonic fan game."
---

![Sonic Time Twisted](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjTFahqekMRrIa05d6nzxtUYtX_5ixPxpRNeE2v9fyM5X3gf8Ps_99GZVoW82ueYayP_wsX8M2x4exNCQ75HzAHeMrurE7VDX6CngJ7pDqhioaFLqdijd6ygbGQLmZCaly9eBCaay15Aj0/s1600/9uGJON6.jpg)

**Sonic Time Twisted** is a fan-made 2D Sonic game built around time travel. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **Sonic Time Twisted** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **Sonic Time Twisted**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/sonictimetwisted.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/sttw-logo.jpg` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Sonic Time Twisted**. The uninstall script removes:
- `/userdata/roms/windows/sonictimetwisted.wsquashfs`
- `/userdata/roms/windows/images/sttw-logo.jpg`
- its entry (path `./sonictimetwisted.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/sonictimetwisted.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
