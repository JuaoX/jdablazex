<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo/jd-navbar-logo.png">
    <source media="(prefers-color-scheme: light)" srcset="assets/logo/jd-navbar-logo-black.png">
    <img alt="J. DablazeX" src="assets/logo/jd-navbar-logo.png" height="64">
  </picture>
</p>

<h1 align="center">J. DablazeX</h1>

<p align="center"><strong>A new way to make a living from livestreams.</strong><br>
Interactive games for TikTok — your audience comments, likes and sends gifts.</p>

<p align="center">
  <a href="https://jdablazex.pages.dev"><img src="https://img.shields.io/website?url=https%3A%2F%2Fjdablazex.pages.dev&label=jdablazex.pages.dev&logo=cloudflare&logoColor=white&color=brightgreen" alt="Live site"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/HTML5-%23E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
</p>

Interactive games for TikTok LIVE. Creators install one app, pick a game and go live — comments, likes and gifts become moves through a transparent OBS/TikTok overlay. The audience needs no install.

## Games (18)

BeatX · GiftX · SpinX · QuizX · BattleX · RaceX · TapX · GoalX · EmojiX · FlipX · SmashX · DuelX · LuckyX · ArenaX · MazeX · DropX · WordX · Live Anything

Plans from R$ 19/mo (single game) to R$ 249/mo (Studio, all games). See [pricing.html](pricing.html).

## Preview

<p align="center">
  <img src="docs/images/hero-preview.png" alt="J. DablazeX homepage" width="920">
</p>

## Stack

Static site — semantic HTML5, CSS design-system layer, vanilla JavaScript. No framework, no build step to browse. Hosted free on Cloudflare Pages.

## Structure

```text
index.html · games.html · live.html · pricing.html · download.html · guides.html · support.html · 404.html
games/        18 game detail pages
assets/       css/ · js/ · fonts/ · games/ (SVG art) · logo/ (brand)
scripts/      build-site · verify-links · process-logos · capture-screenshot
docs/         BRAND.md · DEPLOYMENT.md
```

## Run locally

```bash
git clone https://github.com/JuaoX/jdablazex.git
cd jdablazex
npx serve .        # or just open index.html
```

Regenerate pages: `node scripts/build-site.cjs` · Validate: `node scripts/verify-links.cjs`

## Deploy

Cloudflare Pages (`jdablazex` project → jdablazex.pages.dev), connected to `main`. Push = production deploy. Details: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) — Conventional Commits, branches `<type>/<description>`, PRs to `main`. Security: [SECURITY.md](SECURITY.md). Conduct: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE) © 2026 J. DablazeX. Brand artwork in `assets/logo/` is a J. DablazeX trademark.

**Contact:** contato@jdablazex.com.br
