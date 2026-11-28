---
title: "KDE Plasma Desktop"
description: "The full KDE Plasma 6 desktop for Batocera 44+ (Wayland). Opens with F1 and from Ports. Needs about 8 GB."
---

![KDE Plasma](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/main/kdeplasma/extra/kdeplasma-logo.png)

**KDE Plasma Desktop** installs the full [KDE Plasma 6](https://kde.org/plasma-desktop/) desktop on Batocera. Plasma comes from an [Arch Linux](https://archlinux.org/) system kept in its own folder and run with chroot, so Batocera's own files and libraries are not changed and no Docker is needed. KDE's compositor (KWin) runs full screen inside Batocera's labwc, and logging out returns you to EmulationStation.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **KDE Plasma Desktop** → **Install**.

Available on **x86_64 only**.

Requirements the installer checks:
- **Batocera's Wayland desktop (labwc) must be running** (Batocera 44 and later). On X11, use [Native Desktop](/docs/system-utilities/native-desktop/) instead.
- **About 8 GB free on `/userdata`** for a first install. The Plasma system takes about 4-5 GB.
- Plasma must not be running (log out first when updating).
- Internet: about 750 MB is downloaded. Using Plasma afterwards needs no internet.

The install downloads the Arch Linux bootstrap image, then installs Plasma, Dolphin, Konsole, Kate, Ark, Spectacle, Gwenview, Discover with Flatpak, Mesa/Vulkan drivers, PipeWire and fonts. This is the long part. **Running the installer again updates Plasma.**

## 🎮 How to use
- Press **F1** in EmulationStation, or open **Ports** → **KDE Plasma**.
- To return, press **EmulationStation** in Plasma's taskbar (also in the app menu), log out, or press **Hotkey + Start**.
- **Userdata, ROMs, BIOS, Saves and Screenshots** are added to Dolphin's Places, and Dolphin starts in `/userdata`.
- A **Batocera** folder in Plasma's app menu lists the apps from F1 → Applications (emulator settings, add-ons and so on). They open inside Plasma. Root terminals are left out on purpose; create `/userdata/system/configs/kdeplasma/allow-root-terminal` to have them anyway.
- **Discover** is limited to Flathub and the KDE Store. Plasma itself is updated by reinstalling from BUA.

### ⌨️ F1 takeover
F1 is handled by the `kdeplasma` service, which bind-mounts Plasma's launcher over `/usr/bin/filemanagerlauncher`. The last desktop installed gets F1: installing Plasma switches off the Native Desktop F1 services (Native Desktop stays in Ports), and also runs the same cleanup of older desktops (Light Desktop, Desktop for Batocera, DRL desktop) as Native Desktop. Stop the `kdeplasma` service in **System Settings → Services** to get the file manager back on F1.

### 🎮 Controller
| Button | Action |
|--------|--------|
| Left stick | Mouse pointer |
| A / B | Left / right click |
| X | App launcher |
| Y | Enter |
| D-pad | Arrow keys |
| L1 / R1 | Page Up / Page Down |
| Hotkey + Start | Log out of Plasma |

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/kdeplasma/` | Add-on scripts |
| `/userdata/system/add-ons/kdeplasma/rootfs/` | Arch Linux system with Plasma (`/home/plasma` is Plasma's home) |
| `/userdata/system/services/kdeplasma` | F1 service |
| `/userdata/roms/ports/KDE Plasma.sh` | Ports launcher (+ `.keys`) |
| `/userdata/system/logs/kdeplasma.log` | Session log |
| `/userdata/system/logs/kdeplasma-install.log` | Install/update log |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **KDE Plasma Desktop**. It logs out of Plasma, stops anything still running in the container, removes the F1 service (F1 goes back to the Native Wayland Desktop if installed, otherwise the file manager), unmounts everything inside the container and deletes `/userdata/system/add-ons/kdeplasma`, the Ports entry and the logs.

:::note
Your own files are never touched: Plasma's view of `/userdata` is unmounted first, and if any mount is still active nothing is deleted. In that case restart Batocera and run the uninstaller again.
:::

## 🛠️ Troubleshooting
- Install failed: see `/userdata/system/logs/kdeplasma-install.log`.
- Plasma does not start: see `/userdata/system/logs/kdeplasma.log`. It reports if Plasma is missing from `rootfs` or labwc is not running.
