---
title: "Celeste"
description: "Original PICO-8 version of the acclaimed mountain-climbing platformer."
---

![Celeste](https://static.wikia.nocookie.net/celestegame/images/8/8e/Celeste_Pico-8.png)

**Celeste (PICO-8)** is the original freeware version of the critically acclaimed platformer, created as a mini-game in the PICO-8 fantasy console. This charming, challenging retro platformer was the prototype for the full commercial Celeste game and is included here in its original 8-bit form.

## 📥 Installation
Celeste (PICO-8) is included in the **Windows Freeware** menu and can be accessed from **EmulationStation (ES)**. To install:
1. Open **Batocera Unofficial Add-Ons (BUA)** from the **Ports** menu.
2. Browse the available add-ons and locate **Celeste**.
3. Select **Install** and wait for the installation to complete.
4. Once installed, Celeste will appear in the **Windows Freeware** section of **EmulationStation**.

## 🎮 How to Play
1. Navigate to **Windows** in EmulationStation.
2. Locate **Celeste** and launch it.
3. Use your keyboard or gamepad to guide Madeline up the mountain in this tight, challenging platformer.
4. Collect strawberries, conquer deadly spikes, and master pixel-perfect jumps.

## ⚙️ Configuration
- **Controls**: Supports keyboard and gamepad input.
- **Graphics Settings**: 8-bit retro visuals, no resolution scaling needed.
- **Sound Options**: Retro-style chiptune music and effects.
- **Assist Mode**: Not available in this version (available in full release only).

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Game not launching | Ensure Wine is configured properly in Batocera. |
| Controller not working | Use keyboard as fallback or rebind controls in EmulationStation. |
| Display too small | Run in fullscreen or adjust Batocera display scaling. |
| No sound | Check audio output settings in Batocera. |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Celeste**. The uninstall script removes:
- `/userdata/roms/windows/Celeste.wsquashfs`
- `/userdata/roms/windows/images/celeste-logo.jpg`
- its entry (path `./Celeste.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/Celeste.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.

---

*Note: This is the original PICO-8 version of Celeste, released as freeware. It is distinct from the expanded commercial release available on PC and consoles.*
