# Deployment Guide

The site is a Vite static site deployed to GitHub Pages by
`.github/workflows/deploy.yml`.

## Publishing a change

1. Make and review changes in Codex.
2. Build locally with `pnpm install --frozen-lockfile` and
   `pnpm exec vite build`.
3. Open and merge a pull request to `main`.
4. Check the **Deploy Mr. Black APL to GitHub Pages** workflow in the repository's
   **Actions** tab.

The workflow builds the app from `client/` and publishes `dist/public/`. It runs
on pushes to `main` and can be manually started with `workflow_dispatch`.

GitHub Actions must be enabled for the account and repository. If GitHub reports
that Actions is unavailable for the account, repository settings cannot override
that restriction; contact GitHub Support. Do not select a Jekyll workflow:
this project uses Vite.

## GitHub Pages settings

- **Source:** GitHub Actions
- **Custom domain:** `mrblackapl.co.ke`
- **HTTPS:** Enforced after GitHub has verified DNS and issued the certificate

See [DOMAIN_MIGRATION_GUIDE.md](DOMAIN_MIGRATION_GUIDE.md) for DNS records.
