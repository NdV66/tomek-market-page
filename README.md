# Kram Tomka

Online business card for Tomek's craft: https://kramtomka.irmo.pl

Angular 22, prerendered to static files (`/` in Polish, `/en` in English).

## Development

Needs Node 22.22+, 24.15+ or 26+.

```sh
npm ci
npm start        # http://localhost:4200
npm test         # unit tests (Vitest)
npm run build    # output: dist/tomek-market-page/browser
npm run e2e      # Playwright, needs a build and `npx playwright install chromium`
```

On Windows with Smart App Control enabled, a native library used by `npm test` may be blocked. Run in Linux instead:

```sh
docker run --rm -v "${PWD}:/src:ro" mcr.microsoft.com/playwright:v1.65.1-noble bash -c \
  "mkdir /app && cd /src && tar --exclude=node_modules --exclude=dist --exclude=.angular -c . | tar -x -C /app && cd /app && npm ci && npm test && npm run build && CI=1 npm run e2e"
```

## Content

Texts live in `src/app/i18n/`, images in `public/img/` (gallery: `gallery/N.webp` 1200 px and `thumbs/N.webp` 600 px).

## Deployment

A push to `master` runs the tests and then syncs the build to the VPS (`.github/workflows/deploy.yaml`).

One-time setup:

1. On the VPS create `/opt/sites/kramtomka` and add the block from `deploy/Caddyfile` to `/opt/stack/Caddyfile`, then validate and reload Caddy (see `/opt/stack/README.md`).
2. Create a deploy key and add it to `~/.ssh/authorized_keys` on the VPS as `restrict,command="/usr/bin/rrsync -wo /opt/sites/kramtomka" ssh-ed25519 ...`.
3. Add repository secrets: `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY` (that key), `VPS_KNOWN_HOSTS` (verified host key line).
