# DESIGN_OPENPENCIL.md - UK clinic niche kit

OpenPencil is now connected through the project-local MCP config at `.opencode/opencode.json`, pointing to `http://127.0.0.1:7600/mcp`. The design document is `design/wexper-builds-niche.fig` on the page `UK Clinic Niche Kit`.

## What was designed

Five native OpenPencil frames, built as editable layers rather than flattened images:

1. **Hero proof desktop (1440 x 520)** - a niche-specific opening statement, `Skin treatments explained before they are sold.`, with a one-sentence value proposition and three factual proof pills: `Doctor-led consultations`, `Suitability checked first`, `No before-and-after claims`. Two CTAs only.
2. **Treatment pathways desktop (1440 x 620)** - three ASA-conscious rows for skin consultation, laser hair removal, and medical-grade skincare. Each row answers `What it is` and `What happens next` in plain language. No prices, no outcome claims, no before-and-after imagery.
3. **Review and booking desktop (1440 x 460)** - a patient quote with `Verified patient` attribution, a `4.9` average from `142 verified reviews`, and a booking strip connected to the clinic system or WhatsApp desk. No star icons.
4. **Mobile niche kit (390 x 1560)** - the same modules adapted to a single column with 44px CTAs and a compact review card.
5. **Instagram teardown cover (1200 x 630)** - charcoal field, geometric mark, large statement, and one instruction: send the clinic URL on Instagram.

## Niche decisions

- The hero sells explanation and suitability before treatment, which matches how UK aesthetic patients make decisions.
- Clinical proof is textual and verifiable: practitioner-led, suitability checked, review evidence. No stock doctors, clinics, or treatment photos.
- Treatment rows describe process and next steps rather than promising results, avoiding unsupported claims.
- Booking is a single action routed to the existing booking system or WhatsApp desk.
- No em dashes, emojis, stars, sparkles, prices, banned buzzwords, or "Wexper Bids".
- Tokens stay locked to the project: `#FAFAFA` page, `#FFFFFF` surface, `#E4E4E7` hairlines, `#111111` primary text, `#52525B` body, `#71717A` meta, Inter for text, JetBrains Mono for technical labels.

## QA

- OpenPencil `lint` with the accessibility preset: 0 errors, 0 warnings. All technical labels were raised from 11/10px to 12px to pass the minimum text-size rule.
- `analyze_overlaps`: 0 critical, major, minor, or info overlaps across 102 nodes.
- Line-height was corrected from CSS-style unitless values to pixel values. OpenPencil stores line height in pixels, so values such as `1.08` had collapsed wrapped lines onto each other. After conversion, all modules render cleanly.
- Exports inspected visually: `design/openpencil-hero.png`, `openpencil-pathways.png`, `openpencil-review-booking.png`, `openpencil-mobile.png`, `openpencil-cover.png`.

The original local HTML canvas remains at `design/niche-kit.html` for reference. The deployed site in `site/` was not changed by this design pass.
