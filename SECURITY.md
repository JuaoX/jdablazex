# Security policy

## Supported versions

| Version | Supported |
|---------|-----------|
| `main` (production) | ✅ |
| Older tags | ❌ |

## Reporting a vulnerability

Please **do not** open a public GitHub issue for security problems.

Report privately by e-mailing **contato@jdablazex.com.br** with:

- A description of the vulnerability and its impact
- Steps to reproduce (URLs, screenshots or a proof of concept)
- The affected page/file, if known

We aim to acknowledge reports within **72 hours** and to ship a fix before any public disclosure. You will be credited in the release notes unless you prefer to stay anonymous.

## Scope notes

- The site is static HTML/CSS/JS hosted on Cloudflare Pages — there is no server-side database or user account system.
- The checkout modal is demonstrative; real payments must only be wired through a PCI-compliant provider, never by handling card data in this front-end.
- Brand assets in `assets/logo/` are trademarks of J. DablazeX (see `LICENSE`).
