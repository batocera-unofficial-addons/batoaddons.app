---
title: "Desktop (Docker)"
description: "Full Linux desktop in a Docker container, opened from Ports. Requires Docker."
---

![Desktop](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/main/desktop/extra/desktop-logo.png)

**Desktop (Docker)** runs a full Linux desktop inside a [linuxserver.io Webtop](https://docs.linuxserver.io/images/docker-webtop/) container and shows it on Batocera through a small Desktop app in **Ports**. You pick the base distro and desktop environment during install. The desktop is also reachable from a browser on other devices.

In BUA this add-on is listed as **Desktop** on x86_64 and as **Desktop (Docker)** on ARM64. Both run the same installer.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **Desktop** (x86_64) or **Desktop (Docker)** (ARM64) → **Install**.
3. Choose a **base distro**: Alpine, Ubuntu, Fedora, Arch or Debian.
4. Choose a **desktop environment**: XFCE, KDE, MATE, i3, Openbox or IceWM.

Available on **x86_64 and ARM64 (aarch64)**.

What the installer does:
- Installs the BUA base dependencies if the `symlink_manager` service is missing.
- If Docker is not found, it downloads `batocera-containers` (Docker and Podman), adds it to `/userdata/system/custom.sh`, starts it, installs **Portainer** and enables the `docker` service.
- Sets the container's shared memory from your RAM (1 GB up to 8 GB).
- Pulls the matching `lscr.io/linuxserver/webtop` image (removing other Webtop images) and starts it as the container `desktop`.
- Downloads the Desktop AppImage and creates the Ports entry.

:::caution
Alpine does not support NVIDIA GPU passthrough. The installer warns you if you pick it.
:::

## 🎮 How to use
- Launch **Desktop** from **Ports**. It opens the desktop at `http://127.0.0.1:3000`.
- From another device, open `https://<batocera-ip>:3001` in a browser and accept the self-signed certificate warning.
- The container's home (`/config`) is your whole `/userdata` folder, so ROMs, saves and BIOS files are visible inside the desktop.
- The container has access to the GPU (`/dev/dri`), USB devices and sound, and restarts automatically unless you stop it.

Controller mapping (from `BatoDesktop.sh.keys`):

| Button | Action |
|--------|--------|
| D-pad / left stick | Arrow keys |
| B / Start | Enter |
| A / Select | Esc |
| Right stick | Mouse pointer |
| R3 | Left click |
| L2 / R2 (or L1 / R1) | Volume down / up |
| Hotkey + Start | Alt+F4 (close) |

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/desktop/Desktop.AppImage` | Desktop viewer app |
| `/userdata/roms/ports/BatoDesktop.sh` | Ports launcher |
| `/userdata/roms/ports/BatoDesktop.sh.keys` | Controller mapping |
| `/userdata/system/batocera-containers/` | Docker/Podman runtime (only if Docker was installed by this add-on) |
| `/userdata/system/services/docker` | Docker service |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Desktop** / **Desktop (Docker)**. This stops and removes the `desktop` container and deletes the Ports launcher, keys, images and `/userdata/system/add-ons/desktop`.

Docker itself, Portainer and the downloaded Webtop image are kept.
