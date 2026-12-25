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

One page: presentation + games catalog + footer. In-page navigation only (the screen scrolls). Static HTML/CSS/JS, no build step required to browse, hosted free on Cloudflare Pages.

## Games (18)

BeatX · GiftX · SpinX · QuizX · BattleX · RaceX · TapX · GoalX · EmojiX · FlipX · SmashX · DuelX · LuckyX · ArenaX · MazeX · DropX · WordX · Live Anything

## Preview

<p align="center">
  <img src="docs/images/hero-preview.png" alt="J. DablazeX homepage" width="920">
</p>

## Structure

```text
index.html          # the whole site: hero (#inicio) + catalog (#catalogo) + footer
assets/css/         design-system.css · jdablazex.css
assets/js/          site.js
assets/fonts/       self-hosted variable fonts
assets/images/apps/ <slug>/hero.png + icon.png (18 games)
assets/logo/        brand assets (see docs/BRAND.md)
scripts/            build-site.cjs · verify-links.cjs · generate-sitemap.cjs
```

## Run locally

```bash
git clone https://github.com/JuaoX/jdablazex.git
cd jdablazex
npx serve .        # absolute paths (/assets/...) — serve over HTTP, do not open the file directly
node scripts/build-site.cjs      # regenerate index.html
node scripts/verify-links.cjs    # CI check
```

## Deploy

Cloudflare Pages (`jdablazex` project → jdablazex.pages.dev), connected to `main` — push = production deploy. Legacy URLs redirect to `/` (see `_redirects`). Details: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) — Conventional Commits, branches `<type>/<description>`, PRs to `main`. Security: [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © 2026 J. DablazeX. Brand artwork in `assets/logo/` is a J. DablazeX trademark.

**Contact:** contato@jdablazex.com.br
