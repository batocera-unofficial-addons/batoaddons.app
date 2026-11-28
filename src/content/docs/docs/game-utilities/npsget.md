---
title: "npsget"
description: "Helper to download games, DLCs, updates, themes and avatars from NoPayStation."
---

**npsget** is a Linux helper for downloading content from NoPayStation: games, DLCs, updates, themes and avatars. It has a GUI, a TUI and a command-line mode. It comes from the same developer as chdress and iso2zar ([npsget.8101987.xyz](https://npsget.8101987.xyz/)).

:::note
npsget is maintained outside BUA. BUA runs the developer's own installer from `npsget.8101987.xyz`.
:::

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **npsget** → **Install**.
3. The installer downloads the package for your architecture, checks its SHA-256 checksum, and adds npsget to the F1 menu.

**Architecture:** x86_64 and ARM64 (aarch64).

## 🎮 How to use
- Open **npsget** from the F1 **Applications** menu (starts the GUI).
- From a terminal: `npsget`, or `npsget-gui`, `npsget-tui` and `npsget-cli` for a specific mode. A man page (`man npsget`) is installed if `mandb` is available.

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/.local/npsget/` | npsget, icons, man page and menu entry |
| `/userdata/system/bin/npsget`, `npsget-cli`, `npsget-tui`, `npsget-gui` | Links for the terminal |
| `/userdata/system/services/npsget_menu_entry` | Service that puts the F1 menu entry back at every boot |

The installer also adds `export PATH="$HOME/bin:$PATH"` to your shell profile if it isn't there.

## 🗑️ Uninstall
**Uninstall** in BUA stops and removes the `npsget_menu_entry` service, then deletes `/userdata/system/.local/npsget` and the `npsget*` links in `/userdata/system/bin`. The games and files npsget downloaded are kept. (npsget has no uninstaller of its own, so BUA ships this one.)
