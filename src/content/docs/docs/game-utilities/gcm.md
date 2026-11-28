---
title: "Game Content Manager (GCM)"
description: "Developer preview: manage game updates and DLC (Switch, PS4 and more) from the game menu. Batocera 44, x86_64."
---

**Game Content Manager (GCM)** adds update and DLC management to Batocera's game menu ([klova5/Game-Content-Manager-GCM-for-Batocera](https://github.com/klova5/Game-Content-Manager-GCM-for-Batocera)). It finds, verifies, installs, enables and uninstalls updates and DLC for each game, from internal storage and external drives, without touching your original files.

GCM runs as its own build of Batocera's EmulationStation with the GCM menus added. The standard frontend stays installed and you can switch back at any time.

:::caution
GCM is a **developer preview**. It changes emulator content (and, for Switch 2, game files). Keep backups of anything you care about.
:::

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **Game Content Manager (GCM)** → **Install**.
3. The installer downloads the latest GCM release from GitHub, runs its device check, installs it and enables the `GCMV36` service.
4. **Reboot.** GCM starts after the next reboot (and at every boot).

**Architecture:** x86_64 only, **Batocera 44**. GCM's own check refuses other versions and architectures.

Installing again updates an existing GCM in place: only its program files are replaced, settings, state and game content are kept.

## 🎮 How to use
- On a game, open **Advanced Game Options** for its **Updates** and **DLC** pages (Detected / Available lists, Verify, Install, Enable, Uninstall).
- **Game Content Manager** in the main menu shows what GCM found, what needs work, and offers **Rescan Now**.

Supported, per the GCM project:

| System | Emulators |
|---|---|
| Nintendo Switch | Ryujinx, Citron and emulators sharing Citron's storage (e.g. Eden) |
| Nintendo Switch 2 | Lichii |
| PlayStation 4 | shadPS4 |
| Others | RPCS3, Cemu, Vita3K and more: update management (varies by system) |

**Switch frontends** from a terminal:

```bash
python3 /userdata/system/add-ons/game-content-manager/v36-permanent/gcm-frontend-switch.py v36   # GCM
python3 /userdata/system/add-ons/game-content-manager/v36-permanent/gcm-frontend-switch.py v34   # standard
```

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/add-ons/game-content-manager/` | GCM program files and the downloaded release |
| `/userdata/system/add-ons/game-content-manager/bua-version.json` | Installed version, for BUA's updater |
| `/userdata/system/game-content/` | GCM-managed copies of updates and DLC |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Game Content Manager (GCM)**. It runs GCM's own uninstaller (fetching the latest release for it if the downloaded one is gone), disables the `GCMV36` service and switches back to the standard frontend. Games, saves and emulator settings are kept.

## 🛠️ Troubleshooting
GCM writes its logs to `/userdata/system/logs/`:

| Log | Contents |
|---|---|
| `gcm-v36-debug.log` | Errors in GCM menus, crash details |
| `gcm-v36-permanent.log` | Frontend supervisor |
| `gcm-emulator-scan.txt` | What the emulator scanner found |
| `gcm-content-inspection.txt` | What the content inspector found |
