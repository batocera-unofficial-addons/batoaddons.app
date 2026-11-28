---
title: "Telegraf"
description: "Server agent for collecting and reporting metrics."
---

![Telegraf](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons/raw/main/telegraf/extra/telegraf-logo.png)

**[Telegraf](https://github.com/influxdata/telegraf)** is InfluxData's agent for collecting system metrics (CPU, memory, disks, temperatures and more) and sending them to a database such as InfluxDB, Prometheus or Graphite. This add-on installs the official Telegraf release as a Batocera service.

## 📥 Installation
1. Open **Batocera Unofficial Add-Ons** from the **Ports** menu.
2. Go to **System Utilities** → **Telegraf** → **Install**.

Available on **x86_64 and ARM64 (aarch64)**.

The installer looks up the latest version on GitHub, downloads the matching `linux_amd64` or `linux_arm64` build from `dl.influxdata.com`, and creates, enables and starts the `telegraf` service. If that version is already installed, it stops without changes.

From a terminal the installer also accepts:

| Option | Meaning |
|--------|---------|
| `--check-only` | Show installed and latest version, then exit |
| `--force` | Reinstall even if the latest version is installed |
| `--version=x.y.z` | Install a specific version |

## 🎮 How to use
1. Edit `/userdata/system/add-ons/telegraf/etc/telegraf/telegraf.conf` to set your inputs and outputs (for example the InfluxDB URL and token). Extra config files go in `telegraf.d/`.
2. Restart the service:

```bash
/userdata/system/services/telegraf restart
```

The untouched upstream config is kept as `telegraf.conf.default` for reference.

## 📁 Files
| Path | Purpose |
|------|---------|
| `/userdata/system/add-ons/telegraf/telegraf` | Telegraf binary |
| `/userdata/system/add-ons/telegraf/etc/telegraf/telegraf.conf` | Config |
| `/userdata/system/add-ons/telegraf/etc/telegraf/telegraf.d/` | Extra config files |
| `/userdata/system/services/telegraf` | Service |
| `/userdata/system/add-ons/telegraf/log/telegraf.log` | Telegraf output |
| `/userdata/system/logs/telegraf-install.log` | Install log |

Running the installer again (for an update) keeps your `telegraf.conf` and `telegraf.d/`; only `telegraf.conf.default` is replaced with the new release's default config.

## 🗑️ Uninstall
BUA menu → **Uninstall** → **Telegraf**. The uninstaller stops and disables the `telegraf` service, then removes the service script, the binary, `telegraf.conf.default`, the unit file and the `log` folder. Your configuration (`telegraf.conf` and anything in `telegraf.d/`) is kept in `/userdata/system/add-ons/telegraf/etc/telegraf`, and so is the install log.
