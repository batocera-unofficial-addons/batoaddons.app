---
title: "Switch"
description: "Wrapper for managing and launching Switch emulation environments."
---

![Nintendo Switch Emulation](https://i.ytimg.com/vi/EuxXEA-zbFE/maxresdefault.jpg)

**Nintendo Switch Emulation** on Batocera allows users to play Switch games using open-source emulators. The add-on provides compatibility with **Yuzu** and **Ryujinx**, the two leading Switch emulators.

## 📥 Installation
Nintendo Switch Emulation can be installed via **Batocera Unofficial Add-Ons (BUA)**. To install:
1. Open **Batocera Unofficial Add-Ons** from the Ports menu.
2. Browse the available add-ons and locate **Switch**.
3. Select **Install** and wait for the installation to complete.
4. Once installed, Switch emulators will be available in **F1 Applications**.

## 🎮 How to Use
1. After installation, navigate to **F1 Applications** in Batocera.
2. Launch either **Yuzu** or **Ryujinx** from the available applications.
3. Install **Nintendo Switch firmware and keys** in the appropriate directory:
   - Place firmware and keys in `/userdata/bios/switch`.
4. Install and manage games by placing them in `/userdata/roms/switch`.
5. Configure graphics and controls based on system performance.

## ⚙️ Configuration
- **Game Installation**: Place `.XCI` or `.NSP` game files in `/userdata/roms/switch`.
- **Controller Setup**: Supports Joy-Cons, Pro Controllers, and standard gamepads.
- **Graphics Settings**: Adjust resolution, rendering mode, and shaders.
- **Performance Tweaks**: Enable multicore support, Vulkan, and memory optimizations.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|---------|
| Emulator not launching | Ensure firmware and keys are correctly placed. |
| Games not appearing | Refresh the game list or verify file integrity. |
| Performance issues | Lower resolution, enable Vulkan, or adjust emulator settings. |
| Controller not working | Configure input settings in Yuzu/Ryujinx. |

---
