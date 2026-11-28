---
title: "SCP Containment Breach"
description: "SCP Foundation horror survival game."
---

![SCP Containment Breach](https://super142.wordpress.com/wp-content/uploads/2021/11/scp-containment-breach.jpg)

**SCP – Containment Breach** is a free first-person horror survival game set in the SCP Foundation universe: escape a research facility after its anomalies break loose. BUA installs it as a `.wsquashfs` package that runs through Batocera's built-in **Windows** (Wine) system.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** → **SCP Containment Breach** → **Install**.
3. The game is downloaded as a pre-packaged `.wsquashfs` from BUA's GitHub releases into `/userdata/roms/windows/`, a logo is fetched, and an entry is added to the Windows game list.

Architecture: **x86_64 only**.

## 🎮 How to use
- Open the **Windows** system in EmulationStation and launch **SCP Containment Breach**.
- Batocera mounts the `.wsquashfs` and runs the game with Wine; no extra setup is done by the installer.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/roms/windows/SCP-ContainmentBreach.wsquashfs` | The packaged game |
| `/userdata/roms/windows/images/SCP-ContainmentBreach-logo.jpg` | Game list image |
| `/userdata/roms/windows/gamelist.xml` | Windows game list (entry added on install) |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **SCP Containment Breach**. The uninstall script removes:
- `/userdata/roms/windows/SCP-ContainmentBreach.wsquashfs`
- `/userdata/roms/windows/images/SCP-ContainmentBreach-logo.jpg`
- its entry (path `./SCP-ContainmentBreach.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/SCP-ContainmentBreach.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.
