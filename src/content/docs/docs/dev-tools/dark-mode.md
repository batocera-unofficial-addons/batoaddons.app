---
title: "Dark Mode"
description: "Toggle dark mode for the F1 file manager."
---

**Dark Mode** switches the Batocera **F1 file manager** (and other GTK apps started through its launcher) to the **Adwaita-dark** GTK theme. It is installed as a Batocera service, so you turn it on and off from the services menu.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Developer Tools** → **Dark Mode** → **Install**.

Available on **x86_64 and ARM64 (aarch64)**.

The installer downloads the Adwaita-dark theme and the `dark_mode` service script. It does not enable the service for you.

## 🎮 How to use
1. Go to **Main Menu → System Settings → Services**.
2. Enable **dark_mode**.
3. Press **F1** to open the file manager in the dark theme.

What the service does:
- **start**: copies the theme to `/usr/share/themes/Adwaita-dark` if it is not there yet, and adds `export GTK_THEME=Adwaita-dark` to `/usr/bin/filemanagerlauncher`.
- **stop**: removes that line again, so the file manager goes back to the default theme.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/darkmode/Adwaita-dark/` | Theme files |
| `/userdata/system/services/dark_mode` | Service script |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Dark Mode**. This removes `/userdata/system/add-ons/darkmode` and the `dark_mode` service script.

:::tip
Disable the service before uninstalling so the theme line is taken out of the file manager launcher. Otherwise it stays until the next reboot, because `/usr` changes are not kept unless you save an overlay.
:::
