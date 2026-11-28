---
title: "WayVNC"
description: "VNC server for remote access to Batocera on Wayland."
---

**WayVNC** is a VNC server for wlroots-based Wayland compositors ([upstream project](https://github.com/any1/wayvnc)). It lets you view and control Batocera's Wayland screen from another device. For Batocera builds that use X11, use [X11VNC](/docs/dev-tools/x11vnc/) instead.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Developer Tools** → **WayVNC** → **Install**.

Available on **x86_64 and ARM64 (aarch64)**.

The installer first checks for a Wayland socket in `/run/user/0`:
- If the system runs **X11**, it offers to install **x11vnc** instead.
- If no display server is found, it stops with an error.

On Wayland it extracts the WayVNC build for your architecture to `/userdata/system/add-ons/wayvnc`, installs the `wayvnc` service, and enables and starts it.

## 🎮 How to use
- The server listens on **port 5900** on all interfaces (`0.0.0.0`) and starts at every boot.
- Connect from a VNC client (TigerVNC, RealVNC and so on) to `<batocera-ip>:5900`.
- The service restarts WayVNC automatically if it exits.

```bash
batocera-services stop wayvnc
batocera-services start wayvnc
batocera-services status wayvnc
```

:::caution
No password is set. Anyone on your network can connect to port 5900, so only use it on a trusted network.
:::

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/wayvnc/bin/` | `wayvnc` and `wayvncctl` (shared with WayVNC Headless) |
| `/userdata/system/services/wayvnc` | Service script |
| `/userdata/system/logs/wayvnc.log` | Service log |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **WayVNC**. This stops and disables the service and removes the service script and its log. `/userdata/system/add-ons/wayvnc` is deleted too, unless [WayVNC Headless](/docs/dev-tools/wayvnc-headless/) is installed: it uses the same binaries, so they are kept for it.

## 🛠️ Troubleshooting
- Check `/userdata/system/logs/wayvnc.log`. The service logs "Waiting for /usr/bin/wayvnc to appear..." until BUA has linked the binary into `/usr/bin`.
