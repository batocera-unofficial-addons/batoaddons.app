---
title: "Space Quest 3D"
description: "Fan-made 3D reimagining of the classic Sierra space adventure."
---

![Space Quest](https://images.timeextension.com/a6bfb5e0fdb00/space-quest-3d.large.jpg)

**Space Quest 3D** is a fan-made reimagining of the classic Sierra *Space Quest* adventure series—brought into a full 3D environment. Players step back into the shoes of Roger Wilco, the galaxy’s most unlucky janitor, in a sci-fi world filled with humor, danger, and retro-style puzzles.

## 📥 Installation
Space Quest 3D is available in the **Windows Freeware** section via **Batocera Unofficial Add-Ons (BUA)**:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to **Windows Freeware** and select **Space Quest 3D**.
3. Press **Install** and wait for the installation to finish.
4. Once installed, launch it from the **Windows** section in EmulationStation.

## 🎮 How to Play
- Explore futuristic environments, interact with quirky characters, and solve logic-based puzzles.
- The game mixes first-person adventure gameplay with throwbacks to classic *point-and-click* design.
- Expect tongue-in-cheek dialogue, deadly traps, and retro sci-fi references.

## ⚙️ Configuration
- **Controls**: Keyboard and mouse required; some gamepads may partially work.
- **Graphics**: Early 3D style with Unity-engine visuals; no advanced settings required.
- **Sound**: Voiced dialogue (if supported), retro-inspired sound effects.
- **Performance**: Stable under Wine with low system requirements.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Game won’t start | Reboot Batocera and ensure Wine is functioning. |
| Mouse not responding | Switch to windowed mode or adjust Wine input settings. |
| Graphical issues | Update Batocera, or try compatibility mode in Wine config. |
| No sound | Confirm audio output is correctly set in Batocera. |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Space Quest 3D**. The uninstall script removes:
- `/userdata/roms/windows/Space_Quest_3d.wsquashfs`
- `/userdata/roms/windows/Space_Quest_3d.wsquashfs.keys`
- `/userdata/roms/windows/images/sq3d-logo.jpg`
- its entry (path `./Space_Quest_3d.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/Space_Quest_3d.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.

---

*Space Quest 3D is a non-commercial fan project based on the classic Sierra series. All original characters and designs are property of their respective owners.*
