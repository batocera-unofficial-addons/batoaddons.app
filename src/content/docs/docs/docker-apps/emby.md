---
title: "Emby"
description: "Personal media server with DLNA, transcoding, remote access, and library sync."
---

![Emby Logo](https://emby.media/resources/rokuhome1.jpg)

**Emby** is a personal media server that automatically organizes your media into a rich, streaming-friendly interface. It supports local playback, remote streaming, user profiles, DLNA devices, and hardware-accelerated transcoding—perfect for turning your Batocera system into a media powerhouse.

## 📥 Installation
Emby is available via the **Docker Menu** in **Batocera Unofficial Add-Ons (BUA)**:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Open the **Docker Menu**.
3. Select **Emby** and press **Install**.
4. The container will launch automatically after installation.

## 🌐 Access
- Emby uses a **dynamically assigned port**, starting from `8096`.
- The exact port will appear in the terminal at the end of the installation.
- Open your browser and go to:  
  `http://batocera.local:<assigned-port>`  
  *(replace `<assigned-port>` with the number shown during install)*

## 🎥 Features
- Stream and organize your media from anywhere.
- Supports live TV (with tuner) and DVR functionality.
- Hardware-accelerated video transcoding support.
- User profiles with access controls and rich metadata.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| No media showing | Double-check library paths and file permissions. |
| UI inaccessible | Confirm the port shown during install and ensure the container is running. |
| Poor streaming quality | Adjust streaming bitrate and enable hardware acceleration in Emby settings. |
| Playback buffering | Use a wired connection for better performance or reduce transcoding load. |
