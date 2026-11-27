---
title: "Arch KDE"
description: "Arch Linux with a full KDE Plasma desktop accessible directly via your web browser."
---

![KDE Logo](https://www.debugpoint.com/wp-content/uploads/2022/12/KDE-Plasma-6-with-Arch-Linux.jpg)

**Arch KDE (Webtop)** provides a full Arch Linux desktop environment (KDE Plasma) accessible from any modern web browser. It runs in a container using noVNC and allows users to access a fully-featured Linux desktop without leaving Batocera.

## 📥 Installation
Arch KDE (Webtop) is available via the **Docker Menu** in **Batocera Unofficial Add-Ons (BUA)**:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Open the **Docker Menu**.
3. Select **Arch KDE (Webtop)** and press **Install**.
4. The container will run automatically after installation.

## 🌐 Access
- The web interface is accessible from your browser using a **dynamically assigned port** (starting from `3000`).
- The specific port number will be shown at the end of the installation process in the terminal or log output.
- Open your browser and go to:  
  `http://batocera.local:<assigned-port>`  
  *(replace `<assigned-port>` with the port number shown during installation)*

## 🖥️ Features
- Full KDE Plasma desktop environment.
- Preinstalled with basic apps and web browser.
- Access files, terminal, and system tools.
- Lightweight VNC-based interface through browser.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Desktop doesn't load | Refresh the browser or restart the container. |
| Unsure which port to use | Check the terminal or installation log for the assigned port number. |
| Poor performance | Use wired connection or increase container memory. |
| Login screen loops | Try clearing browser cache or restarting the container. |
