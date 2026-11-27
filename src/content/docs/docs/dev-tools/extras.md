---
title: "Extras"
description: "Experimental tools for motion controls, touch input, and custom system scripts."
---

**Extras** is an experimental suite that expands Batocera’s input and system capabilities. It introduces motion support for a wide range of controllers, touch input (both local and remote), and utility scripts for advanced users. It’s ideal for tinkerers who want to push Batocera’s limits.

> 📎 [View Official GitHub Repository](https://github.com/git-developer/batocera-extra/blob/main/README.adoc)

## 📥 Installation
Extras can be installed directly through **Batocera Unofficial Add-Ons (BUA)**:
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to the **Developer Tools** section.
3. Select **Extras** and press **Install**.
4. The script will handle everything automatically.

## 🕹️ Features
- **Motion Support**:
  - Nintendo Switch Joy-Cons and Pro Controller
  - Sony DualShock/DualSense
  - Steam Controller
  - Wiimotes and more
- **Touch Support**:
  - Local touchscreen input (where supported)
  - Remote touch input via smartphones
- **Utilities**:
  - `extra-services` – Manage enabled components
  - `read-temperatures` – View system thermal data
  - `squash-mount` – Mount squashfs-compressed ROMs
  - `system-summary` – Quickly view system specs
  - `on-game-condition` – Trigger scripts during gameplay

## ⚙️ Configuration
After installation, configuration files and services are located in:
`/userdata/extra/`
From here, you can enable/disable services, modify scripts, or inspect logs.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Features not working | Ensure you're using a supported controller or device. Reboot Batocera after install. |
| Touch input not detected | Check device compatibility or try remote input via smartphone. |
| Services not auto-starting | Use `extra-services` script to manually start or debug modules. |
| System behaving oddly | Disable Extras from the BUA menu and restart to test stability. |

---

*Extras is an experimental project. Expect bugs, and consult the [official README](https://github.com/git-developer/batocera-extra/blob/main/README.adoc) for advanced usage and updates.*
