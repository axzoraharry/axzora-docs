# Axzora Docs

Public documentation and company site for **Axzora Private Limited** — covering
services, AxzoraOS technical documentation, OTA release history, and contact
information. Built with Jekyll (`jekyll-theme-minimal`) and deployed via GitHub
Pages.

- **Live site:** https://axzoraharry.github.io/axzora-docs/
- **Release binaries:** https://github.com/axzoraharry/axzora-ota/releases
- **Issues:** https://github.com/axzoraharry/axzora-docs/issues
- **Contact:** harry@axzora.com

## Site structure

- `index.md` — Company overview
- `services.md` — AI, mobile, fintech, and automation services
- `docs.md` — AxzoraOS installation, OTA manifest, local hub & service ports, HUD controls, troubleshooting
- `releases.md` — AxzoraOS release history, sizes, and verification checksums
- `contact.md` — Official contact details and entity identity
- `_includes/nav.md` & `_includes/head-custom.html` — Primary navigation and SVG favicon
- `assets/css/style.scss` & `_sass/base.scss` — Theme entrypoint and responsive layout rules

## Local verification

Run the zero-dependency verification script (also enforced in GitHub Actions CI):

```bash
node scripts/verify-docs.mjs
```

It validates YAML frontmatter, `relative_url` internal links, absence of
unfilled placeholders or private LAN IPs, `assets/css/style.scss` theme import,
and contact line formatting.

## Local preview (Jekyll)

To preview the site locally with the GitHub Pages baseurl:

```bash
jekyll serve --baseurl /axzora-docs
```

Then open `http://127.0.0.1:4000/axzora-docs/`.

## License

MIT — see [LICENSE](LICENSE).
