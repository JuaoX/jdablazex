# Deployment — Cloudflare Pages

Production is hosted for free on **Cloudflare Pages** and published at:

> **https://jdablazex.com** (Pages subdomain: **https://jdablazex.pages.dev**)

The Pages project name is `jdablazex` — the `jdablazex.pages.dev` subdomain is derived from it, so the project must be created with exactly that name (see step 2).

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
5. Verify `https://jdablazex.com` returns 200 and the hero, games, pricing and studio pages render in light and dark themes.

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
| `_redirects` | 301s from legacy Portuguese URLs, old flat `.html` routes and old game pages to the new directory routes |
| `robots.txt` | Crawl rules + sitemap reference |
| `sitemap.xml` | All public URLs (regenerate with `node scripts/generate-sitemap.cjs`) |
| `site.webmanifest` | PWA name/icons/theme colors |

## Routes

Every page is a directory with an `index.html`, so URLs have trailing slashes: `/apps/`, `/apps/beatx/`, `/studio/`, `/pricing/`, `/download/`, `/support/`, `/tutorials/`, `/faq/`, `/news/`, `/press-kit/`, `/wiki/`. Cloudflare Pages resolves these automatically and serves `404.html` for unknown paths.

## Custom domain

Cloudflare dashboard → Pages project `jdablazex` → *Custom domains* → *Set up a custom domain* → add `jdablazex.com` and `www.jdablazex.com`. Canonical URLs, `sitemap.xml` and Open Graph tags all point at `https://jdablazex.com`.

## Rollback

Dashboard → *Workers & Pages* → `jdablazex` → *Deployments* → pick the previous deployment → *Rollback*. The previous build is restored instantly; no git operation needed.
