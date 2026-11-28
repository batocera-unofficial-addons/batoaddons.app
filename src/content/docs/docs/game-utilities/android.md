---
title: "Android"
description: "Android system for Batocera (experimental), running BlissOS in QEMU."
---

**Android** for Batocera runs [BlissOS](https://sourceforge.net/projects/blissos-x86/) (Android for PCs) in a virtual machine. The add-on is the **Android 5.6.2 package by DRL Edition** ([DRLEdition19/DRLEdition_Interface](https://github.com/DRLEdition19/DRLEdition_Interface)), which brings its own launcher, QEMU and AntiMicroX for controller input.

:::caution
This add-on is **experimental**. Expect bugs, and expect controller mapping to need tweaking.
:::

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **Android** → **Install**.
3. Pick the Android version when asked:
   - **BlissOS 16 Generic** (recommended for most hardware)
   - **BlissOS 16 GO** (for low-end hardware)

   If you don't choose, the Generic version is used.
4. The installer downloads the BlissOS ISO from SourceForge (a large download) and the DRL package, then adds Android to **Ports**.

If a BlissOS ISO is already there from an earlier install, the installer asks whether to keep it or download a new one.

**Architecture:** x86_64 only.

## 🎮 How to use
- Launch **Android** from the **Ports** system in EmulationStation.
- The package also adds desktop entries (Android, its configuration tool and a remover) to the F1 **Applications** menu.
- Controller input goes through AntiMicroX. The package's default mapping (player 1):

| Button | Action |
|---|---|
| D-pad | Navigate |
| Left stick | Move the mouse pointer |
| LB / L1 | Left mouse click |
| RB / R1 | Right mouse click |
| B | Enter |
| Y | Space |
| A | Tab |
| Start | F4 |
| Select | Alt |
| L3 | Release the mouse pointer in windowed mode (Ctrl+Alt+G) |
| R3 | Toggle fullscreen / windowed (Ctrl+Alt+F) |

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/add-ons/android-bua/` | Launcher binaries and libraries (`bin/`, `lib/`) |
| `/userdata/system/configs/bat-drl/Android/` | BlissOS ISO (`Android.iso`), QEMU, icons, pad profile |
| `/userdata/system/configs/bat-drl/AntiMicroX/` | AntiMicroX (controller to keyboard/mouse) |
| `/userdata/system/configs/android/` | Desktop entries, restored at every boot from `custom.sh` |
| `/userdata/Android/` | Shared folder for files to exchange with Android (created on first run) |
| `/userdata/roms/ports/Android.sh` | Ports launcher |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Android**. It removes:
- the add-on folder and the links it made in `/usr/bin` and `/usr/lib`
- the BlissOS ISO, QEMU and the rest of `bat-drl/Android`
- the Ports launcher, its images and gamelist entry
- the desktop entries, their restore script and the `custom.sh` line

**AntiMicroX** is removed too, but if another add-on still uses it you're asked first (LB+RB in the BUA app answers yes without asking). `/userdata/Android` is only removed when empty, so files you put there are kept.
