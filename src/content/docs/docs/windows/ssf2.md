---
title: "Super Smash Flash 2"
description: "Fan-made Smash Bros-style fighter with a massive crossover roster."
---

![SSF2](https://lh3.googleusercontent.com/V0AOdrhyly_BRvCMY9KUQdzPrpaYh5qyKCiyy7zvhjbepW6lIStxm76WygjsANm5KEONjklU1J07J1SLnV0Ya72GHA=s1280-w1280-h800)

**Super Smash Flash 2 (SSF2)** is a fan-made fighting game inspired by Nintendo’s *Super Smash Bros.* series. Developed by McLeodGaming, it features a massive crossover roster including characters from Nintendo, Sega, anime, and more—all wrapped in polished pixel art and fast-paced multiplayer action.

## 📥 Installation
Super Smash Flash 2 is available in the **Windows Freeware** section via **Batocera Unofficial Add-Ons (BUA)**:
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to **Windows Freeware** and select **Super Smash Flash 2**.
3. Press **Install** and wait for it to complete.
4. Once installed, launch SSF2 from the **Windows** section in EmulationStation.

## 🎮 How to Play
- Pick your favorite characters and battle in free-for-all or team matches.
- Features modes like Classic, Versus, Online, and Training.
- Play solo or with up to 4 players using local controllers.

## ⚙️ Configuration
- **Controls**: Fully supports keyboard and gamepads; rebindable in-game.
- **Graphics**: Smooth 2D pixel art and custom stage designs.
- **Audio**: Soundtrack remixes from across gaming history.
- **Performance**: Runs well under Wine with little to no setup required.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Game won’t launch | Restart Batocera and verify Wine is functioning. |
| Controller not working | Rebind inputs in-game or remap through EmulationStation. |
| Online play not working | Online services may not function in Wine environments. |
| Input lag | Use wired controllers and disable vsync if needed. |

## 🗑️ Uninstall
Open **Batocera Unofficial Add-Ons** → **Uninstall** → **Super Smash Flash 2**. The uninstall script removes:
- `/userdata/roms/windows/SSF2.wsquashfs`
- `/userdata/roms/windows/images/ssf2-logo.jpg`
- its entry (path `./SSF2.wsquashfs`) in `/userdata/roms/windows/gamelist.xml`; other games in the list are left alone

It keeps your saves and Wine settings for the game (`/userdata/saves/windows/` and `/userdata/system/wine-bottles/windows/<wine version>/SSF2.wsquashfs.wine`), so they are still there if you install it again. Game lists are refreshed automatically.

Reinstalling replaces the game's existing game list entry instead of adding a duplicate.

---

*Super Smash Flash 2 is a non-commercial fan project developed by McLeodGaming. It is not affiliated with Nintendo or the original Super Smash Bros. series.*
