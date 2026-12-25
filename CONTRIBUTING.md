# Contributing to J. DablazeX

Thank you for helping improve J. DablazeX. This document follows the conventions used by professional open-source projects worldwide.

## Ground rules

1. Be respectful — see [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
2. Keep changes focused: one concern per pull request.
3. The site content is **English**; code, file names, commits and docs are **English** too.
4. Never commit secrets, API tokens or `.env*` files (see `.gitignore`).
5. Run `node scripts/verify-links.cjs` before opening a PR — CI runs the same check.

## Workflow

```bash
git checkout main
git pull
git checkout -b feat/quizx-ranking   # branch naming below
# ...make your changes...
node scripts/site/gen-home.cjs        # regenerate the pages you touched (see README)
node scripts/generate-sitemap.cjs
node scripts/verify-links.cjs
git add -A
git commit -m "feat(quizx): live ranking on the overlay"   # Conventional Commit
git push -u origin feat/quizx-ranking
```

Open the PR against `main` and complete the pull request template.

## Branch naming

Format: `<type>/<kebab-case-description>`

| Prefix | Use for |
|--------|---------|
| `feat/` | New feature or page |
| `fix/` | Bug fix |
| `docs/` | Documentation only |
| `chore/` | Tooling, CI, config |
| `refactor/` | Restructure without behavior change |
| `style/` | Formatting / visual polish |
| `test/` | Tests and verification scripts |
| `perf/` | Performance improvements |

Examples: `feat/catalog-filters`, `fix/hero-orbit-overlap`, `docs/cloudflare-runbook`, `chore/ci-link-check`.

Long-lived branches: `main` (production, deployed to Cloudflare Pages) only. Delete topic branches after merge.

## Commit messages — Conventional Commits

Format: `<type>(<optional scope>): <imperative description>`

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

Rules:

- Lowercase, imperative, no trailing period, max ~72 characters.
- Scope = area of the site (`hero`, `catalog`, `games`, `pricing`, `assets`, `seo`, `ci`, `deploy`…).
- Body (optional): explain *why*, wrapped at 72 chars.
- Footer (optional): `BREAKING CHANGE: …` or issue refs (`Refs: #12`).

Good examples:

```text
feat(catalog): add category filters and live search
fix(hero): keep orbiting icons clear of the HUD copy
feat(assets): replace distressed mark with clean JD monogram
docs(readme): add deployment and brand sections
chore(ci): validate internal links on every push
```

Avoid: `fix bug`, `update`, `ajustando coisa` — vague messages will be asked to be rewritten.

## Pull request checklist

- [ ] `node scripts/verify-links.cjs` passes
- [ ] Pages checked in a browser (light **and** dark theme)
- [ ] No new broken links, missing assets or duplicate IDs
- [ ] Conventional Commit messages on every commit
- [ ] No secrets, tokens or local-only files staged

## Reporting issues

Use the issue templates under `.github/ISSUE_TEMPLATE/`. For security vulnerabilities, follow [SECURITY.md](SECURITY.md) — never open a public issue.
