---
title: "Steam"
description: "Official Linux Steam client for supported games, streaming, and Proton."
---

![Steam Logo](https://upload.wikimedia.org/wikipedia/en/9/9c/Steam_%28service%29.png)

**Steam** is the largest digital distribution platform for PC gaming. This add-on installs the native Linux version of the Steam client, allowing you to launch and play compatible Linux games or stream games from another machine using Steam Remote Play.

## 📥 Installation
Steam is available through the **Batocera Unofficial Add-Ons (BUA)** system:
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to the **Game Utilities** section.
3. Select **Steam** and press **Install**.
4. Once installed, Steam will appear in the **Ports** section of EmulationStation.

## 🎮 How to Use
- Launch Steam from EmulationStation.
- Sign in to your Steam account.
- Browse and install games compatible with Linux.
- You can also use **Steam Remote Play** to stream games from another PC on the same network.

:::caution
Not all Steam games support Linux. Check compatibility before installing.
:::

## ⚙️ Configuration
- **Controller Support**: Steam supports most gamepads, including Xbox and PlayStation controllers.
- **Steam Overlay**: Some features may be limited depending on your GPU and driver support.
- **Game Locations**: Steam games are stored in `/userdata/system/add-ons/steam/.steam.config/overlays/upperdir/home/steamapps/common` by default.

## 🛠️ Troubleshooting
| Issue | Solution |
|------|----------|
| Steam won’t launch | Try restarting Batocera or reinstalling the add-on. |
| Missing fonts or broken UI | Ensure the proper system fonts are installed (Steam handles this automatically in most cases). |
| Can’t launch a game | Check if the game supports Linux natively or requires Proton (not currently supported in Batocera). |
| Controller not detected | Configure controller in Steam Big Picture mode or via EmulationStation first. |

---

*Steam is a registered trademark of Valve Corporation. This add-on provides access to the Linux client via official channels.*
