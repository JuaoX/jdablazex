# Brand

Two official lockups — no other artwork ships in `assets/logo/`.

| File | Usage |
|------|-------|
| `jd-navbar-logo.png` | Navbar lockup: blue JD + "J. DablazeX" with orbital X (transparent, full color on dark; monochrome silhouette on light via CSS) |
| `jd-navbar-logo-black.png` | Same lockup in black — documents and light backgrounds (README `<picture>`) |
| `jd-monogram.png` | JD monogram alone (blue gradient, transparent) — footer, 404, tiles |
| `jd-tile-512/256/192.png` | App tile icons (dark rounded tile + JD) |
| `favicon-64.png` · `apple-touch-icon.png` · `og-tile.png` | Favicon, iOS icon, social card (1200×630) |

Rules: never stretch or restyle the artwork; keep clear space around the lockup; regenerate with `node scripts/process-logos.cjs` from the source artwork.
