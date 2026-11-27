---
title: "Docker"
description: "Full Docker suite with Podman and Portainer for managing containers."
---

![Docker Logo](https://www.docker.com/wp-content/uploads/2022/03/Moby-logo.png)

The **Docker** add-on brings container support to Batocera through a bundled suite that includes **Docker**, **Podman**, and **Portainer**. This powerful toolkit enables users to run and manage lightweight, isolated containers for services, tools, and applications—all from within Batocera.

## 📥 Installation
The container suite is available through **Batocera Unofficial Add-Ons (BUA)**. To install:
1. Launch **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Navigate to the **Developer Tools** section.
3. Select **Docker** and press **Install**.
4. All components (Docker, Podman, and Portainer) will be installed together.

## 🔧 Setup Instructions
1. After installation, container services are ready to use via terminal or web interface.
2. Access **Portainer** through your browser:
   - Open your Batocera system’s IP in a browser using port `9443` (e.g., `http://batocera.local:9443`).
   - Create an admin account on first launch.
3. Use **Docker** or **Podman** via terminal to pull, run, and manage containers.

## ⚙️ Included Tools
- **Docker** – Industry-standard container engine.
- **Podman** – Daemonless alternative to Docker, compatible with Docker CLI.
- **Portainer** – Web UI for managing Docker and Podman containers.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|----------|
| Portainer not loading | Ensure nothing is blocking port 9443 and the service is running. |
| Docker commands not found | Reboot after installation or open a new terminal session. |
| Containers not persisting | Containers run in memory unless configured to save data to a volume. |
