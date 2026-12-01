# ROUND1_POLISH.md

Round 1 applied to `design/frames.html`, regenerated into `site/` and `dist/` by `node tools/build-site.mjs`.

## Fixes applied

1. **Hero asymmetric grid.** Desktop now uses a 12-column grid with a 7-column copy side and 5-column diagnostic card. The availability badge and green dot are back by explicit request. Subhead measure tightened to 54ch to remove the desktop orphan line. Desktop fallback line and 44px copy button retained.
2. **Vertical rhythm and labels.** Section padding is 64px mobile / 96px desktop with hairline dividers. The three numbered section eyebrows are restored above their H2s. Problem card numbers are now `#111111` and medium weight.
3. **Selected work.** Both cards are flex-column with identical `mt-auto` footer bars. The UI specimens are 240px tall, bottom-anchored, cropped, and legible. Harrogate shows the doctor-led badge, rating pill, headline, and full-width CTA. MEEVA shows the load pill, product title, four shade swatches with a selected ring, and the full-width checkout bar. Footers match exactly.
4. **Process.** Row layout unchanged. Numbers are JetBrains Mono in `#111111`, vertical padding reduced to 24px.
5. **Final CTA.** Replaced with a contained white architectural split box. Left copy, right button plus desktop fallback and copy pill. Mobile stacks cleanly.
6. **OpenPencil.** New page `Round 1 Polish` in `design/wexper-builds-niche.fig` with a corrected logo system (header lockup, 16/48/96px sizes, clear space, favicon), the diagnostic card, the work card specimen and footer, and the final CTA split. Exports: `openpencil-round1-logo.png`, `openpencil-round1-diagnostic.png`, `openpencil-round1-workcard.png`, `openpencil-round1-final-cta.png`.

## QA

- Zero horizontal overflow at 360, 390, 768, 1440 and 1920px.
- Lighthouse: accessibility 100, best practices 100, SEO 100, zero failures.
- Browser console: zero errors.
- Static scan: no em dashes, emojis, prices, banned buzzwords, "Wexper Bids", GSAP, Lenis, or `transition: all`.
- OpenPencil accessibility lint: zero errors and warnings on the Round 1 page. Overlap analysis: zero overlaps.

## Note on earlier de-slop decisions

The original de-slop pass removed the availability badge and numbered section eyebrows. This round explicitly requests them back, so Round 1 overrides that earlier decision. All other anti-slop constraints remain in force.
