---
title: "NetWatch"
description: "Shows which devices connect to Batocera, with on-screen alerts and a web dashboard."
---

**NetWatch** watches network connections to your Batocera machine and tells you who is connecting. It reads the kernel's connection tracking directly (plain Python, no extra tools), names devices by MAC, IP or Tailscale name, shows an on-screen banner when a new Sunshine game stream starts, and serves a web dashboard listing every device on your network that talks to the box.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **NetWatch** → **Install**.

Available on **x86_64 only**.

The installer copies NetWatch to `/userdata/system/add-ons/netwatch`, installs the `netwatch` service, and enables and starts it. At the end it prints the dashboard address for each network interface (LAN and Tailscale). **Running it again updates NetWatch** and keeps your `netwatch.conf` and `aliases.conf`.

## 🎮 How to use
- Open the dashboard in a browser: `http://<batocera-ip>:8686/`.
- New Sunshine streams are announced with an on-screen overlay (or an EmulationStation popup, see `--notify`).
- Give devices friendly names in `aliases.conf`, one per line as `<MAC or IP> = <name>`. Use the MAC for home devices and the IP for Tailscale devices. Changes are picked up within 30 seconds.

### ⚙️ Settings
Edit `NETWATCH_ARGS` in `netwatch.conf`, then run `/userdata/system/services/netwatch restart`. Useful options:

| Option | Meaning |
|--------|---------|
| `--overlay-scale 1.1` | Banner size |
| `--overlay-style outline\|solid` | Outlined text or a dark box |
| `--overlay-duration 5` | Seconds on screen |
| `--notify overlay\|es\|print` | How a new stream is announced |
| `--web-port 8686` | Dashboard port (`0` turns it off) |
| `--web-bind 0.0.0.0` | Interface to serve on; use your Tailscale IP to keep it off the LAN |
| `--web-auth user:password` | Require a login for the dashboard |
| `--subnet-router <ip>` | A subnet router that auto-detection misses |
| `--show-gateway` | Also show your router's own DNS/UPnP traffic |

:::caution
The dashboard lists the devices on your network. Don't expose its port to the internet.
:::

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/netwatch/` | `netwatch.py`, `overlay.py`, `dashboard.html` |
| `/userdata/system/add-ons/netwatch/netwatch.conf` | Settings |
| `/userdata/system/add-ons/netwatch/aliases.conf` | Device names |
| `/userdata/system/services/netwatch` | Service |
| `/userdata/system/logs/netwatch.log` | Log (rotated at 1 MB) |
| `/userdata/system/logs/netwatch-service.log` | Service log (restarts, start-up errors) |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **NetWatch**. This stops and disables the service and removes it, the add-on folder (including your settings and aliases) and all NetWatch logs, even ones moved elsewhere in `netwatch.conf`.

## 🛠️ Troubleshooting
- Nothing shows up: check `/userdata/system/logs/netwatch-service.log` for start-up errors, then `netwatch.log`.
