# Deployment Guide

The site is a static Vite app. GitHub Pages remains the current host until a
Cloudflare Pages deployment is tested and the custom domain is safely switched.

## Prepare Cloudflare Pages

Follow [CLOUDFLARE_PAGES_DEPLOYMENT.md](CLOUDFLARE_PAGES_DEPLOYMENT.md) to
connect the repository and verify the preview URL. The build uses Node.js 22,
the root of the repository, and publishes `dist/public/`.

Do not change the domain's nameservers or DNS records until the Cloudflare
preview works and the custom domain is ready to cut over.

## Updates with Codex

1. Make and review changes in Codex.
2. Merge the changes into `main`.
3. Cloudflare Pages builds and publishes from its Git integration, independently
   of GitHub Actions.
4. Check the Cloudflare deployment and live site.

The GitHub Pages workflow remains as a fallback for now, but GitHub Actions is
currently unavailable for this account.
