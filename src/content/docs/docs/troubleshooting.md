---
title: "Troubleshooting"
description: "Common problems, error messages, and how to fix them."
sidebar:
  order: 3
---

Welcome to the **Troubleshooting Guide** for Batocera Unofficial Addons. This guide will help you diagnose and fix common issues when using the unofficial addons.

## Github Errors
Some regions—especially parts of South America—may hit strict GitHub rate limits due to shared IP ranges or unstable routing. When this happens, BUA installers or update scripts may show errors like:
```
API rate limit exceeded
HTTP 403: Forbidden
HTTP 429: Too Many Requests
```
[This Guide](/docs/github-429/) shows you how to raise your GitHub limit from 60 requests/hour → 5,000+ requests/hour, without changing any BUA scripts. Everything happens locally on your Batocera system.

## Checking Logs
The first step in troubleshooting is to check the logs provided at:
```
/userdata/system/logs
```
If there is no log available, proceed with manual debugging by launching the application via **Xterm** or **SSH** to get real-time output.

## Running Applications via SSH or Xterm
To manually run an application and view its output:
1. Open an **SSH** session or **Xterm**.
2. If the application is an **F1 Application**, navigate to its launcher script directory:
   ```sh
   cd /userdata/system/add-ons/<AppName>
   ```
   Then run the application using:
   ```sh
   ./Launcher
   ```
3. If the application is a standard port, navigate to the `ports` directory:
   ```sh
   cd /userdata/roms/ports
   ```
   Then run the application manually:
   ```sh
   ./<AppName>.sh
   ```
This will display any errors or logs directly in the terminal, helping identify issues with dependencies, permissions, or execution.

## Additional Debugging Steps
- Ensure the application script has the correct permissions:
  ```sh
  chmod +x /userdata/system/add-ons/<AppName>/Launcher
  ```
  or for ports:
  ```sh
  chmod +x /userdata/roms/ports/<AppName>.sh
  ```
- If the application crashes, check for missing dependencies or required libraries.
- Restart Batocera after making any changes to ensure they take effect.
 
## Need More Help?
If issues persist, visit the [GitHub Issues Page](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/issues) or join the community on the [Batocera Unofficial Add-Ons Discord](https://discord.gg/Uc9BVbDH9e).
