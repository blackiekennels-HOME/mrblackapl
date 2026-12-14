# Deployment Cheat Sheet

- **Live site:** https://mrblackapl.co.ke
- **Repository:** https://github.com/blackiekennels-HOME/mrblackapl
- **Workflow:** `.github/workflows/deploy.yml`
- **Workflow name:** Deploy Mr. Black APL to GitHub Pages

## Publishing

Make and review changes in Codex, merge them to `main`, and check the Actions
tab for a successful Pages deployment. GitHub Actions must be enabled for the
account and repository for automatic publishing to work.

To test the static build locally:

```bash
pnpm install --frozen-lockfile
pnpm exec vite build
```

The generated site is in `dist/public/`. Do not commit generated build output.

If GitHub says Actions is disabled for the account, contact GitHub Support;
repository settings cannot override an account-level restriction.
