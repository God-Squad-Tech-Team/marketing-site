# Domain: godsquadtechteam.com

This repository includes a root `CNAME` file so GitHub Pages can serve the site at **godsquadtechteam.com**.

## GitHub Pages

1. Repo Settings → Pages.
2. Source: Deploy from a branch.
3. Branch: `main` / folder `/` (root).
4. Custom domain: `godsquadtechteam.com`.
5. Leave the `CNAME` file in the repo as `godsquadtechteam.com`.

GitHub will publish at `https://god-squad-tech-team.github.io/marketing-site/` only if Pages is set to the project URL. Prefer the custom domain.

## DNS (at the registrar for godsquadtechteam.com)

**Apex (`godsquadtechteam.com`)** — GitHub Pages A records:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

Optional IPv6 AAAA records:

- `2606:50c0:8000::153`
- `2606:50c0:8001::153`
- `2606:50c0:8002::153`
- `2606:50c0:8003::153`

**www** — CNAME to `god-squad-tech-team.github.io`.

This domain is for the GSTT marketing site only. Do not point it at other infrastructure.

## HTTPS

After DNS resolves, enable “Enforce HTTPS” in the Pages settings.
