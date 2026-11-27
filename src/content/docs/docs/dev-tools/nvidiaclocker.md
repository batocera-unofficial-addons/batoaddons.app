---
title: "Nvidia Clocker"
description: "GPU clock tuning utility for NVIDIA cards — core, memory, and power limits."
---

![NVIDIA Logo](https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg)

**NVIDIAClocker** is a GPU tuning utility designed for NVIDIA graphics cards. It allows you to view and adjust GPU clock speeds, power limits, and thermal thresholds directly from within Batocera—ideal for performance tuning or underclocking in fanless builds.

## 📥 Installation
NVIDIAClocker is available through **Batocera Unofficial Add-Ons (BUA)**. To install:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to the **Developer Tools** section.
3. Select **NVIDIAClocker** and press **Install**.
4. Once installed, the tool will be available via the terminal for monitoring and configuration.

## 🔧 Setup Instructions
1. After installation, open a terminal (SSH or local).
2. Use the included script or commands to:
   - View current GPU clocks, fan speed, and power draw.
   - Apply new core/memory clocks or power limits.
3. Any changes are temporary and will reset on reboot unless automated via a startup script.

## ⚙️ Configuration
- **Core Clock**: Adjust GPU core frequency to improve performance or reduce heat.
- **Memory Clock**: Fine-tune VRAM speed for specific workloads.
- **Power Limit**: Set power draw ceiling for thermal management.
- **Fan Speed**: Monitor or manually override fan behavior (if supported).
- **Persistence Mode**: Optionally enable to maintain clocks across sessions.

:::caution
**Use with caution.** Overclocking or undervolting can cause instability or damage hardware if misconfigured.
:::

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Settings reset after reboot | Use a startup script to reapply your preferred settings. |
| Values not applying | Ensure NVIDIA drivers are loaded and compatible. Try reloading the driver. |
| Fan speed not changing | Some GPUs do not allow manual fan control via software. |
| Overheating or crashes | Restore default values and monitor temperatures. |
