---
name: publish-assets
description: Publish static files (images, icons, fonts, PDFs) from another Digifiers repository to assets.digifiers.be through this repository. Use when a repo needs a public, cacheable URL for a file — email signatures, newsletters, Odoo modules, embeds — or asks where to host an asset.
---

# Publishing assets to assets.digifiers.be

This repository is the public asset host of Digifiers. Everything under `public/`
is deployed by Cloudflare Pages to `https://assets.digifiers.be/` (the path under
`public/` is the URL path) and served from Cloudflare's CDN with a one-year,
`immutable` cache. No application server is involved, so the URLs are safe to put
in emails, signatures and other places that are fetched by many clients.

## The rules

1. **Never change a published file.** Do not modify, overwrite, rename, move or
   delete anything that is already under `public/`. Old emails, signatures and
   documents point at those URLs and caches keep them for a year. CI
   (`scripts/check-immutable.mjs`) rejects any change that is not an addition.
2. **Every repository publishes in its own folder**, named after the repository:
   `public/<repo-name>/…` (for example `public/digifiers-dash/`). Never write into
   another repository's folder. The folders at the root that predate this rule
   (`newsletter/`, `odoo-module/`) are frozen: do not add to them.
3. **A new version gets a new path.** To change an asset, add it next to the old
   one under a new version folder (`…/email-signature/v2/` → `…/v3/`) and point
   the consumer at it. The old version stays.
4. **Only public files.** Everything here is world-readable and the repository is
   public: no customer data, no personal data beyond what the asset itself shows
   publicly, no credentials, no drafts.
5. **Ship final, optimised files.** Export at the size used (2× or 3× for retina),
   compressed, with lowercase kebab-case names and a real extension. There is no
   build step.

## Steps

1. Clone `https://github.com/digifiers/digifiers-assets` (or pull `main`).
2. Create a branch, add the files under `public/<repo-name>/<purpose>/<version>/`.
3. Run `node scripts/check-immutable.mjs origin/main`: it must print `OK`.
4. Commit and open a pull request. The Cloudflare Pages preview on the pull
   request shows the files; after merge they are live at
   `https://assets.digifiers.be/<repo-name>/<purpose>/<version>/<file>`.
5. In the consuming repository, reference that absolute URL and keep the source
   (or the script that generates the files) there, so the asset can be rebuilt
   into a new version later.

## Configuration

`public/_headers` sets CORS and caching for all files; it is the only file under
`public/` that may change, and only by a deliberate decision in this repository.
`assets.digifiers.com` is a legacy name for the same Pages project; use
`assets.digifiers.be` in new references. `netlify.toml` is left from the former
Netlify site and goes once that site is deleted.
