# Digifiers assets

Public static files for Digifiers, served by Cloudflare Pages at
`https://assets.digifiers.be/` from the `public/` folder.

Before adding anything, follow `.claude/skills/publish-assets/SKILL.md`. In short:

- Never modify, rename or delete a file under `public/`: published URLs are permanent.
- Each repository publishes under `public/<repo-name>/`, and only there.
- A changed asset is a new versioned path, not an overwrite.
- Only public material: this repository and every file in it are world-readable.

`node scripts/check-immutable.mjs origin/main` checks a branch; CI runs it on every
pull request and push to `main`.
