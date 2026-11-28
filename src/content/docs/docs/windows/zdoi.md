---
title: "Zelda - Dungeons of Infinity"
description: "Top-down Zelda-style dungeon crawler built by fans for PC."
---

![Zelda Fan Game](https://img.utdstc.com/screen/f96/e72/f96e7272830cd1ce29a53bf5ff5184c2791922fdbe3dc9f00e0be78203cd0a50:600)

**Zelda – Dungeons of Infinity** is a fan-made dungeon crawler inspired by the classic *Legend of Zelda* top-down formula. It features original maps, puzzles, and enemies while capturing the retro charm of the early Zelda titles. Built in GameMaker and released as freeware, it’s a love letter to classic Zelda adventures.

## 📥 Installation
Zelda – Dungeons of Infinity is available in the **Windows Freeware** section via **Batocera Unofficial Add-Ons (BUA)**:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Windows Freeware** and locate **Zelda – Dungeons of Infinity**.
3. Press **Install** and wait for the download to finish.
4. The game will appear under the **Windows** section in EmulationStation.

## 🎮 How to Play
- Navigate challenging, puzzle-filled dungeons with a sword, shield, and items.
- Solve switches, defeat minibosses, and unlock new areas to progress.
- Expect classic Zelda mechanics like heart containers, bomb puzzles, and keys.

## ⚙️ Configuration
- **Controls**: Keyboard and controller supported; in-game rebinding may be available.
- **Graphics**: Pixel-art style reminiscent of the SNES and GBC Zelda titles.
- **Performance**: Runs via Wine without special configuration.
- **Saving**: Checkpoints and manual save support depending on version.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Game won’t launch | Ensure Wine is working properly and reboot if necessary. |
| Controller input not detected | Reconfigure controller in EmulationStation. |
| Visual glitches | Try switching to windowed mode or adjusting Wine settings. |
| Progress not saving | Ensure Batocera has write access to save directory. |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Zelda - Dungeons of Infinity**. The uninstall script removes:
- `/userdata/roms/windows/Zelda-DungeonsOfInfinity.wsquashfs`
- `/userdata/roms/windows/images/zeldadoi-logo.png`
- its entry (path `./Zelda-DungeonsOfInfinity.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/Zelda-DungeonsOfInfinity.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.

---

*Zelda – Dungeons of Infinity is a fan game inspired by Nintendo’s The Legend of Zelda series. All rights belong to Nintendo.*
