---
title: "chdress"
description: "GUI tool to convert disc images to and from CHD format."
---

**chdress** is a desktop app that converts optical discs, disc images and hard disk dumps to CHD (Compressed Hunks of Data) and extracts them back. It comes with **disclady**, a disc image analysis tool. Home page: [chdress.8101987.xyz](https://chdress.8101987.xyz/).

:::note
chdress is maintained outside BUA. BUA runs the developer's own installer from `chdress.8101987.xyz`.
:::

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Game Utilities** → **chdress** → **Install**.
3. The installer downloads the package for your architecture, checks its SHA-256 checksum, and adds chdress to the F1 menu.

**Architecture:** x86_64 and ARM64 (aarch64).

## 🎮 How to use
- Open **chdress** from the F1 **Applications** menu.
- Pick a file (`.cue`, `.ccd`, `.mds`, `.mdx`, `.nrg`, `.iso`, `.gdi`, `.img`, `.chd`) or drag and drop it, then convert to CHD or extract a CHD back. It can also read directly from an optical drive (`/dev/sr*`).
- `chdress` and `disclady` are also linked into `/userdata/system/bin` for use from a terminal.

## 📁 Files
| Path | Contents |
|---|---|
| `/userdata/system/.local/chdress/` | chdress, disclady, icon and menu entry |
| `/userdata/system/bin/chdress`, `/userdata/system/bin/disclady` | Links for the terminal |
| `/userdata/system/services/chdress_menu_entry` | Service that puts the F1 menu entry back at every boot |

The installer also adds `export PATH="$HOME/bin:$PATH"` to your shell profile if it isn't there.

## 🗑️ Uninstall
:::caution
The uninstall script BUA calls (`chdress.8101987.xyz/install_uninstall.sh`) returns 404 at the time of writing, so **Uninstall** may not work. To remove chdress by hand: run `batocera-services disable chdress_menu_entry`, then delete `/userdata/system/services/chdress_menu_entry`, `/userdata/system/.local/chdress` and the two links in `/userdata/system/bin`.
:::
