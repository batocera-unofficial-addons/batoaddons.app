---
title: "Alpine XFCE"
description: "Lightweight Alpine Linux XFCE desktop environment designed for speed and simplicity."
---

![XFCE Logo](https://linuxiac.b-cdn.net/wp-content/uploads/2023/05/alpine-xfce-desktop.jpg)

**Alpine XFCE (Webtop)** provides a lightweight, fast, and minimal desktop environment using Alpine Linux and XFCE. It’s an ideal option for low-resource systems or users who prefer a simple, responsive Linux desktop accessible through a browser via noVNC.

## 📥 Installation
Alpine XFCE (Webtop) is available via the **Docker Menu** in **Batocera Unofficial Add-Ons (BUA)**:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Open the **Docker Menu**.
3. Select **Alpine XFCE (Webtop)** and press **Install**.
4. The container will run automatically after installation.

## 🌐 Access
- The desktop is available in your browser using a **dynamically assigned port**, starting from `3000`.
- The specific port number will appear in the terminal output or installation log.
- Open your browser and go to:  
  `http://batocera.local:<assigned-port>`  
  *(replace `<assigned-port>` with the actual port shown during install)*

## 🖥️ Features
- Lightweight XFCE desktop in a containerized Alpine Linux environment.
- Extremely low memory usage—great for older hardware.
- Basic tools included for web browsing, file management, and terminal access.
- Accessible through any modern web browser using noVNC.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Webtop not loading | Check assigned port in installation log. Make sure it's not blocked. |
| Sluggish UI | Close other containers or check system resources. |
| Screen doesn’t update | Refresh the browser tab or restart the container. |
| Forgot the port | Re-run the installer or check container logs for port info. |
