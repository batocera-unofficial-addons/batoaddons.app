---
title: "QEMU GA"
description: "QEMU guest agent for Batocera running inside a virtual machine."
---

**QEMU GA** installs the [QEMU Guest Agent](https://www.qemu.org/docs/master/interop/qemu-ga.html) (`qemu-ga`) on Batocera. When Batocera runs as a VM under QEMU/KVM (Proxmox, virt-manager, libvirt and so on), the guest agent lets the host see the VM's IP address, shut it down cleanly and run other guest commands.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **Developer Tools** → **QEMU GA** → **Install**.

Available on **x86_64 only**.

The installer extracts a prebuilt `qemu-ga` (with its `libnuma` and `liburing` libraries) to `/userdata/system/add-ons/qga`, creates the `qemu_ga` service, and waits up to 30 seconds for BUA to link `qemu-ga` into `/usr/bin`. It then enables and starts the service.

:::note
The VM needs a QEMU guest agent channel (virtio-serial) added in its host settings, or the agent has nothing to talk to.
:::

## 🎮 How to use
The agent runs in the background and starts on every boot. To control it manually:

```bash
batocera-services start qemu_ga
batocera-services stop qemu_ga
batocera-services restart qemu_ga
batocera-services status qemu_ga
```

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/qga/bin/qemu-ga` | Guest agent binary (linked to `/usr/bin/qemu-ga`) |
| `/userdata/system/add-ons/qga/lib/` | `libnuma.so.1`, `liburing.so.2` |
| `/userdata/system/add-ons/qga/qga.pid` | PID file while running |
| `/userdata/system/services/qemu_ga` | Service script |

## 🗑️ Uninstall
BUA menu → **Uninstall** → **QEMU GA**. This stops and disables the `qemu_ga` service, removes the service script, removes the `/usr` symlinks that point into the add-on, and deletes `/userdata/system/add-ons/qga`.
