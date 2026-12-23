# Brand assets

The J. DablazeX identity has two official lockups. Never use the legacy distressed/grunge artwork from older exports — only the clean files below ship in `assets/logo/`.

## Official files

| File | Usage |
|------|-------|
| `assets/logo/jd-navbar-logo.png` | **Navbar lockup** — clean JD monogram + "J. DablazeX" wordmark, transparent background, white artwork (themed via CSS `filter` for light/dark). The only logo allowed in the top navigation. |
| `assets/logo/jd-navbar-logo-black.png` | Same lockup in black — documents, press and light-background placements (e.g. the GitHub README via `<picture>`). |
| `assets/logo/jd-monogram-white.png` | **Default mark (no wordmark)** — the clean JD monogram on transparency. Used in the hero wordmark, footer lockup and placeholders. No distress, no smudges. |
| `assets/logo/jd-monogram-black.png` | Monogram in black — single-color placements on light backgrounds. |
| `assets/logo/jd-tile-512.png` / `jd-tile-256.png` / `jd-tile-192.png` | Rounded app tile (dark gradient + white monogram) — PWA icons, social avatars. |
| `assets/logo/favicon-64.png` | Browser favicon. |
| `assets/logo/apple-touch-icon.png` | iOS home-screen icon (180×180). |
| `assets/logo/og-tile.png` | 1200×630 Open Graph / Twitter card image. |

## Rules

1. **Navbar:** always `jd-navbar-logo.png` (never the monogram alone, never retype the name next to it in the header).
2. **No-name contexts** (hero symbol, footer mark, watermarks): always `jd-monogram-white.png` (or `-black` on light backgrounds).
3. Keep clear space around the lockup equal to the height of the "J" stem; never stretch, outline or add effects.
4. On photographic/dark backgrounds use the white artwork; on light backgrounds use the black artwork.
5. Regenerate PNGs with `node scripts/process-logos.cjs` from the original artwork — do not hand-edit exported PNGs.

## Source artwork

Originals provided by the brand owner:

- `White JD Monogram Logo.png` (1536×1024, transparent) → trimmed to `jd-monogram-*`
- `J. DablazeX monochrome navbar logo.png` (2172×724, black background) → luminance-keyed to transparency as `jd-navbar-logo*`
