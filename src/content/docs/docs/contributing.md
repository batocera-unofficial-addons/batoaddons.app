---
title: "Contributing"
description: "How to report issues, request features, or contribute code and content."
sidebar:
  order: 7
---

### Batocera Unofficial Addons Contribution Guidelines
Welcome to the **Batocera Unofficial Addons** project! We appreciate your interest in contributing. Whether you're fixing a bug, adding a new feature, or improving documentation, please follow these guidelines to ensure smooth collaboration.

---

## 📌 How to Contribute
There are multiple ways to contribute to this project:

- Reporting issues and suggesting improvements
- Submitting bug fixes and patches
- Adding new features and enhancements
- Improving documentation
- Testing and providing feedback

Before contributing, please read the following guidelines.

---

## 🐛 Reporting Issues
If you encounter a bug or issue, please **check existing issues** before submitting a new one.

When reporting an issue:
- Provide a **clear and descriptive title**.
- Include **steps to reproduce** the issue.
- Mention your **Batocera version** and hardware details.
- Attach **logs or screenshots** if applicable.

Issues should be submitted in the [GitHub Issues section](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/issues).

---

## 🛠️ Submitting Code Contributions
### 1️⃣ Fork and Clone the Repository
1. Fork the repository on GitHub.
2. Clone your fork:
   ```bash
   git clone https://github.com/batocera-unofficial-addons/batocera-unofficial-addons.git
   cd batocera-unofficial-addons
   ```

3. Create a new branch for your changes:
   ```bash
   git checkout -b feature-or-bugfix-name
   ```

### 2️⃣ Follow Coding Standards
- **Shell Scripts**: Use `shellcheck` to lint your scripts.
- **Python**: Follow PEP 8 guidelines.
- **JSON/XML/YAML**: Validate before submitting.
- Keep commits **small and meaningful**.
- Ensure **compatibility with multiple Batocera versions**.

### 3️⃣ Test Before Submitting
- Run the script or addon on Batocera to ensure it works.
- Use logs and debug messages for troubleshooting.
- If adding a new feature, write **clear documentation**.

### 4️⃣ Commit and Push
1. Commit with a meaningful message:
   ```bash
   git commit -m "Fix: Corrected install script for XYZ addon"
   ```
2. Push changes to your fork:
   ```bash
   git push origin feature-or-bugfix-name
   ```

### 5️⃣ Open a Pull Request
- Go to the **original repository** and click **New Pull Request**.
- Select your branch and describe your changes.
- Follow the **PR template** and provide necessary details.
- Wait for **code review and feedback**.

---

## ✨ Best Practices
- **Keep PRs small and focused**: Avoid combining multiple features or fixes in one pull request.
- **Write meaningful commit messages**: This helps maintainers understand changes quickly.
- **Use clear variable names** in scripts.
- **Comment your code**: Explain complex logic for better maintainability.
- **Stay updated**: Pull the latest changes before submitting new work.

---

## 📜 Licensing and Copyright
- By contributing, you agree to license your work under the same license as the project.
- Do **not** submit copyrighted content.
- If using third-party code, ensure proper attribution.

---

## ❓ Need Help?
If you're unsure about something, feel free to:
- Open a discussion in [GitHub Discussions](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/discussions).
- Ask in the [Batocera Unofficial Add-Ons Discord](https://discord.gg/Uc9BVbDH9e).

---

**Happy coding!** 🚀
