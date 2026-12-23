# Deployment — Cloudflare Pages

Production is hosted for free on **Cloudflare Pages** and published at:

> **https://jdablazex.pages.dev**

The Pages project name is `jdablazex` — the subdomain is derived from it, so the project must be created with exactly that name (see step 2). If `jdablazex.pages.dev` is ever taken at creation time, stop and ask the maintainer before picking another name.

## Option A — Git integration (recommended, zero secrets)

1. Push this repository to GitHub (`main` branch).
2. In the Cloudflare dashboard (<https://dash.cloudflare.com> → *Workers & Pages* → *Create* → *Pages* → *Connect to Git*), sign in **with GitHub** using the same account that owns this repository and authorize the `jdablazex` repo.
3. Create the project with these settings:

   | Setting | Value |
   |---------|-------|
   | Project name | `jdablazex` |
   | Production branch | `main` |
   | Framework preset | None |
   | Build command | *(leave empty)* |
   | Build output directory | `/` |

4. Deploy. Every push to `main` becomes a production deployment; branches/PRs get preview subdomains (`<branch>.jdablazex.pages.dev`).
5. Verify `https://jdablazex.pages.dev` returns 200 and the hero, catalog and plans render in light and dark themes.

## Option B — Wrangler CLI (same project, manual deploys)

```bash
npx wrangler login            # one-time, same Cloudflare account
npx wrangler pages project create jdablazex --production-branch main
npx wrangler pages deploy . --project-name jdablazex
```

`wrangler.toml` at the repository root already pins `name = "jdablazex"` and `pages_build_output_dir = "."`.

## Configuration in this repo

| File | Purpose |
|------|---------|
| `wrangler.toml` | Pages project name + output directory |
| `_headers` | Security headers (`nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`) and cache rules for `/assets/*` |
| `robots.txt` | Crawl rules + sitemap reference |
| `sitemap.xml` | All public URLs (update `lastmod` on release) |
| `site.webmanifest` | PWA name/icons/theme colors |

## Custom domain (optional, later)

If a proprietary domain is purchased later: Cloudflare dashboard → Pages project → *Custom domains* → *Set up a custom domain*, then point DNS as instructed. `jdablazex.pages.dev` keeps working meanwhile.

## Rollback

Dashboard → *Workers & Pages* → `jdablazex` → *Deployments* → pick the previous deployment → *Rollback*. The previous build is restored instantly; no git operation needed.
