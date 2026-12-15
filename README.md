# Digifiers assets

Public static files, served from Cloudflare's CDN:

- `https://assets.digifiers.be/<path>` — Cloudflare Pages, deployed from `public/` on `main`.
- `https://assets.digifiers.com/<path>` — legacy name, same Pages project (moved from Netlify on 2026-12-15).

| Folder | Owner |
|---|---|
| `public/digifiers-dash/` | [digifiers-dash](https://github.com/digifiers/digifiers-dash): email signature images |
| `public/newsletter/`, `public/odoo-module/` | Legacy, frozen |

Published files are never changed or removed; see [AGENTS.md](AGENTS.md) and the
`publish-assets` skill in `.claude/skills/` for how another repository adds its own.
