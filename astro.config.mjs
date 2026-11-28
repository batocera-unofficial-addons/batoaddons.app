// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";

const group = (label, folder) => ({ label, collapsed: true, autogenerate: { directory: `docs/${folder}` } });

export default defineConfig({
	site: "https://batoaddons.app",
	trailingSlash: "always",
	integrations: [
		starlight({
			title: "BUA Docs",
			description: "Guides for Batocera Unofficial Add-Ons: installing BUA and every add-on it offers.",
			logo: { src: "./src/assets/bua-badge.png", alt: "Batocera Unofficial Add-Ons" },
			favicon: "/favicon.ico",
			head: [
				{ tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
				{ tag: "meta", attrs: { property: "og:image", content: "https://batoaddons.app/og-image.png" } },
				{ tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
				{ tag: "meta", attrs: { property: "og:image:height", content: "630" } },
				{ tag: "meta", attrs: { property: "og:image:alt", content: "Batocera Unofficial Add-Ons: add-ons for Batocera Linux" } },
				{ tag: "meta", attrs: { name: "twitter:image", content: "https://batoaddons.app/og-image.png" } },
				{ tag: "meta", attrs: { name: "theme-color", content: "#25a9ff" } },
			],
			social: [
				{ icon: "github", label: "GitHub", href: "https://github.com/batocera-unofficial-addons/batocera-unofficial-addons" },
				{ icon: "discord", label: "Discord", href: "https://discord.gg/Uc9BVbDH9e" },
			],
			editLink: { baseUrl: "https://github.com/batocera-unofficial-addons/batoaddons.app/edit/main/" },
			customCss: ["./src/styles/docs.css"],
			components: {
				ThemeProvider: "./src/components/docs/ThemeProvider.astro",
				ThemeSelect: "./src/components/docs/ThemeSelect.astro",
			},
			lastUpdated: true,
			sidebar: [
				{
					label: "Start here",
					items: [
						{ label: "Overview", link: "/docs/" },
						"docs/installation",
						"docs/compatibility",
						"docs/troubleshooting",
						"docs/github-429",
					],
				},
				{
					label: "Add-ons",
					items: [
						group("Linux games", "games"),
						group("Windows freeware", "windows"),
						group("Game utilities", "game-utilities"),
						group("System utilities", "system-utilities"),
						group("Dev tools", "dev-tools"),
						group("Docker apps", "docker-apps"),
						"docs/all-add-ons",
					],
				},
				{ label: "Project", items: ["docs/community", "docs/contributing", "docs/readme"] },
			],
		}),
		sitemap(),
	],
});
