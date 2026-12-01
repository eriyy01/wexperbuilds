# Wexper Builds deployment

## Why there was no dist folder

`dist/` is a build output, not source, and it is listed in `.gitignore`. The repository originally only had an Astro starter `astro build` command, which would have deployed the starter page instead of the Wexper Builds site. That is why opening the Pages URL did not show the site.

## Current setup

- Source of truth: `design/frames.html` contains the logo, favicon, tokens, and the 1440px and 390px page frames.
- Build script: `tools/build-site.mjs` generates the self-contained page and writes both `site/` (convenience copy) and `dist/` (Cloudflare Pages output).
- `npm run build` now runs that script. It does not run Astro.
- `npm run dev` or `npm run preview` serves on `http://localhost:8080`.

The generated output contains:

- `index.html` - single self-contained page with inline CSS and the small copy-handle script
- `favicon.svg` - geometric mark on a `#FAFAFA` rounded square
- `apple-touch-icon.png` - 180x180 touch icon
- `_headers` - Cloudflare Pages security and cache headers

## Cloudflare Pages settings

- Framework preset: None
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: repository root
- Node version: 18 or newer (the project declares `>=18`)

If you prefer zero build, set the output directory to `site` and leave the build command empty. Both paths produce the same files.

The site targets `wexperbuilds.pages.dev`. All CTAs point to `https://ig.me/m/wexper_builds`, with the desktop helper linking to `https://www.instagram.com/wexper_builds/`.

`DESIGN_AUDIT_WEXPER.md` records the three de-slop iterations and the audit results. `DESIGN_OPENPENCIL.md` records the native OpenPencil niche kit.
