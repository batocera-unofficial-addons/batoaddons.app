---
title: "WayVNC Headless"
description: "WayVNC for headless systems (Wayland)."
---

**WayVNC Headless** runs [WayVNC](https://github.com/any1/wayvnc) on top of its own **headless sway** session. Instead of mirroring the screen, it gives you a virtual Wayland display that you reach only over VNC, which is useful for a Batocera box with no monitor attached. For mirroring the real screen, use [WayVNC](/docs/dev-tools/wayvnc/).

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Developer Tools** → **WayVNC Headless** → **Install**.

Available on **x86_64 and ARM64 (aarch64)**.

It uses the same WayVNC build as **WayVNC**. No monitor or running Wayland session is needed, only `sway`, which Batocera's Wayland builds ship. On a build without sway (X11), the installer offers x11vnc instead. It then installs and starts the `wayvnc_headless` service.

## 🎮 How to use
- The service starts `sway` with `WLR_BACKENDS=headless`, waits for its Wayland socket, then runs WayVNC on **port 5900** (`0.0.0.0`).
- Connect from any VNC client to `<batocera-ip>:5900`.
- If WayVNC or sway exits, the service starts them again.

```bash
batocera-services stop wayvnc_headless
batocera-services start wayvnc_headless
```

:::caution
No VNC password is set. Only use it on a trusted network.
:::

The service only stops the headless sway it started itself (its PID is kept in `/tmp/wayvnc_headless_sway.pid`), so a desktop sway session on the same machine keeps running.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/wayvnc/` | WayVNC binaries and libraries (shared with WayVNC) |
| `/userdata/system/services/wayvnc_headless` | Service script |
| `/userdata/system/logs/wayvnc_headless.log` | Service log |
| `/tmp/sway_headless.log` | Log of the headless sway session |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **WayVNC Headless**. This stops and disables the service (and its headless sway), and removes the service script and its logs. `/userdata/system/add-ons/wayvnc` is deleted too, unless [WayVNC](/docs/dev-tools/wayvnc/) is installed: it uses the same binaries, so they are kept for it.

## 🛠️ Troubleshooting
- If sway does not start, its output is copied into `/userdata/system/logs/wayvnc_headless.log`.
