---
title: "Spelunky"
description: "Roguelike platformer full of traps, treasure, and endless replayability."
---

![Spelunky](https://platform.polygon.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/21864412/Spelunky_2_beginners_guide_Polygon.jpg)

**Spelunky** is a freeware roguelike platformer where players explore dangerous caves filled with traps, treasure, and enemies. Each playthrough is randomly generated, making the game endlessly replayable. This is the original Windows version released for free by developer Derek Yu.

## 📥 Installation
Spelunky is available in the **Windows Freeware** section via **Batocera Unofficial Add-Ons (BUA)**:
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to the **Windows Freeware** section.
3. Select **Spelunky** and press **Install**.
4. Once installed, Spelunky will appear in the **Windows** section in EmulationStation.

## 🎮 How to Play
- Explore procedurally generated caves filled with traps, treasure, and surprises.
- Collect loot, rescue damsels, and survive as long as you can.
- Death is permanent, but every run is a chance to get further.
- Use a gamepad or keyboard to run, jump, whip, and throw bombs.

## ⚙️ Configuration
- **Input**: Keyboard and gamepad support.
- **Graphics**: Retro pixel art in fixed resolution; no scaling options needed.
- **Saving**: Progress resets per run; high scores are saved.
- **Run Compatibility**: Works via Wine, tested for stability on Batocera.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Game doesn’t launch | Make sure Wine is enabled and functioning properly. Reboot if needed. |
| Controls not responding | Reconfigure input in EmulationStation or use keyboard as fallback. |
| Resolution is too small | Runs in fixed 640x480. Use Batocera's scaling options if needed. |
| Audio missing | Confirm sound output is set correctly in Batocera settings. |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Spelunky**. The uninstall script removes:
- `/userdata/roms/windows/spelunky.wsquashfs`
- `/userdata/roms/windows/images/spelunky-logo.png`
- its entry (path `./spelunky.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/spelunky.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.

---

*This is the original 2008 freeware release of Spelunky by Derek Yu. A commercial HD version is available on other platforms.*
