---
title: "iso2zar"
description: "GUI tool to convert Xbox and Xbox 360 .iso files directly into .zar format."
---

**iso2zar** is a desktop app that converts Xbox and Xbox 360 `.iso` disc images to ZArchive's `.zar` format. It comes from the same developer as chdress and npsget ([iso2zar.8101987.xyz](https://iso2zar.8101987.xyz/)).

:::note
iso2zar is maintained outside BUA. BUA runs the developer's own installer from `iso2zar.8101987.xyz`.
:::

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **iso2zar** → **Install**.
3. The installer downloads the package for your architecture, checks its SHA-256 checksum, and adds iso2zar to the F1 menu.

**Architecture:** x86_64 and ARM64 (aarch64).

## 🎮 How to use
- Open **iso2zar** from the F1 **Applications** menu, pick an Xbox or Xbox 360 `.iso` and convert it.
- `iso2zar` is also linked into `/userdata/system/bin` for use from a terminal.

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/.local/iso2zar/` | iso2zar, icon and menu entry |
| `/userdata/system/bin/iso2zar` | Link for the terminal |
| `/userdata/system/services/iso2zar_menu_entry` | Service that puts the F1 menu entry back at every boot |

The installer also adds `export PATH="$HOME/bin:$PATH"` to your shell profile if it isn't there.

## 🗑️ Uninstall
**Uninstall** in BUA stops and removes the `iso2zar_menu_entry` service, then deletes `/userdata/system/.local/iso2zar` and `/userdata/system/bin/iso2zar`. Files you converted are kept. (iso2zar has no uninstaller of its own, so BUA ships this one.)
