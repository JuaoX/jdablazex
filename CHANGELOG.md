# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Navbar brand lockup updated to the orbital X artwork; default JD monogram now uses the blue gradient artwork
- Hero headline updated to "Uma nova forma de viver de lives" with shorter supporting copy

### Removed

- Hero center wordmark

### Planned

- Real checkout integration (Pix/card) for games and plans
- Published app installers (Windows, macOS, Linux)
- Official TikTok handle and social links

## [1.0.0] - 2026-12-23

### Added

- Editorial static website for J. DablazeX with home, catalog, live, pricing, downloads, guides and support pages
- 18 interactive TikTok LIVE games, each with generated icon/cover artwork and a dedicated detail page (`jogos/<game>.html`)
- Physics-based hero: canvas particles, orbiting game icons with hover tips and a letter-by-letter wordmark intro using the clean JD monogram
- Monochrome navbar lockup (`assets/logo/jd-navbar-logo.png`) replacing the legacy distressed logo; clean no-text monogram (`jd-monogram-white.png`) as the default brand mark
- Dark/light theme toggle persisted in `localStorage`, right-edge draggable ruler rail with section labels, edge blur and gutter snowfall (reduced-motion aware)
- Catalog category filters and live search, monthly/yearly pricing toggle, FAQ accordion, tutorial modal and Pix purchase modal
- SEO/social set: Open Graph image, `sitemap.xml`, `robots.txt`, `site.webmanifest`, styled `404.html`
- Cloudflare Pages configuration (`wrangler.toml`, `_headers`) for free static hosting on `jdablazex.pages.dev`
- Professional repository structure: English README, `CONTRIBUTING.md` (Conventional Commits + branch naming), `SECURITY.md`, `CODE_OF_CONDUCT.md`, GitHub issue/PR templates and a CI link-validation workflow
- `scripts/build-site.cjs` generator, `scripts/verify-links.cjs` validator and `scripts/process-logos.cjs` brand-asset pipeline

[Unreleased]: https://github.com/JuaoX/jdablazex/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/JuaoX/jdablazex/releases/tag/v1.0.0
