# REFINEMENT.md

A further design pass after the user asked for better structure, colour, uniqueness and beauty.

## What changed

- Palette moved from neutral warm grey to a considered editorial set: paper `#F4F0E8`, surface `#FCFAF6`, stone `#E8E1D5`, olive ink `#17211D`, body `#4C554E`, muted `#5A635B`, sage `#3D5C4F`, clay `#9A4E30`.
- Display font changed from Geist and Space Grotesk to Bricolage Grotesque. Body stays DM Sans. Data labels use IBM Plex Mono. No serif, no italic.
- Hero gained a layered editorial composition: a clay plane behind the photograph, a two-plane motif derived from the logo, and tighter mobile spacing so the full hero fits inside one viewport on phones.
- Section dividers now carry a short clay segment, giving each chapter a deliberate rhythm without adding decoration.
- Work cards use overlapping caption panels instead of flat cards, creating depth while keeping the content readable.
- Process numbers and FAQ controls use the clay accent at accessible contrast.
- The audit form is split into a light editorial side and a dark ink form side, with explicit input colours so controls stay legible.
- Footer becomes a dark ink panel with an oversized wordmark.

## Hero viewport check

- 360 x 800: hero 736px
- 390 x 844: hero 780px
- 768 x 1024: hero 960px
- 1440 x 900: hero 836px
- 1920 x 1080: hero 1016px

Every hero fits within its viewport with the sticky navigation above it.

## QA

- Zero horizontal overflow at 360, 390, 768, 1440 and 1920px.
- Lighthouse: 100 accessibility, 100 best practices, 100 SEO, zero failures.
- Browser console: zero errors.
- Static scan: no em dashes, emojis, prices, banned buzzwords, "Wexper Bids", fake metrics, badges, serif fonts, italic styles or old palette values.
- Logo, favicon and touch icon regenerated with the refined ink and paper colours.
