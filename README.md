<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo/jd-navbar-logo.png">
    <source media="(prefers-color-scheme: light)" srcset="assets/logo/jd-navbar-logo-black.png">
    <img alt="J. DablazeX" src="assets/logo/jd-navbar-logo.png" height="72">
  </picture>
</p>

<h1 align="center">J. DablazeX</h1>

<p align="center">
  <strong>Interactive games for TikTok LIVE.</strong><br>
  The chat comments, likes and sends gifts — and the whole live plays together.
</p>

<p align="center">
  <a href="https://jdablazex.pages.dev"><img src="https://img.shields.io/website?url=https%3A%2F%2Fjdablazex.pages.dev&label=Live%20site&logo=cloudflare&logoColor=white&color=brightgreen" alt="Live site"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/HTML5-%23E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
</p>

---

## Table of contents

- [About](#about)
- [Features](#features)
- [Games](#games)
- [Preview](#preview)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [Scripts](#scripts)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)
- [Contact](#contact)

## About

**J. DablazeX** is a catalog and storefront for interactive LIVE games built for TikTok. Creators install one app, pick a game and go live: every comment, like and gift becomes a move in the game through a transparent overlay compatible with OBS and TikTok LIVE Studio.

The website is a fast, dependency-free static site (HTML, CSS and vanilla JavaScript) designed with a strict editorial grid system — numbered sections, hairline rules, HUD-style labels and a ruler rail — and deployed for free on **Cloudflare Pages**.

> The interface language is **pt-BR** (Brazilian Portuguese), aimed at Brazilian creators.

## Features

- **18 playable formats** — rhythm, roulette, team battles, quizzes, draws and more (see [Games](#games))
- **Zero install for viewers** — the audience plays with native TikTok comments, likes and gifts
- **Transparent overlay** — ready for OBS and TikTok LIVE Studio
- **Editorial design system** — Archivo, Inter, Instrument Serif and Geist Mono; light and dark themes
- **Motion details** — orbiting game icons and letter-by-letter wordmark in the hero, canvas particles, scroll-reveal choreography, draw-on-scroll rules and ticks
- **Right-edge ruler rail** — draggable scroll ruler with section labels and edge blur
- **Snow fall** in the side gutters (respects `prefers-reduced-motion`)
- **Catalog filters and search**, per-game detail pages, pricing with monthly/yearly toggle, FAQ accordion, guides with video-modal UX and a Pix purchase modal
- **SEO-ready** — Open Graph tags, `sitemap.xml`, `robots.txt`, web app manifest and a styled `404.html`
- **No build step required to browse** — the generated HTML is committed; `scripts/build-site.cjs` regenerates everything

## Games

| # | Game | Category | From |
|---|------|----------|------|
| 01 | BeatX | Rhythm & music | R$ 29/mo |
| 02 | GiftX | Gifts & effects | R$ 19/mo |
| 03 | SpinX | Lucky roulette | R$ 19/mo |
| 04 | QuizX | Live quiz | R$ 24/mo |
| 05 | BattleX | Team duel | R$ 34/mo |
| 06 | RaceX | Comment race | R$ 24/mo |
| 07 | TapX | Quick-tap reflex | R$ 19/mo |
| 08 | GoalX | Live football | R$ 29/mo |
| 09 | EmojiX | Guess the emoji | R$ 19/mo |
| 10 | FlipX | Memory game | R$ 24/mo |
| 11 | SmashX | Block breaker | R$ 29/mo |
| 12 | DuelX | 1v1 duel | R$ 34/mo |
| 13 | LuckyX | Live draws | R$ 19/mo |
| 14 | ArenaX | Likes arena | R$ 29/mo |
| 15 | MazeX | Chat-guided maze | R$ 24/mo |
| 16 | DropX | Falling blocks | R$ 24/mo |
| 17 | WordX | Secret word | R$ 19/mo |
| 18 | Live Anything | Build your own game | R$ 49/mo |

## Preview

<p align="center">
  <img src="docs/images/hero-preview.png" alt="J. DablazeX homepage hero with orbiting game icons" width="920">
</p>

## Tech stack

| Layer | Technology |
|-------|------------|
| Markup | Semantic HTML5 |
| Styling | CSS custom properties + compiled utility layer (`design-system.css`) |
| Typography | Archivo (display), Inter (body), Instrument Serif, Geist Mono (HUD) |
| Behavior | Vanilla JavaScript (`assets/js/main.js`) — no framework, no bundler |
| Artwork | Generated SVG covers/icons (`assets/games/`), PNG brand assets (`assets/logo/`) |
| Hosting | Cloudflare Pages (free tier) |
| CI | GitHub Actions link/asset validation |

## Project structure

```text
.
├── index.html              # Home (hero, catalog highlights, principles, live, CTA)
├── jogos.html              # Full catalog with filters and search
├── jogos/                  # One detail page per game (18)
├── live.html               # J. DablazeX Live — the in-live stage
├── precos.html             # Plans and effect-credit packs
├── baixar.html             # App downloads (Windows, macOS, Linux, Web)
├── guias.html              # Step-by-step guides (tutorial modal)
├── suporte.html            # Support channels, FAQ and press kit
├── 404.html                # Styled not-found page
├── assets/
│   ├── css/                # design-system.css · jdablazex.css (site layer)
│   ├── js/                 # main.js (all interactions)
│   ├── fonts/              # Self-hosted variable fonts (woff2)
│   ├── games/              # Generated SVG icons and covers per game
│   └── logo/               # Brand assets (see docs/BRAND.md)
├── docs/
│   ├── BRAND.md            # Logo standards and file map
│   ├── DEPLOYMENT.md       # Cloudflare Pages runbook
│   └── images/             # README preview imagery
├── scripts/
│   ├── build-site.cjs      # Regenerates every page + game artwork
│   ├── verify-links.cjs    # CI check: broken links/assets, duplicate ids
│   ├── process-logos.cjs   # Rebuilds brand PNGs from the source artwork
│   └── capture-screenshot.cjs
├── .github/                # Issue/PR templates and CI workflow
├── _headers                # Cloudflare Pages response headers
├── robots.txt
├── sitemap.xml
├── site.webmanifest
└── wrangler.toml           # Cloudflare Pages project config
```

## Getting started

The site is plain static files — no installation needed:

```bash
# 1. Clone
git clone https://github.com/JuaoX/jdablazex.git
cd jdablazex

# 2. Open it (any static server works), e.g. with Node:
npx serve .

# …or simply open index.html in your browser.
```

To regenerate the pages after editing `scripts/build-site.cjs`:

```bash
node scripts/build-site.cjs
node scripts/verify-links.cjs   # same check CI runs
```

## Deployment

Production runs on **Cloudflare Pages** (free tier), connected to this GitHub repository:

- **Project name:** `jdablazex` → `https://jdablazex.pages.dev`
- **Framework preset:** None (static HTML)
- **Build command:** *(empty)*
- **Build output directory:** `/` (repository root)

Every push to `main` triggers a production deploy; every pull request and branch gets a preview URL. Full runbook: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Response headers and caching are declared in [`_headers`](_headers), and [`wrangler.toml`](wrangler.toml) pins the Pages project for CLI deploys (`npx wrangler pages deploy .`).

## Scripts

| Script | Description |
|--------|-------------|
| `node scripts/build-site.cjs` | Regenerate all HTML pages, the buy modal and the SVG game artwork |
| `node scripts/verify-links.cjs` | Validate internal links, asset paths and duplicate IDs (used by CI) |
| `node scripts/process-logos.cjs` | Rebuild `assets/logo/*` from the original brand artwork in `~/Downloads` (requires `pngjs`) |
| `node scripts/capture-screenshot.cjs` | Capture real-time Chrome screenshots via CDP for visual checks |

## Roadmap

- [ ] Connect a real checkout (Pix/card) per game and plan
- [ ] Publish real app installers on the download page
- [ ] Official TikTok handle and social links
- [ ] English (`en`) locale alongside pt-BR
- [ ] Automated screenshot/visual-regression checks in CI

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first — this project follows **Conventional Commits**, branches named `<type>/<short-description>` (e.g. `feat/quizx-ranking`), and PRs against `main` with the checklist template. Be kind: see the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Please do **not** open public issues for vulnerabilities. Follow [SECURITY.md](SECURITY.md) to report privately.

## License

Released under the [MIT License](LICENSE) © 2026 J. DablazeX.

Brand artwork in `assets/logo/` remains a property of J. DablazeX and is not licensed for reuse outside this project.

## Contact

- E-mail: [contato@jdablazex.com.br](mailto:contato@jdablazex.com.br)
- TikTok: [@jdablazex](https://www.tiktok.com)
- Press kit: [suporte.html](suporte.html) (`#imprensa`)
