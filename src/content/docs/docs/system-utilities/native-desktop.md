---
title: "Native Desktop"
description: "Native desktop for Batocera. Auto-detects X11 or Wayland and installs a taskbar, app menu and desktop icons that open with F1."
---

![Native Desktop](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/main/native-desktop/extra/native-x11-desktop-logo.png)

**Native Desktop** turns Batocera's F1 screen into a small desktop: a taskbar with an app menu, pinned apps, open windows, volume, network and a clock, plus icons on the wallpaper and windows you can move, minimize and maximize. It uses only what Batocera already ships (Openbox or labwc, GTK, PCManFM, xterm), so the add-on itself is under 1 MB and needs no container.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **Native Desktop** → **Install**.

Available on **x86_64 and ARM64 (aarch64)**.

The installer picks the variant for your display server:

| Batocera is running | Variant installed |
|---------------------|-------------------|
| **labwc** (Wayland) | **Native Wayland Desktop**, a second full-screen labwc session |
| anything else (X11, Openbox) | **Native X11 Desktop**, inside Batocera's Openbox session |

### 🧹 Cleanup of older desktops
Before installing, it removes desktops that Native Desktop replaces, so they cannot keep F1 or leave broken files behind:
- **Light Desktop** (`lightdesktop`). Its wallpaper, pinned apps and icon positions are moved over to Native Desktop if it has none yet.
- **Desktop for Batocera** (the squashfs-based DRL desktop in `add-ons/desktop` or `add-ons/native-x11-desktop`). Its service is stopped, its links into `/usr`, `/etc` and `/lib` are removed and Batocera's original files (and Openbox `rc.xml`) are put back.
- The **original DRL desktop** written into Batocera's overlay. Its own remover is run, then its leftover files are taken out of the overlay. AntiMicroX is kept if F1, Android (BUA), Winconfig or FreeJ2ME are installed.

The Docker [Desktop](/docs/system-utilities/desktop-docker/) add-on shares the `add-ons/desktop` folder but is never touched.

## 🎮 How to use
### ⌨️ F1 takeover
- Press **F1** in EmulationStation to open the desktop instead of the file manager. You can also start it from **Ports** → **Native X11 Desktop** / **Native Wayland Desktop**.
- This works through a Batocera service (`native_x11_desktop` or `native_wayland_desktop`) that bind-mounts the desktop's launcher over `/usr/bin/filemanagerlauncher`. Batocera's own file stays untouched underneath.
- **The last desktop installed gets F1.** Installing Native Desktop switches off the F1 services of the other variant and of [KDE Plasma Desktop](/docs/system-utilities/kde-plasma-desktop/) (Plasma stays installed and in Ports).
- To get the plain file manager back without uninstalling, stop the service in **System Settings → Services** or run `batocera-services stop native_x11_desktop` (or `native_wayland_desktop`).
- Press **EmulationStation** in the taskbar, or **Hotkey + Start**, to go back.

### 🎨 Desktop Theme window
Open it with the **Theme** button in the app menu, or **Change theme** in the right-click menu on the desktop. The **Desktop Theme** window lists 13 colour palettes (Amber, Blue, Crimson, Cyan, Emerald, Neon Green/Orange/Pink, Pastel Lavender/Mint/Rose/Sky, Purple), with the current one first. **Apply** saves the palette, redraws the themed wallpaper and recolours the running taskbar straight away.

The right-click desktop menu also has **Apps**, **File Manager**, **Terminal**, **Change wallpaper** and **Back to EmulationStation**. Right-click an app in the app menu to pin it to the taskbar or add it to the desktop.

### 🎮 Controller
| Button | Action |
|--------|--------|
| Left stick | Mouse pointer |
| A / B | Left / right click |
| X | App menu |
| Y | Enter |
| D-pad | Arrow keys |
| L1 / R1 | Page Up / Page Down |
| Hotkey + Start | Close the desktop |

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/native-x11-desktop/` or `native-wayland-desktop/` | Add-on files and palettes |
| `/userdata/system/configs/native-x11-desktop/` or `native-wayland-desktop/` | Theme, wallpaper, pinned apps, icon positions |
| `/userdata/system/Desktop/` | What is shown as icons on the desktop |
| `/userdata/system/services/native_x11_desktop` or `native_wayland_desktop` | F1 service |
| `/userdata/roms/ports/Native X11 Desktop.sh` or `Native Wayland Desktop.sh` | Ports launcher (+ `.keys`) |
| `/userdata/system/logs/native-x11-desktop.log` or `native-wayland-desktop.log` | Log |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Native Desktop**. It removes whichever variant is installed: closes it, stops and removes its service, deletes the add-on folder, its configs folder, the log and the Ports entry. It then runs the same older-desktop cleanup (this time removing everything). F1 goes back to KDE Plasma if that is installed, otherwise to the file manager.

The `/userdata/system/Desktop` folder and what you put in it are kept.

## 🛠️ Troubleshooting
- Each launch writes to `/userdata/system/logs/native-x11-desktop.log` or `native-wayland-desktop.log`.
- After an update, F1 may still point at the old launcher until the service restarts. The service checks for this and rebinds F1 when it starts.
