# Security checklist

Static site: no backend, forms, accounts, cookies or third-party scripts. Based on OWASP Top 10 (2021); go through it after bigger changes.

| Area | Check | How it is covered |
| --- | --- | --- |
| A01 Access control | Only build output is served; missing files give 404 | `deploy/Caddyfile`, e2e test |
| A02 Cryptography | HTTPS only, HTTP redirects, HSTS | Caddy, `max-age` still short (one day) |
| A03 Injection / XSS | CSP without inline scripts; `innerHTML` only with texts from the repo, sanitized by Angular; no `bypassSecurityTrust*` | e2e runs with the production headers. `style-src` allows inline styles (Angular component styles) |
| A04 Design | No user input and nothing stored | keep it that way, or revisit this list |
| A05 Misconfiguration | Security headers, no `Server` header, clickjacking blocked | `deploy/Caddyfile` |
| A06 Vulnerable components | `npm audit` in CI, Dependabot | workflow, `.github/dependabot.yml` |
| A07 Authentication | Nothing to log in to on the site | deploy access: SSH keys only; the CI key can only write to the site folder |
| A08 Integrity | Lockfile with `npm ci`; actions pinned to commit SHA; read-only workflow token | workflow |
| A09 Logging | Server logs only | not monitored |
| A10 SSRF | No server-side requests | not applicable |
| Secrets | None in the repo; secret scanning with push protection | GitHub settings |
| Privacy | Photos stripped of metadata; no analytics; contact e-mail is public on purpose | re-export new photos without EXIF |
| `rel="noopener"` | On every link opening a new tab | unit test |

Open: protect `master` (require a pull request and passing tests); raise HSTS to a year once stable.
