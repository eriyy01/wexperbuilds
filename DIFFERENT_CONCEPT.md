# DIFFERENT_CONCEPT.md

A deliberate replacement of the olive and clay two-plane identity with a new concept, palette and typographic voice.

The colour and typography decisions below remain current. The three-plane mark was later replaced by the refined two-plane "Cut Through" mark documented in `MARK_DECISION.md` and `IDENTITY.md`.

## New concept: The Sequence

Three horizontal planes replace the two-plane threshold. Each plane is shorter than the one above it, and all three finish on the same right edge.

- Top plane: the audit, widest and open
- Middle plane: the working preview, narrowed to one page
- Lower plane: the launch, shortest and precise
- Shared right edge: one standard for every stage
- Equal gaps: a calm, repeatable process

The mark is still non-letter, still vector, and still clear at 16px.

## New palette

- Cream `#F6F1EA`
- Surface `#FFFFFF`
- Blush stone `#EADFD8`
- Ink `#2A2230`, deep aubergine instead of olive black
- Body `#57515E`
- Muted `#645D6B`
- Copper `#96523C`, used only as a precise accent

## New typography

- Display: Outfit, geometric and calm
- Body: Manrope, humanist and readable
- Data: IBM Plex Mono

Bricolage Grotesque, Geist, DM Sans and the previous olive and clay palette were removed from the site output.

## Updated files

- `brand/wexper-builds-mark.svg`, `wexper-builds-lockup.svg`, `wexper-builds-favicon.svg`
- `brand/logo-system.html`
- `IDENTITY.md` and `BRAND.md`
- `design/frames.html`, `site/index.html`, `dist/index.html`
- `tools/build-site.mjs`, `tools/make-touch-icon.mjs`
- `site/apple-touch-icon.png`

## QA

- Zero horizontal overflow at 360, 390, 768, 1440 and 1920px.
- Hero still fits one viewport at every tested size: 736/800, 780/844, 960/1024, 836/900 and 1016/1080.
- Lighthouse: 100 accessibility, 100 best practices, 100 SEO, zero failures.
- Browser console: zero errors.
- Static scan: no em dashes, emojis, prices, banned buzzwords, "Wexper Bids", old fonts or old palette values.
