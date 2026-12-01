# Wexper Builds deployment

The deployable static output is the `site/` folder. It contains:

- `index.html` - single self-contained page with inline CSS and the small copy-handle script
- `favicon.svg` - geometric mark on a `#FAFAFA` rounded square
- `apple-touch-icon.png` - 180x180 touch icon
- `_headers` - Cloudflare Pages security and cache headers

Cloudflare Pages setup:

- Build command: none
- Build output directory: `site`
- Root directory: repository root
- Deploy the `site` folder directly if uploading manually

The site targets `wexperbuilds.pages.dev`. All CTAs point to `https://ig.me/m/wexper_builds`, with the desktop helper linking to `https://www.instagram.com/wexper_builds/`.

Design source: `design/frames.html` is the local design canvas with the logo, favicon, tokens, and 1440px and 390px frames. `tools/build-site.mjs` generates `site/index.html` from that canvas. `DESIGN_AUDIT_WEXPER.md` records the three de-slop iterations and the audit results.
