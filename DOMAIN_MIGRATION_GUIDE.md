# Custom Domain: GitHub Pages to Cloudflare Pages

The domain `mrblackapl.co.ke` currently points to GitHub Pages. Keep it there
until the Cloudflare Pages preview deployment works.

## Prepare Cloudflare DNS

1. Add `mrblackapl.co.ke` as a site (zone) in Cloudflare.
2. Let Cloudflare scan/import the existing DNS records.
3. Compare the imported records with the registrar's records. Preserve all
   email-related MX, SPF, DKIM, and other TXT records.
4. Create a Cloudflare Pages project and test its `*.pages.dev` address.
5. In that Pages project, add `mrblackapl.co.ke` under **Custom domains** and
   follow the exact DNS instructions Cloudflare displays.
6. Only after the Pages custom domain is provisioned, change the domain's
   nameservers at the registrar to the two Cloudflare nameservers assigned to
   this zone.
7. In Cloudflare DNS, remove the old GitHub Pages A records when Cloudflare's
   Pages setup has provided the replacement record. Do not remove mail records.
8. Verify `https://mrblackapl.co.ke/`, `https://www.mrblackapl.co.ke/` if
   configured, and email delivery.

The old GitHub Pages A records are `185.199.108.153`, `185.199.109.153`,
`185.199.110.153`, and `185.199.111.153`. They are for the existing host, not
Cloudflare Pages. Do not guess replacement IP addresses; use the values shown
in Cloudflare.

Nameserver and DNS changes may take time to propagate. Keep the GitHub Pages
deployment available during the transition so the old host remains a fallback.
