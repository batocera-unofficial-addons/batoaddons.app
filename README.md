# batoaddons.app

Website and docs for [Batocera Unofficial Add-Ons](https://github.com/batocera-unofficial-addons/batocera-unofficial-addons), built with Astro Starlight and served from Cloudflare Workers (static assets).

- Docs pages: `src/content/docs/docs/` (Markdown; `.mdx` where cards are used). Every page has an "Edit page" link to GitHub.
- Sidebar: `astro.config.mjs`. Add-on folders (`games/`, `windows/`, `game-utilities/`, `system-utilities/`, `dev-tools/`, `docker-apps/`) list their pages automatically; each folder's `index.mdx` is its overview.
- Pushing to `main` builds, deploys and posts changed docs pages to Discord (`.github/workflows/site.yml`).

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build
```

Repo secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `DOCS_DISCORD_WEBHOOK` (optional).

The docs were imported from the old Wiki.js (wiki.batoaddons.app), which now 301-redirects every old page here.
