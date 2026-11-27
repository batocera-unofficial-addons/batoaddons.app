---
title: "Conty"
description: "Portable Arch Linux container environment with full desktop runtime support."
---

**Conty** is a portable containerized Linux environment based on Arch Linux, designed to run modern applications and games on systems like Batocera. It includes libraries and runtimes not normally available in Batocera, allowing broader compatibility with desktop software and tools.

🔗 [View the official Conty README on GitHub](https://github.com/Kron4ek/Conty/blob/master/README.md)

## 📥 Installation
Conty is available through **Batocera Unofficial Add-Ons (BUA)**. To install:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to the **Developer Tools** section.
3. Select **Conty** and press **Install**.
4. Once installed, Conty will be ready to use as a runtime layer for supported applications.

## 🔧 Setup Instructions
1. After installation, supported add-ons and launchers will automatically use Conty in the background when needed.
2. You do not need to manually run Conty—it's triggered automatically when launching compatible apps.
3. If you develop or run your own tools, you can integrate them with Conty by modifying launch scripts to use its runtime environment.

## ⚙️ Configuration
- **Environment Layer**: Provides access to a full Linux runtime with newer libraries.
- **Portable and Isolated**: Conty runs independently from the host OS, minimizing conflicts.
- **Shared GPU/Audio**: Integrates with the system's hardware for seamless performance.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| App fails to launch | Confirm that Conty is properly installed and updated. |
| Missing dependencies | Ensure the app is compatible with Conty or update Conty via BUA. |
| Poor performance | Use lightweight builds and ensure your hardware meets minimum specs. |
| Integration issues | Check if the app needs additional launch flags or script edits. |
