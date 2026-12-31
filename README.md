# KeisokuAI Official Website

Product, Docs, Wiki, Known Issues, Support, and Downloads for KeisokuAI V12 (12.0.0). The site is a static Vite + React app intended for GitHub Pages:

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

The workflow builds the site and publishes `dist/` with `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`. Hash routing plus `404.html` keep `/`, `/docs`, `/wiki`, `/known-issues`, `/support`, and `/dl` working on GitHub Pages.

## Known issues

Public Known Issues for the current V12.0 Unrestricted Dev Build (4th Edition, commit `6d707e2`, 2026-12-27) live in `src/data/knownIssues.ts`. Keep only public-safe fields: `id`, `severity`, `category`, `status`, `confirmedOn`, `appliesTo`, localized `public` summaries, optional `fixedIn`, and optional `openReason`. Do not add internal titles, source paths, reproduction steps, or contact addresses.

Keep Security and licensing summaries generic. After the two fix batches, 49 items are `status: 'fixed'` with `fixedIn` set to `a948579` or `0168b5d`. Those fixes ship in the next Dev package (5th edition). The Known Issues page shows a **Fixed in V12.0 (5th Dev build)** badge with the short commit. Seven items remain open and list a public reason category: by design, needs certificate, needs update key, or model limitation.

## Support email

Edit `src/config/site.ts` and set `supportEmail` to the public support address. Leave it as `""` to show the placeholder note. Do not invent an address.

## Publish installers

The Download page lists the current KeisokuAI V12.0 Unrestricted Dev Build (4th Edition, commit `6d707e2`, 2026-12-27) from a private Google Drive folder:

https://drive.google.com/drive/folders/1D_8sxWU_ajSim4lM6Fq2rvica5s5lYTe

That folder currently includes:

- Windows 10/11 / Nano Windows 11 64-bit installer: `KeisokuAI_Setup.exe` (164.2 MB, SHA256 `2fe907e8a2994cc23b16186fb5ed7039c980e7b38d9702e7523c38900007a1bd`)
- Checksum list: `SHA256SUMS_Installers.txt`

Linux x64 packages (`KeisokuAI-6d707e2-linux-x64.tar.gz`, `keisokuai_6d707e2_amd64.deb`) are provided in the same folder once added or upon request. The folder is restricted: visitors without prior email authorization see Google Drive's access request screen and must be authorized by the owner.

A GitHub Release on this repository can still attach:

- Windows: `KeisokuAI_Setup.exe` (12.0.0, default folder `C:\KeisokuAIV12`) and the portable package
- Linux: `keisokuai_<version>_amd64.deb` and `KeisokuAI-<version>-linux-x64.tar.gz`
- `SHA256SUMS`

The Download page also reads `https://api.github.com/repos/chuichuan/keisokuai-web/releases` and lists public assets when a release exists. If no public release exists, the page still shows the private download folder, sales PDFs, system requirements, the 30-day trial, and SHA256 verification commands.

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
