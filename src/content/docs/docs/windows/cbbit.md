---
title: "Crash Bandicoot - Back In Time"
description: "Fan-made Crash adventure with retro-styled levels and classic gameplay."
---

![Crash Bandicoot Fan Game](https://i.ytimg.com/vi/eozfviUmtfk/hq720.jpg)

**Crash Bandicoot – Back In Time** is a fan-made tribute to the classic *Crash Bandicoot* series, recreating the PS1-era platforming feel with original levels and tight 3D controls. Built in Unity and released as freeware, it’s a nostalgic blast for fans of the marsupial mascot.

## 📥 Installation
Crash Bandicoot – Back In Time is available in the **Windows Freeware** section via **Batocera Unofficial Add-Ons (BUA)**:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** and locate **Crash Bandicoot – Back In Time**.
3. Select **Install** and wait for it to complete.
4. The game will appear in the **Windows** section in EmulationStation.

## 🎮 How to Play
- Run, jump, and spin through colorful 3D levels filled with crates, enemies, and secrets.
- Designed to capture the movement and camera angles of the original PlayStation games.
- Play with a gamepad for the most authentic experience.

## ⚙️ Configuration
- **Controls**: Gamepad recommended; keyboard also supported.
- **Graphics**: Fixed low-res Unity 3D rendering, ideal for retro machines.
- **Performance**: Runs smoothly under Wine with no manual tweaks needed.
- **Saving**: Basic save/load support depending on the version.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Game doesn’t launch | Restart Batocera and ensure Wine is enabled. |
| Visual stuttering | Try switching to windowed mode or disabling shadows (if available). |
| Controller not working | Set input in EmulationStation or use keyboard as fallback. |
| No sound | Confirm Batocera’s audio output settings are correct. |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Crash Bandicoot - Back In Time**. The uninstall script removes:
- `/userdata/roms/windows/CrashBandicoot-BackInTime.wsquashfs`
- `/userdata/roms/windows/images/crash-logo.jpg`
- its entry (path `./CrashBandicoot-BackInTime.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/CrashBandicoot-BackInTime.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.

---

*Crash Bandicoot – Back In Time is a non-commercial fan project. All rights to the Crash Bandicoot IP belong to Activision.*
