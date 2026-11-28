---
title: "Donkey Kong Advanced"
description: "Remake of the Game Boy classic with updated visuals and mechanics."
---

![Donkey Kong](https://ausretrogamer.com/wp-content/uploads/2017/02/Donkey-Kong-Advanced-title.png)

**Donkey Kong Advanced** is a fan-made remake of the Game Boy classic *Donkey Kong (1994)*. Featuring updated visuals, refined controls, and puzzle-platforming gameplay, it pays tribute to one of Nintendo’s most beloved arcade reinterpretations—now reimagined for PC as a freeware title.

## 📥 Installation
Donkey Kong Advanced is available in the **Windows Freeware** section via **Batocera Unofficial Add-Ons (BUA)**:
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to **Windows Freeware** and locate **Donkey Kong Advanced**.
3. Select **Install** and wait for the process to complete.
4. The game will appear under the **Windows** section in EmulationStation.

## 🎮 How to Play
- Guide Mario through increasingly complex puzzle-platforming levels.
- Pick up and throw objects, leap over traps, and use acrobatics to reach the key and door.
- Each level introduces new mechanics inspired by the Game Boy original.

## ⚙️ Configuration
- **Controls**: Fully supports keyboard and gamepad.
- **Graphics**: Pixel-art style with updated backgrounds and smooth animations.
- **Sound**: Classic arcade-style sound effects and remixed tunes.
- **Performance**: Runs natively under Wine with excellent compatibility.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Game not launching | Make sure Wine is installed and working in Batocera. |
| Controls not responding | Reconfigure your controller in EmulationStation. |
| Window too small | Try running in fullscreen via Wine settings. |
| Missing assets | Reinstall the game via BUA to ensure all files are intact. |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Donkey Kong Advanced**. The uninstall script removes:
- `/userdata/roms/windows/DK_Advanced.wtgz`
- `/userdata/roms/windows/DK_Advanced.wtgz.keys`
- `/userdata/roms/windows/images/dka-logo.png`
- its entry (path `./DK_Advanced.wtgz`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/DK_Advanced.wtgz.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.

---

*Donkey Kong Advanced is a non-commercial fan remake. All characters and trademarks belong to Nintendo.*
