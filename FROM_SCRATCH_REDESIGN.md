# FROM_SCRATCH_REDESIGN.md

Full rebuild after the user rejected the editorial serif direction and asked for AI slop to be removed everywhere.

## References used

- `21st.dev`: oversized crisp sans typography, dark minimal canvas, direct copy, two actions, no badges.
- `vercel.com`: Geist display type, single geometric mark, short plain statements, no eyebrows, no decorative chrome.
- `linear.app`: tiny restrained navigation, monochrome palette, hairline structure.
- `awwwards.com/websites/minimal`: Inter Tight style body at light weight, simpler information density.

## What changed

- Rebuilt `design/frames.html` from scratch. The previous warm editorial serif system is gone entirely.
- Typography: Geist for display and body, Geist Mono only for small structural labels. No serif, no italic, no Georgia fallback.
- Palette: `#FAFAFA` background, `#FFFFFF` surface, `#E4E4E7` hairlines, `#111111` ink, `#52525B` body, `#71717A` meta. No sage accent, no green dots.
- Removed every badge, dot, eyebrow, fake metric, fake rating, floating spec pill, mockup UI overlay and "no obligation" reassurance line.
- Hero: one large statement, one short paragraph, two buttons, one real photograph. No UI mockup chrome.
- Comparison: two plain columns of factual differences, no interactive fake screens.
- Work: two large photographs with titles and short descriptions. No status tags or dead "coming soon" labels.
- Process, FAQ and audit form retained but rewritten in short, direct language. The form still posts to web3forms with the access-key placeholder comment.
- Generator `tools/build-site.mjs` updated to load Geist and Geist Mono only.

## OpenPencil

New page `From Scratch System` in `design/wexper-builds-niche.fig` with a type system, hero composition and logo lockup, all in Geist. Exports: `design/openpencil-fromscratch-type.png`, `openpencil-fromscratch-hero.png`, `openpencil-fromscratch-logo.png`.

OpenPencil accessibility lint: zero errors and warnings after darkening one label on the warm panel. Overlap analysis: zero overlaps.

## QA

- Zero horizontal overflow at 360, 390, 768, 1440 and 1920px.
- Lighthouse: 100 accessibility, 100 best practices, 100 SEO, zero failures.
- Browser console: zero errors.
- Static scan: no em dashes, emojis, prices, banned buzzwords, "Wexper Bids", serif font references, italic styles, badges, fake metrics or green dots.
