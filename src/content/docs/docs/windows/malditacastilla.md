---
title: "Maldita Castilla"
description: "Gothic arcade action inspired by Ghouls ’n Ghosts and classic coin-ops."
---

![Maldita Castilla](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/534290/ss_3d5f8c3edfe686b341d8f006f256041946642c94.1920x1080.jpg?t=1733912359)

**Maldita Castilla** (aka *Cursed Castile*) is a gothic arcade action platformer inspired by classic games like *Ghouls 'n Ghosts*. Developed by Locomalito and released as freeware, it combines tight gameplay, medieval horror themes, and CRT-style visuals for a retro-perfect experience.

## 📥 Installation
Maldita Castilla is available in the **Windows Freeware** section via **Batocera Unofficial Add-Ons (BUA)**:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to **Windows Freeware** and select **Maldita Castilla**.
3. Press **Install** and wait for the setup to complete.
4. Once installed, it will appear in the **Windows** section in EmulationStation.

## 🎮 How to Play
- Play as knight Don Ramiro on a quest to banish evil from the kingdom of Castile.
- Run, jump, and throw weapons through gothic landscapes filled with monsters and traps.
- Face challenging bosses and master classic arcade mechanics.
- The game mimics the look and difficulty of retro arcade hits with perfect CRT-style presentation.

## ⚙️ Configuration
- **Controls**: Fully supports keyboard and gamepad.
- **Graphics**: Authentic 16-bit style with scanline filters; runs in a fixed resolution.
- **Sound**: Chiptune-style soundtrack and retro audio effects.
- **Performance**: Runs smoothly under Wine in Batocera with no additional tweaks required.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Game doesn’t start | Reboot Batocera or ensure Wine is correctly set up. |
| Input not responding | Check controller config in EmulationStation or try keyboard. |
| Visual glitches | Toggle fullscreen or resolution scaling in Batocera. |
| Sound issues | Verify correct output in Batocera’s audio settings. |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Maldita Castilla**. The uninstall script removes:
- `/userdata/roms/windows/maldita_castilla.wsquashfs`
- `/userdata/roms/windows/images/mc-logo.jpg`
- its entry (path `./maldita_castilla.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/maldita_castilla.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.

---

*Maldita Castilla was created by Locomalito and released as freeware. A commercial DX version is also available on Steam and consoles.*
