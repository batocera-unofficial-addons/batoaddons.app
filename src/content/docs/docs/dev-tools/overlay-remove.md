---
title: "Overlay Remove"
description: "Remove the Batocera boot overlay file from /boot/boot/overlay."
---

**Overlay Remove** deletes Batocera's boot overlay file, `/boot/boot/overlay`. The overlay holds changes made to Batocera's read-only system files (for example after `batocera-save-overlay`). Removing it returns the system files to the stock image on the next boot.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Developer Tools** → **Overlay Remove** → **Install**.

Available on **x86_64 and ARM64 (aarch64)**. The script must run as root, or it stops with an error.

## 🎮 How to use
"Installing" this add-on runs the removal at once. It:
1. Checks whether `/boot/boot/overlay` exists. If not, it reports "Nothing to do" and stops.
2. Remounts `/boot` read-write.
3. Deletes the overlay file and syncs.
4. Remounts `/boot` read-only.

**Reboot** afterwards for the change to take effect.

:::caution
A deleted overlay cannot be restored. Any system-file changes saved in it (patched files, extra drivers and so on) are lost. Back up `/boot/boot/overlay` first if you might need it.
:::

## 📁 Files
Nothing is installed. The only change is the removed `/boot/boot/overlay` file.

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Overlay Remove** only drops it from BUA's installed list. There are no files to remove and the old overlay is not brought back.
