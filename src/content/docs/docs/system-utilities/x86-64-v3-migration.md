---
title: "x86-64-v3 Migration"
description: "Move from the x86_64 image (Xorg) to x86-64-v3 (Wayland) and keep custom setups working: scan, back up, update, integrate."
---

**x86-64-v3 Migration** helps you move a Batocera PC from the **x86_64** image (Xorg) to the **x86-64-v3** image (Wayland/labwc) without breaking your custom setup. It installs [batocera-wayland-v3-migrate](https://github.com/klova5/batocera-wayland-v3-migrate) by klova5 from its latest release, then walks you through the steps: **scan → back up → update → integrate**.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **x86-64-v3 Migration** → **Install**.

Available on **x86_64 only**. The script must run as root, and it stops on any board other than `x86_64` or `x86-64-v3` (read from `/boot/boot/batocera.board`). If GitHub cannot be reached it falls back to release `v2.1.0`.

## 🎮 How to use
Run it **once before** the update and **once after**. Each time, it shows your board and the next step and asks before doing anything. Every file it changes is backed up first.

1. **On x86_64 (before the update):** it **scans** for everything the update affects, **backs it up** (plus the boot partition for rollback, about 5 GB on `/userdata`), then **prepares** for the update. The scan can take a few minutes.
2. Start the **x86-64-v3** upgrade from Batocera's **updates** menu and reboot when asked.
3. **On x86-64-v3 (after the update):** run the add-on again to **integrate**. It puts back what the update affected (hooks, Xwayland access, services, overlay files, display output) and installs a launch watchdog and rescue combo. Integrate is safe to run again later.

It also adds **Ports → V3 Migration**, a controller menu for every step that can cancel a step and put back what it changed.

Advanced (SSH): `python3 /userdata/system/add-ons/v3-migrate/batocera_v3_migrate.py --help`

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/v3-migrate/batocera_v3_migrate.py` | The migration tool |
| `/userdata/system/v3-migration/` | Backups and state (`state.json`) |
| `/userdata/roms/ports/V3 Migration.sh` | Ports menu |
| `/userdata/system/logs/v3-migrate.log` | Log |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **x86-64-v3 Migration**. This removes the tool and its Ports entry. The fixes it installed (hook guard, Xwayland access, launch watchdog) **stay active**, because the system relies on them on x86-64-v3, and your backups stay in `/userdata/system/v3-migration`.

## 🛠️ Troubleshooting
- Each run appends to `/userdata/system/logs/v3-migrate.log`. If a step stops with an error, nothing after the problem is changed; the last lines are shown in the result dialog.
