---
title: "Arr-In-One"
description: "Bundle of Radarr, Sonarr, Lidarr, Readarr, and Prowlarr in a unified container."
---

![Arr Logos](https://docs.elfhosted.com/images/screenshots/prowlarr.png)

**Arr-In-One** is an all-in-one Docker bundle that includes several popular media automation tools: **Radarr**, **Sonarr**, **Lidarr**, **Readarr**, and **Prowlarr**. These tools automate the downloading, organizing, and tracking of your movies, shows, books, and music.

## 📥 Installation
Arr-In-One is available via the **Docker Menu** in **Batocera Unofficial Add-Ons (BUA)**:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Open the **Docker Menu**.
3. Select **Arr-In-One** and press **Install**.
4. Each service will be assigned its own dynamically selected port starting from `3000`.

## 🌐 Access
Each service can be accessed through its individual web UI. After installation, you'll see terminal output listing the assigned ports:
- **Sonarr** – TV series management  
- **Radarr** – Movie management  
- **Lidarr** – Music management  
- **Readarr** – eBook/audiobook management  
- **Prowlarr** – Indexer management (for all the above)

Open your browser and go to:  
`http://batocera.local:<assigned-port>`  
*(Replace `<assigned-port>` with the port shown during installation for each service.)*

## 📚 Features
- Automatically track, grab, and organize media downloads.
- Integration with torrent and Usenet clients.
- Rich metadata fetching and renaming automation.
- Works seamlessly with Jellyfin and Emby.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Services not loading | Verify each assigned port and confirm the containers are running. |
| Downloads not working | Check integration with your downloader (qBittorrent, NZBGet, etc.). |
| Indexers not returning results | Confirm settings in Prowlarr and update indexer APIs. |
| Media not importing | Verify folder permissions and path mappings. |
