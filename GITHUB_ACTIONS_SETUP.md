# GitHub Actions Setup

The production workflow is
`.github/workflows/deploy.yml` (**Deploy Mr. Black APL to GitHub Pages**). It
builds the Vite site and deploys `dist/public/` to GitHub Pages on pushes to
`main`.

## Repository configuration

1. Open the repository's **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Open **Settings → Actions → General** and allow the repository to run actions.
4. Keep the Pages custom domain set to `mrblackapl.co.ke`.

## Account-level restrictions

If GitHub displays **“GitHub Actions is currently disabled for your account”**
or says Actions is unavailable for the repository, repository settings cannot
override that restriction. Contact GitHub Support and request review of the
account's Actions access. Do not configure Jekyll as a workaround; this site
needs its Vite build.

Once access is restored, merge a change to `main` or manually run the Pages
workflow from the repository's **Actions** tab, then verify the run succeeds.
