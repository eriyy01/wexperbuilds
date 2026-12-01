# COLOR_DECISION.md

The structure was locked first in `FRAMED_CUT_STRUCTURE.md`. This applies the chosen color direction to the mark, site, favicon and touch icon.

## Chosen direction

C4 Blush, refined for contrast:

- Ink: `#2B2320`, espresso
- Paper: `#F3E8E1`, blush stone
- Surface: `#FFFFFF`
- Stone: `#EDE0D8`
- Hairline: `#DCCFC6`
- Body: `#4E453F`
- Muted: `#6B625C`
- Accent: `#9A5138`, terracotta

## Why this direction

Aesthetic clinic branding needs professional warmth. Blush stone brings the aesthetic world into the palette without becoming decorative. Espresso ink keeps every heading and button credible. Terracotta is used only where precision helps: divider ends, step numbers and focus states. The result is warmer than the earlier aubergine direction and more distinctive than slate navy.

## Applied to

- `brand/wexper-builds-mark.svg`, `wexper-builds-lockup.svg`, `wexper-builds-favicon.svg`
- `design/openpencil-final-four.png`
- `design/frames.html` tokens, header mark and generated site
- `tools/build-site.mjs` favicon
- `tools/make-touch-icon.mjs` 180px touch icon
- `site/index.html`, `dist/index.html`, `site/apple-touch-icon.png`

## QA

- Lighthouse: 100 accessibility, 100 best practices, 100 SEO, zero failures
- Zero horizontal overflow at 360, 390, 768, 1440 and 1920px
- Hero fits one viewport at every tested size
- Browser console: zero errors
- Terracotta text was darkened from `#A85A3F` to `#9A5138` to hold AA contrast on blush paper
