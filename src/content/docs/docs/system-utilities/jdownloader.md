---
title: "JDownloader"
description: "Download manager with a background service."
---

![JDownloader](https://upload.wikimedia.org/wikipedia/commons/f/f7/Jdownloader.png)

**[JDownloader](https://jdownloader.org/)** is a Java download manager for file hosts, video sites and link lists. This add-on installs JDownloader 2 together with its own Java runtime, an F1 Applications entry and a background service.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **JDownloader** → **Install**.

Available on **x86_64 only**.

The installer downloads **Microsoft OpenJDK 17** into `/userdata/system/add-ons/jdownloader/java` (used only by JDownloader), unpacks JDownloader to `/userdata/system/add-ons/jdownloader`, and creates, enables and starts the `jdownloader` service. When you install again, your JDownloader settings in `jd2/cfg` (accounts, My.JDownloader login, download list) are kept.

## 🎮 How to use
- Press **F1**, open **Applications** and start **JDownloader** for the full window.
- The `jdownloader` service runs JDownloader in the background at boot. Manage it with:

```bash
/userdata/system/services/jdownloader start|stop|restart|status
```

You can also toggle it in **System Settings → Services**.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/jdownloader/` | JDownloader (`jdownloader2`, `jdownloader2-background`, `jd2/`) |
| `/userdata/system/add-ons/jdownloader/jd2/cfg/` | JDownloader settings |
| `/userdata/system/add-ons/jdownloader/java/jdk-17*/` | Java runtime |
| `/userdata/system/add-ons/jdownloader/jd2/jd.log` | Background service output |
| `/userdata/system/Downloads/` | Default download folder |
| `/userdata/system/services/jdownloader` | Background service |
| `/userdata/system/configs/jdownloader/jdownloader.desktop` | Saved desktop entry, restored at boot via `custom.sh` |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **JDownloader**. The uninstaller stops and disables the `jdownloader` service, then removes:

- `/userdata/system/services/jdownloader`
- the F1 Applications entry, its saved copy and restore script in `/userdata/system/configs/jdownloader`, and the restore line in `custom.sh`
- `/userdata/system/add-ons/jdownloader`, including its Java runtime, except `jd2/cfg`

Kept: your settings in `/userdata/system/add-ons/jdownloader/jd2/cfg` (a reinstall picks them up again) and your downloads in `/userdata/system/Downloads`.

Older versions of this add-on put Java in `/userdata/system/java`. The uninstaller deletes the leftover `microsoft-jdk-17-linux-x64.tar.gz` download there but keeps the `jdk-17*` folder, in case something else uses it; delete it by hand if not.
