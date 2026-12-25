# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Site reduced to a single page: hero presentation, games catalog and footer; in-page anchor navigation only
- Larger top-menu type and buttons; hero keeps a single catalog CTA
- Repository pages, folders and metadata standardized in English

### Removed

- All sub-pages and per-game pages; legacy URLs redirect to `/`
- Pricing, downloads, guides, support, studio, news, wiki, FAQ and press-kit routes
- TikTok outbound links, right rail ruler, section labels and purchase modal
- All current catalog games and their artwork (new game coming soon); hero orbit icons removed

### Planned

- Real checkout integration for plans and credit packs
- Public installer download for Live Studio (Windows build)

## [2.0.0] - 2026-12-24

### Added

- Full redesign mirroring the getartcraft.com layout, motion and design system, adapted to sell TikTok LIVE interactive games
- English directory routes: `/`, `/apps/`, `/apps/<slug>/` (18), `/studio/`, `/pricing/`, `/download/`, `/tutorials/`, `/faq/`, `/news/`, `/press-kit/`, `/wiki/` and `404.html`
- **Live Studio** desktop control room: event feed, trigger mapping, 1080p browser-source overlays, test mode, multi-game playlists and live event credits
- Pricing plans: Starter (free), Pro, Max and Agency with monthly/yearly toggle and credit packs
- Tutorials library with category filters, live search and a tutorial modal player
- Searchable Wiki, FAQ accordion, News & release notes, Press Kit with logo/game-icon downloads, colors, typography and boilerplate
- Custom game artwork: glyph icons plus hero, setup and live mock screenshots for all 18 games in `assets/images/apps/`
- New brand assets from the white JD monogram: navbar mark and wordmark, app tiles, favicon, Apple touch icon and Open Graph card
- Orbit hero canvas with concentric elliptical rings tied to each game's color, parallax orbit icons, live Studio float cards and vocabulary marquee

### Changed

- All copy translated and rewritten in English with `hello@jdablazex.com`, Discord `discord.gg/jdablazex`, GitHub `github.com/jdablazex` and `@jdablazex` socials
- Assets served from absolute root paths; light/dark theme bootstrap inline in every page
- `sitemap.xml`, `robots.txt`, `_redirects`, `_headers`, `site.webmanifest` and `wrangler.toml` updated for the new routes and `jdablazex.com`
- `scripts/verify-links.cjs` and CI validate the new routes, assets, anchors, IDs and metadata

### Removed

- Legacy Portuguese flat pages (`games.html`, `live.html`, `guides.html`, `pricing.html`, `support.html`, `download.html`), `games/` detail pages, `assets/games/` SVGs and the old `scripts/build-site.cjs` generator

## [1.0.0] - 2026-12-23

### Added

- Editorial static website for J. DablazeX with home, catalog, live, pricing, downloads, guides and support pages
- 18 interactive TikTok LIVE games, each with generated icon/cover artwork and a dedicated detail page (`games/<game>.html`)
- Physics-based hero: canvas particles, orbiting game icons with hover tips and a letter-by-letter wordmark intro using the clean JD monogram
- Monochrome navbar lockup (`assets/logo/jd-navbar-logo.png`) replacing the legacy distressed logo; clean no-text monogram (`jd-monogram-white.png`) as the default brand mark
- Dark/light theme toggle persisted in `localStorage`, right-edge draggable ruler rail with section labels, edge blur and gutter snowfall (reduced-motion aware)
- Catalog category filters and live search, monthly/yearly pricing toggle, FAQ accordion, tutorial modal and Pix purchase modal
- SEO/social set: Open Graph image, `sitemap.xml`, `robots.txt`, `site.webmanifest`, styled `404.html`
- Cloudflare Pages configuration (`wrangler.toml`, `_headers`) for free static hosting on `jdablazex.pages.dev`
- Professional repository structure: English README, `CONTRIBUTING.md` (Conventional Commits + branch naming), `SECURITY.md`, `CODE_OF_CONDUCT.md`, GitHub issue/PR templates and a CI link-validation workflow
- `scripts/build-site.cjs` generator, `scripts/verify-links.cjs` validator and `scripts/process-logos.cjs` brand-asset pipeline

[Unreleased]: https://github.com/jdablazex/jdablazex/compare/v2.0.0...HEAD
[2.0.0]: https://github.com/jdablazex/jdablazex/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/jdablazex/jdablazex/releases/tag/v1.0.0
