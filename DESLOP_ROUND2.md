# DESLOP_ROUND2.md

De-slop pass driven by direct user feedback and reference research on comparable UK clinic web studios: `aestheticweb.co.uk`, `studio.aestute.com`, and `clinicgrower.co.uk`.

## Reference findings

- Aesthetic Web: oversized type, no availability badge, no status dot, no numbered eyebrows.
- Aestute Studio: distinctive serif display face with clean sans body, restrained white surface, no conversion-chrome badges.
- Clinic Grower: clear editorial H1, larger readable body copy, simple CTA, restrained spacing.

## Removed

- Availability badge `Accepting 2 UK clinic builds this month`
- Green status dot, including the one inside the work-card preview
- All three numbered section eyebrows above H2s
- The CSS tokens and rules that supported those elements

## Corrected

- Typography: Playfair Display for H1 and H2, Inter for body and UI, JetBrains Mono retained only for data values and card metadata.
- Body copy raised to 17px; card descriptions raised to 16px.
- Desktop fallback line raised to 14px and recolored from `#71717A` to `#52525B` for a clear contrast floor. Copy handle raised to 13px, still 44px tap height.
- Vertical padding reduced: desktop sections 80px, mobile sections 56px, hero 72/88 desktop and 64/72 mobile.
- Diagnostic card simplified: no decorative dot, plain mono label, three clean metric rows.

## OpenPencil

New page `De-slop Round 2` in `design/wexper-builds-niche.fig`, with:
- Typography specimen showing the new display/body hierarchy
- Revised desktop hero with diagnostic card
- Revised mobile hero

Exports: `design/openpencil-deslop-typography.png`, `openpencil-deslop-hero.png`, `openpencil-deslop-mobile.png`.

OpenPencil accessibility lint: zero errors and warnings. Overlap analysis: zero overlaps.

## QA

- Zero horizontal overflow at 360, 390, 768, 1440 and 1920px.
- Lighthouse: 100 accessibility, 100 best practices, 100 SEO, zero failures.
- Browser console: zero errors.
- Local load about 681ms, first contentful paint about 540ms.
- Static scan: no em dashes, emojis, prices, banned buzzwords, "Wexper Bids", GSAP, Lenis, `transition: all`, availability badge, status dot, or section eyebrows.

## Note

Round 1 had restored the badge and eyebrows at the user's request. This pass removes them again because the user identified them as slop. This is the current source of truth.
