---
title: "Teenage Mutant Ninja Turtles - Rescue Palooza"
description: "Tribute to classic TMNT beat ’em ups with dozens of playable characters."
---

![TMNT Rescue Palooza](https://talkingcomicssite.wordpress.com/wp-content/uploads/2019/06/hqdefault.jpg)

**TMNT Rescue Palooza** is a fan-made beat 'em up tribute to the classic *Teenage Mutant Ninja Turtles* arcade games. It features over 60 playable characters, dozens of levels, and a pixel-perfect homage to the Konami-era style—packed with nostalgia and completely free to play.

## 📥 Installation
TMNT Rescue Palooza is available in the **Windows Freeware** section via **Batocera Unofficial Add-Ons (BUA)**:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to **Windows Freeware** and select **TMNT Rescue Palooza**.
3. Press **Install** and wait for the download and setup to complete.
4. Once installed, launch it from the **Windows** section in EmulationStation.

## 🎮 How to Play
- Choose from dozens of TMNT characters including heroes, allies, and even enemies.
- Battle through familiar locations like the Technodrome and Dimension X.
- Supports up to 4 players in local co-op mode—perfect for couch gaming!

## ⚙️ Configuration
- **Controls**: Keyboard and gamepad support; multiplayer works with multiple controllers.
- **Graphics**: Retro arcade-style sprites and animations.
- **Audio**: Classic TMNT music remixed from the original games and cartoons.
- **Performance**: Runs great via Wine with no special tweaks needed.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| No sound | Ensure Batocera’s audio output settings are configured correctly. |
| Game doesn’t launch | Reboot Batocera and confirm Wine is enabled. |
| Controller issues | Rebind controls in-game or reconfigure in EmulationStation. |
| Multiplayer not working | Confirm all controllers are properly mapped before launch. |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **TMNT Rescue Palooza**. The uninstall script removes:
- `/userdata/roms/windows/TMNT_Rescue-Palooza.wsquashfs`
- `/userdata/roms/windows/TMNT_Rescue-Palooza.wsquashfs.keys`
- `/userdata/roms/windows/images/tmnt-logo.jpg`
- its entry (path `./TMNT_Rescue-Palooza.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/TMNT_Rescue-Palooza.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.

---

*TMNT Rescue Palooza is a free fan project created by Merso X. All TMNT characters are property of Nickelodeon and Mirage Studios.*
