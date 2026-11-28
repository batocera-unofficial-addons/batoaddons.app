---
title: "Gamescope"
description: "Full-screen gaming compositor with scaling, upscaling filters, HDR and low-latency control."
---

**Gamescope** is Valve's micro-compositor for games: it runs a game in its own nested display and can scale it, upscale it with filters, limit its refresh rate and add HDR. This add-on adds Gamescope to Batocera and puts its options in EmulationStation's advanced settings. The package (Gamescope v42 build) was provided by Redemp/Rion and Spirit (RGS).

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **Gamescope** → **Install**.
3. The installer downloads and extracts the package, installs `gamescope_service` and enables and starts it.
4. **Reboot** Batocera so the service runs early at startup.

**Architecture:** x86_64 only.

:::caution
The package is built for **Batocera v42**: the service links its own copies of configgen's `emulatorlauncher.py` (under `python3.12`) and ES's `es_features.cfg` over Batocera's. On other Batocera versions those files may not match.
:::

## 🎮 How to use
Gamescope is off by default. Turn it on per system or per game in the advanced settings, under the **GAMESCOPE** submenu:

| Option | What it does |
|---|---|
| Gamescope Enable | Run the game inside Gamescope |
| Output Resolution | Resolution Gamescope outputs (default: current resolution) |
| Game Nested Resolution | Resolution the game renders at |
| Game Refresh Rate | Refresh rate for the game (default 60 Hz) |
| Gamescope Scaler / Filter / Sharpness | Upscaler type, filter and sharpness |
| Gamescope Windows Mode | Window mode (default bordered) |
| Gamescope ReShade Effect | A ReShade shader effect to apply |
| Gamescope HDR and HDR ITM options | HDR output, SDR content brightness, SDR→HDR inverse tone mapping |

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/gamescope/` | Gamescope binaries, libraries, patched configgen and ES files |
| `/userdata/system/gamescope.tar.gz` | Downloaded package |
| `/userdata/system/services/gamescope_service` | Service that links the files above into `/usr` at every boot |

The service links `gamescope`, `gamescopectl`, `gamescopereaper`, `gamescopestream`, `Xwayland`, Gamescope's libraries, its Vulkan layer and `steam.keys` / `windows.keys` into `/usr`. On NVIDIA systems it also links the NVIDIA GBM backend.

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Gamescope**. It stops and disables `gamescope_service`, removes the service file, `/userdata/system/gamescope` and the archive, and undoes the links in `/usr`: files Batocera ships (such as `emulatorlauncher.py` and `es_features.cfg`) get the stock copy back, other links are deleted.

**Reboot afterwards** to drop the Gamescope options from EmulationStation's menus and to restore library links other add-ons had in `/usr` (for example Sunshine's or the Switch add-on's).
