---
title: "ps3i"
description: "Installer for PS3 .pkg games into RPCS3, with automatic shortcut creation."
---

**ps3i** installs PlayStation 3 `.pkg` packages and `.rap` licence files into RPCS3, Batocera's PS3 emulator, and creates the game shortcuts for you. It comes from the same developer as chdress, iso2zar and npsget.

:::note
ps3i is maintained outside BUA. BUA runs the developer's own installer from `ps3i.8101987.xyz`.
:::

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **ps3i** → **Install**.

**Architecture:** x86_64 only.

## 🎮 How to use
- **From the file manager (F1):** right-click a `.pkg` or `.rap` file and choose **Install to RPCS3**.
- **From the menu:** open **PS3 Installer** from the F1 **Applications** menu.
- **From a terminal:** `ps3i` is linked into `/userdata/system/bin`.

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/.local/ps3i/` | ps3i, icon and menu entries |
| `/userdata/system/bin/ps3i` | Link for the terminal |
| `/userdata/system/.local/share/file-manager/actions/install-rpcs3.desktop` | "Install to RPCS3" file manager action |
| `/userdata/system/services/ps3i_menu_entry` | Service that puts the F1 menu entry back at every boot |

The installer also adds `export PATH="$HOME/bin:$PATH"` to your shell profile if it isn't there.

## 🗑️ Uninstall
**Uninstall** in BUA stops and removes the `ps3i_menu_entry` service, then deletes `/userdata/system/.local/ps3i`, the `/userdata/system/bin/ps3i` link and the **Install to RPCS3** file manager action. RPCS3 and the PS3 games you installed are kept. (ps3i has no uninstaller of its own, so BUA ships this one.)
