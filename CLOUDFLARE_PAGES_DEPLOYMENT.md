# Cloudflare Pages Deployment

This repository contains a static Vite site. Cloudflare Pages can build it from
GitHub using its own build service; it does not need GitHub Actions.

## Create the Pages project

1. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Authorize GitHub access to `blackiekennels-HOME/mrblackapl`.
3. Select the repository and the `main` production branch.
4. Use these build settings:

   | Setting | Value |
   | --- | --- |
   | Framework preset | None |
   | Root directory | `/` (repository root) |
   | Build command | `pnpm install --frozen-lockfile && pnpm run build:pages` |
   | Build output directory | `dist/public` |
   | Environment variable | `NODE_VERSION=22` |

5. Save and deploy. Cloudflare should use the repository's `packageManager`
   field for pnpm; `.nvmrc` and `NODE_VERSION` pin Node.js 22.
6. Visit the generated `*.pages.dev` preview. Verify the home page, navigation
   and deep links, images, forms, and donation links before changing DNS.

If Cloudflare cannot access the repository through GitHub, stop at this stage;
do not change DNS. Ask for help resolving GitHub authorization or use a
manual deployment from a locally built `dist/public` directory instead.

## Connect the custom domain

Follow [DOMAIN_MIGRATION_GUIDE.md](DOMAIN_MIGRATION_GUIDE.md) only after the
preview works. Keep the existing GitHub Pages deployment and DNS in place
until Cloudflare's custom-domain setup is complete.

## Publishing updates

Once connected, Cloudflare Pages automatically builds commits merged to `main`.
Review changes in Codex and merge them through the repository as usual. Check
the Cloudflare deployment status if a build fails.
