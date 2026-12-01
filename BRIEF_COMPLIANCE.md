# BRIEF_COMPLIANCE.md - QA findings for prescribed "Wexper Builds" copy

Scope: static review of the fixed brief only. No code inspected, no code written. Copy is treated as locked, so items marked PRESCRIBED EXCEPTION are reported for awareness, not for rewrite.

## Scan: copy-level constraints

- Brand - "Wexper Builds" is the only brand form; "Wexper Bids" absent. PASS
- All strings - zero em dash characters. PASS
- All strings - zero emoji / stars / sparkles. PASS
- All strings - zero banned buzzwords (elevate, unlock, seamless, game-changer, revolutionize, cutting-edge, skyrocket, craft your vision, and the AGENTS.md ASL list). PASS
- All strings - zero prices / £ amounts. Numbers present ("2", "48 hours", "60s", "01/02/03") are counts, time, and step indices, not pricing. PASS
- All sections - no eyebrow + heading + description stack prescribed. PASS
- Media/motion - no stock doctor/clinic/laptop photos and no autoplay video, blobs, carousels, custom cursors, or bouncy animation prescribed. PASS

## Findings - location - issue

- Hero H1 / Section 01 H2 / Section 02 H2 / Section 03 H2 / Final CTA H2 - sentence case, not Title Case required by web-design-guidelines. PRESCRIBED EXCEPTION, do not change.
- Hero subhead - "We turn..." is first person; guidelines say avoid first person. PRESCRIBED EXCEPTION, do not change.
- Primary CTA / button copy - straight quotes around AUDIT; guidelines prefer curly quotes. PRESCRIBED EXCEPTION if copy is locked, otherwise use curly quotes.
- Global structure - brief supplies no eyebrows, so implementation must NOT introduce an uppercase eyebrow + H2 + centered 2-line subtitle above any section.
- Global layout - no cookie-cutter identical `px-6 max-w-7xl mx-auto` on every section; vary full-bleed, offset, and asymmetric rhythm.
- CTA helper "muted line" - "muted" must be a dedicated high-legibility token at >=4.5:1, never `opacity-30/40/50`; primary text >=7:1.
- CTA helper "Copy handle" - inline button must be a real `<button type="button">`, min 44px x 44px tap target, keyboard focusable, with a visible `:focus-visible` ring that is not clipped by the line box.
- CTA helper "Copy handle" - copy confirmation (e.g. "Copied!") must be announced through `aria-live="polite"`; do not rely on label text swap alone.
- CTA helper "@wexper_builds" - wrap the handle with `translate="no"`; give Copy handle a descriptive accessible name such as "Copy Instagram handle @wexper_builds".
- Primary CTA / "View Selected Work" / "Message AUDIT" - "View Selected Work" is navigation so `<a>`; DM actions are external navigation so `<a>` with `target="_blank" rel="noopener noreferrer"` (or `<button>` only if JS-driven). Never `<div onClick>`.
- Section 03 steps 01/02/03 - render step titles as `<h3>` or equivalent, not styled spans, to keep the heading hierarchy honest.
- Global - exactly one `<h1>`; the four section titles at `<h2>`; all card and step titles at `<h3>`.
- Global - semantic `<header>`, `<main>`, `<section>`, `<footer>` plus a skip link to main content; `scroll-margin-top` on any heading anchors.
- Global - decorative SVGs `aria-hidden="true"`; meaningful images need `alt`, explicit `width`/`height`, and `loading="lazy"` below the fold.
- Global - all interactive elements need `:focus-visible` states and `hover:` feedback with increased contrast; never `outline-none` without a replacement.
- Global - honor `prefers-reduced-motion`; animate `transform`/`opacity` only; never `transition: all`.
- Global - `touch-action: manipulation`, intentional `-webkit-tap-highlight-color`, `env(safe-area-inset-*)` on full-bleed areas, and `overflow-x` control so there is no horizontal overflow from 360px to 1920px.
- Global - `text-wrap: balance` on headings; handle long content with `min-w-0` / `break-words`.

## Must implement checklist

- [ ] Copy verbatim. No em dash, emoji, buzzword, price, "Wexper Bids", or invented eyebrow anywhere.
- [ ] One H1; four H2 section titles; H3 for all cards and the 01/02/03 steps.
- [ ] "Copy handle": real `<button>`, >=44x44, `:focus-visible` ring, `aria-live="polite"` status, descriptive accessible name, handle wrapped in `translate="no"`.
- [ ] Correct elements for CTAs: `<a>` for navigation and external DM links with `target`/`rel`, `<button>` only for true actions.
- [ ] Contrast floor: primary >=7:1, secondary >=4.5:1, no low-opacity text utilities.
- [ ] Semantic landmarks + skip link; `scroll-margin-top` on heading anchors.
- [ ] Decorative SVG `aria-hidden`; images with `alt`, `width`/`height`, and lazy loading below fold.
- [ ] `:focus-visible` and `hover:` states on every interactive element; no bare `outline-none`.
- [ ] `prefers-reduced-motion` honored; `transform`/`opacity` animations only; no `transition: all`.
- [ ] `touch-action: manipulation`, safe-area insets, no horizontal overflow at 360/390/768/1440/1920px.
