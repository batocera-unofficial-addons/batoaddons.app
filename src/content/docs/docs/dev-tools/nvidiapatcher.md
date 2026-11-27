---
title: "Nvidia Patcher"
description: "Automatically patches NVIDIA drivers for legacy or restricted GPU support."
---

![NVIDIA Logo](https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg)

**NVIDIAPatcher** is a system-level utility that automatically patches NVIDIA drivers to unlock support for certain restricted GPUs and kernel configurations. It’s useful for enabling legacy or consumer GPUs in Batocera without manual intervention.

## 📥 Installation
NVIDIAPatcher is available through **Batocera Unofficial Add-Ons (BUA)**. To install:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to the **Developer Tools** section.
3. Select **NVIDIAPatcher** and press **Install**.
4. The patch will be automatically applied during installation. No further steps are required.

## 🔧 Setup Instructions
1. Reboot Batocera after installation to finalize the patch.
2. Confirm that your GPU is now functioning as expected.
3. If needed, check the system logs for patching confirmation or errors.

## ⚙️ Configuration
- **Driver Version**: Ensure the appropriate NVIDIA driver is present before installation.
- **Persistence**: Reapply the patch after major Batocera updates if necessary.
- **Compatibility**: Intended for advanced users requiring legacy or modified GPU support.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| GPU not recognized | Ensure the patch was applied and your GPU is supported. |
| Display issues after reboot | Reinstall the default driver or use safe mode to recover. |
| Patch not effective | Try reinstalling NVIDIAPatcher or updating your driver first. |
| Reset after update | Reinstall NVIDIAPatcher after Batocera updates to reapply the patch. |
