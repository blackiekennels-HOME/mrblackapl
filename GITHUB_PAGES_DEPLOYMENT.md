# GitHub Pages Deployment

This repository deploys the Vite site with the workflow at
`.github/workflows/deploy.yml`.

## Settings

In repository **Settings → Pages**, set **Source** to **GitHub Actions**. The
workflow builds the site and uploads `dist/public/`; do not select "Deploy from
a branch" or a Jekyll workflow.

The workflow runs on pushes to `main` and supports manual runs from the Actions
tab. After merging a change, verify that **Deploy Mr. Black APL to GitHub Pages**
completes successfully.

## Domain

The custom domain is `mrblackapl.co.ke`. The apex domain should have four GitHub
Pages A records:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Optionally, point `www` to `blackiekennels-HOME.github.io` with a CNAME record.
Keep email-related MX and TXT records. See
[DOMAIN_MIGRATION_GUIDE.md](DOMAIN_MIGRATION_GUIDE.md) for details.

## If Actions is unavailable

If GitHub says Actions is disabled for the account, changing repository
permissions or switching to Jekyll will not fix it. Contact GitHub Support to
resolve the account restriction. The site already deployed to Pages remains
available, but new changes will not publish until Actions works again.
