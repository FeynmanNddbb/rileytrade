# Riley website

This repository contains the Riley trading and sourcing website. Images are stored in `public/images/`; slider images go in `public/images/slider/` and are added to the homepage automatically.

## Run locally

```sh
npm ci
npm run dev
```

Create a production build with `npm run build`. The GitHub Actions workflow deploys that build to GitHub Pages whenever a commit is pushed to `main`.

For a project repository, GitHub Pages serves the site at `https://<owner>.github.io/<repository>/`. A repository named `<owner>.github.io` is served at `https://<owner>.github.io/`.

`public/CNAME` configures `rileytrade.com` as the GitHub Pages custom domain. Once the repository is published, point the domain's DNS to GitHub Pages:

- Add A records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`.
- Add AAAA records for `@` pointing to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, and `2606:50c0:8003::153`.
- Add a CNAME record for `www` pointing to `<owner>.github.io`.

Keep the domain's existing MX and TXT records so email continues to work. After DNS has propagated and GitHub has issued a TLS certificate, both `rileytrade.com` and `www.rileytrade.com` will use GitHub Pages.
