# KeisokuAI Official Website

Product, Docs, Wiki, Support, and Downloads for KeisokuAI V12 (12.0.0). The site is a static Vite + React app intended for GitHub Pages:

https://chuichuan.github.io/keisokuai-web/

## Local development

```bash
npm ci
npm run dev
```

The default Vite base path is `/keisokuai-web/`. For a custom domain, set `VITE_BASE_PATH=/` (or another prefix) before `npm run build`.

## Enable GitHub Pages

1. Open the repository **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Push to `main`, or run the **Deploy GitHub Pages** workflow manually.

The workflow builds the site and publishes `dist/` with `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`. Hash routing plus `404.html` keep `/`, `/docs`, `/wiki`, `/support`, and `/dl` working on GitHub Pages.

## Support email

Edit `src/config/site.ts` and set `supportEmail` to the public support address. Leave it as `""` to show the placeholder note. Do not invent an address.

## Publish installers

Create a GitHub Release on this repository and attach:

- Windows: `KeisokuAI_Setup.exe` (12.0.0, default folder `C:\KeisokuAIV12`) and the portable package
- Linux: `keisokuai_<version>_amd64.deb` and `KeisokuAI-<version>-linux-x64.tar.gz`
- `SHA256SUMS`

The Download page reads `https://api.github.com/repos/chuichuan/keisokuai-web/releases`. If no release exists, it shows system requirements, the 30-day trial, and SHA256 verification commands.

The same page also offers the 24-slide B2B sales presentation as static PDFs:

- https://chuichuan.github.io/keisokuai-web/downloads/KeisokuAI_Sales_Deck_zh-TW.pdf
- https://chuichuan.github.io/keisokuai-web/downloads/KeisokuAI_Sales_Deck_EN.pdf
- https://chuichuan.github.io/keisokuai-web/downloads/KeisokuAI_Sales_Deck_JA.pdf

Those files live in `public/downloads/` and are copied into the GitHub Pages build.

## Checks

```bash
npm run typecheck
npm test
npm run build
```
