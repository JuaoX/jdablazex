<p align="center">
  <a href="https://jdablazex.com">
    <img alt="J. DablazeX" src="assets/logo/jd-tile-512.png" width="112" height="112">
  </a>
</p>

<h1 align="center">J. DablazeX</h1>

<p align="center"><strong>Interactive games for TikTok LIVE.</strong><br>
Eighteen live games and one desktop control room, built for creators who go live every night.</p>

<p align="center">
  <a href="https://jdablazex.com"><img src="https://img.shields.io/website?url=https%3A%2F%2Fjdablazex.com&label=jdablazex.com&logo=cloudflare&logoColor=white&color=brightgreen" alt="Live site"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/HTML5-%23E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
</p>

J. DablazeX builds **Live Studio**, a desktop control room that connects TikTok LIVE to eighteen interactive games. Gifts, likes, comments and follows become moves in transparent 1080p overlays for OBS and TikTok Live Studio. The audience needs no install.

## Live games (18)

BeatX · GiftX · SpinX · QuizX · BattleX · RaceX · TapX · GoalX · EmojiX · FlipX · SmashX · DuelX · LuckyX · ArenaX · MazeX · DropX · WordX · Live Anything

Free to start on Windows. Paid plans run from $15/mo (Pro, yearly) to $79/mo (Agency, yearly). See [pricing](pricing/index.html).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — wordmark hero, orbit icons, live games, lineup, principles, studio |
| `/apps/` | All eighteen live games |
| `/apps/<slug>/` | One page per game: highlights, screenshots, setup, family |
| `/studio/` | Live Studio product tour |
| `/pricing/` | Plans: Starter, Pro, Max, Agency + credit packs |
| `/download/` | Windows installer, requirements, quick start |
| `/tutorials/` | Filterable video walkthroughs with modal player |
| `/wiki/` | Searchable documentation |
| `/faq/` | Frequently asked questions |
| `/news/` | Release notes and community updates |
| `/press-kit/` | Logos, game icons, colors, typography, boilerplate |
| `/support/` | Support channels |
| `404.html` | Not found page |

## Stack

Static site — semantic HTML5, a compiled design-system CSS layer, a custom CSS layer, and vanilla JavaScript. No framework and no runtime build step. Hosted on Cloudflare Pages.

## Structure

```text
index.html · 404.html · robots.txt · sitemap.xml · site.webmanifest · _redirects · _headers
apps/          18 game detail pages + index
studio/ pricing/ download/ support/ tutorials/ faq/ news/ press-kit/ wiki/
assets/        css/ · js/ · fonts/ · images/apps/<slug>/ · logo/
scripts/       generate-sitemap.cjs · verify-links.cjs · site/ (page generators + data)
docs/          BRAND.md · DEPLOYMENT.md
```

## Run locally

```bash
git clone https://github.com/jdablazex/jdablazex.git
cd jdablazex
npx serve .        # or: python -m http.server 8080
```

Site routes use absolute root paths (`/apps/`, `/assets/…`), so serve the repository root over HTTP rather than opening files directly.

## Edit and regenerate

All pages are generated from data in `scripts/site/`:

| Script | Writes |
|--------|--------|
| `node scripts/site/gen-home.cjs` | `index.html` |
| `node scripts/site/gen-apps.cjs` | `apps/index.html` + 18 × `apps/<slug>/index.html` |
| `node scripts/site/gen-pages.cjs` | `pricing/`, `support/`, `download/` |
| `node scripts/site/gen-content.cjs` | `tutorials/`, `faq/`, `news/`, `press-kit/`, `wiki/` |
| `node scripts/site/gen-studio.cjs` | `studio/`, `404.html` |
| `node scripts/generate-sitemap.cjs` | `sitemap.xml` |
| `node scripts/verify-links.cjs` | Validates links, assets, anchors, IDs, metadata |

Game names, colors, icons, copy, pricing and routes live in `scripts/site/data.cjs`; shared chrome (nav, footer, HUD rail, buttons) lives in `scripts/site/layout.cjs`.

## Deploy

Cloudflare Pages (`jdablazex` project), connected to `main` at **https://jdablazex.com** (`jdablazex.pages.dev` as the Pages subdomain). Push to `main` = production deploy. Details: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) — Conventional Commits, branches `<type>/<description>`, PRs to `main`. Security: [SECURITY.md](SECURITY.md). Conduct: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE) © 2026 J. DablazeX. Brand artwork in `assets/logo/` is a J. DablazeX trademark.

**Contact:** hello@jdablazex.com
