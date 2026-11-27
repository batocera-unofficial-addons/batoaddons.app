---
title: "Java Runtime"
description: "Adds Java support for running desktop games and Java-based tools."
---

![Java Runtime](https://media.geeksforgeeks.org/wp-content/uploads/20230515231334/Java-JRE-2-768.webp)

**Java Runtime** is essential for running Java-based applications and games on Batocera. It provides the necessary environment to execute **JAR files** and supports Java-dependent software.

## 📥 Installation
Java Runtime can be installed via **Batocera Unofficial Add-Ons (BUA)**. To install:
1. Open **Batocera Unofficial Add-Ons** from the Ports menu.
2. Browse the available add-ons and locate **Java Runtime**.
3. Select **Install** and wait for the installation to complete.
4. Once installed, Java Runtime will be available for Java-based applications.

## 🎮 How to Use
1. Ensure that **Java Runtime** is installed and enabled.
2. Place Java `.jar` files in `/userdata/roms/j2me` for Java games.
3. For standalone Java applications, run them via terminal using:
   ```sh
   java -jar /path/to/your/application.jar
   ```
4. Java-based applications will now function properly within Batocera.

## ⚙️ Configuration
- **Java Version**: Supports multiple Java versions (check with `java -version`).
- **Memory Allocation**: Adjust Java heap size for better performance.
- **Environment Variables**: Configure additional Java options using `JAVA_OPTS`.

## 🛠️ Troubleshooting
| Issue | Solution |
|-------|---------|
| Java application not running | Ensure the `.jar` file is compatible and correctly placed. |
| "Java not found" error | Reinstall Java Runtime or check `java -version`. |
| Performance issues | Allocate more memory using `-Xmx` parameter. |
| Sound or graphics issues | Ensure correct Java libraries are installed. |

---
