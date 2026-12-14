# Deployment Cheat Sheet

- **Live site:** https://mrblackapl.co.ke
- **Repository:** https://github.com/blackiekennels-HOME/mrblackapl
- **Target host:** Cloudflare Pages (set up from the dashboard)
- **Cloudflare setup:** [CLOUDFLARE_PAGES_DEPLOYMENT.md](CLOUDFLARE_PAGES_DEPLOYMENT.md)

After Cloudflare Pages is connected, merge reviewed changes to `main` and
monitor deployments in the Cloudflare dashboard. The live domain still points
to GitHub Pages until the Cloudflare preview is verified and DNS is switched.

## Local production build

```bash
pnpm install --frozen-lockfile
pnpm run build:pages
```

The static output is `dist/public/`. Build output is generated locally and
should not be committed.
