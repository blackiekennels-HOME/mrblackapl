# Custom Domain Guide: GitHub Pages

The production site is deployed with GitHub Actions to GitHub Pages.
The repository's custom domain is **`mrblackapl.co.ke`**.

## Configure DNS

At the domain registrar, remove old WordPress or Manus A, CNAME, and nameserver
records that conflict with GitHub Pages. Keep existing MX and TXT records for
email and domain verification.

For the apex domain, create four A records:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

For `www.mrblackapl.co.ke`, create a CNAME record:

```text
www -> blackiekennels-HOME.github.io
```

Do not change nameservers to Manus nameservers. This deployment uses GitHub Pages,
and GitHub Pages reads the `CNAME` file in this repository.

## Configure GitHub

1. Open **Settings → Pages** in this repository.
2. Set the custom domain to `mrblackapl.co.ke`.
3. Enable **Enforce HTTPS** after DNS verification succeeds.
4. Run the **Deploy Mr. Black APL to GitHub Pages** workflow.

The workflow builds the Vite site and deploys `dist/public`. It verifies that
`dist/public/CNAME` contains `mrblackapl.co.ke` before publishing.

## Verify

Allow DNS propagation time (usually minutes to 48 hours), then check:

- `https://blackiekennels-HOME.github.io/mrblackapl/`
- `https://mrblackapl.co.ke/`
- `https://www.mrblackapl.co.ke/`

The default GitHub Pages URL may redirect to the custom domain after Pages
finishes verifying it.

## Troubleshooting

If DNS does not resolve:

1. Remove conflicting apex A/AAAA/CNAME records.
2. Confirm the four GitHub Pages A records and the `www` CNAME are saved.
3. Confirm the custom domain remains enabled in repository Pages settings.
4. Wait for propagation and retry with a private browser window.

If DNS resolves but HTTPS fails:

1. In **Settings → Pages**, remove and re-enter the custom domain.
2. Wait for GitHub to issue the certificate.
3. Do not enable HTTPS enforcement until certificate provisioning completes.
