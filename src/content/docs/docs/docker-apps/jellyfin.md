---
title: "Jellyfin"
description: "Free and open-source media server with rich features and active development."
---

![Jellyfin Logo](https://jellyfin.org/assets/images/10.8-home-4a73a92bf90d1eeffa5081201ca9c7bb.png)

**Jellyfin** is a free and open-source media server that lets you stream your movies, TV shows, music, and more across your network. It’s a great alternative to Plex or Emby, and it runs entirely on your Batocera system without requiring any external accounts.

## 📥 Installation
Jellyfin is available via the **Docker Menu** in **Batocera Unofficial Add-Ons (BUA)**:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Open the **Docker Menu**.
3. Select **Jellyfin** and press **Install**.
4. The container will automatically launch after installation.

## 🌐 Access
- Jellyfin uses a **dynamically assigned port**, starting from `8096`.
- The actual port will be displayed at the end of installation.
- Access the Jellyfin dashboard by visiting:  
  `http://batocera.local:<assigned-port>`  
  *(replace `<assigned-port>` with the one shown during install)*

## 🎬 Features
- Stream media from local storage to any device.
- Fully web-based interface with mobile and TV support.
- Multiple user profiles and parental controls.
- Metadata scraping, subtitles, transcoding, and more.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Media not showing | Check library folder paths and permissions. |
| Slow performance | Use wired network and consider enabling hardware acceleration in Jellyfin settings. |
| Can’t access UI | Verify assigned port and check Docker container status. |
| Playback issues | Adjust transcoding settings or ensure supported formats. |
