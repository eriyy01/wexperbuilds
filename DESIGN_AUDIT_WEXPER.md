# DESIGN_AUDIT_WEXPER.md - Design canvas audit and de-slop iterations

Tool note: OpenPencil MCP is not installed in this session. Figma MCP was connected and a file was created, but the Starter plan hit its tool-call limit before canvas composition. The design phase was therefore executed as a local design canvas at `design/frames.html`, containing the logo mark, favicon, token board, and exact 1440px and 390px frames. Both frames were inspected in the in-app browser. All measurements below are observed from computed styles.

## Foundations

- Mark: two offset precision bars forming an architectural corner, solid `#111111`, no letters, no gradient, no shadow. Checked at 16px, 22px and 96px. Legible at 16px.
- Favicon: inline SVG on a `#FAFAFA` rounded square. Apple touch icon exported at 180x180.
- Tokens: page `#FAFAFA`, surface `#FFFFFF`, specimen `#F4F4F5`, hairline `#E4E4E7`, text `#111111` / `#52525B` / `#71717A`, action `#111111` hover `#27272A`. Mono labels `#71717A` at 11px with `0.08em` tracking.
- Contrast: primary text on page approximately 19:1, body approximately 7.2:1, meta approximately 4.7:1. No low-opacity text.
- Type: Inter for headings and body, JetBrains Mono for technical labels. Desktop H1 56px / 60.48px / -1.96px, H2 32px. Mobile H1 34px / 38.08px / -1.02px, H2 28px. Body 16px / 25.6px.
- Spacing: container 1040px, 24px mobile gutter and 32px desktop gutter, sections 112px desktop and 80px mobile, 24px card padding desktop and 20px mobile. Hairline separators between major sections.
- Heading order verified: one H1, four H2, eight H3, no skips.
- Zero horizontal overflow in both frames. Desktop hero fits 1440x900, mobile hero fits 390x844.

## De-slop iteration 1 - status chrome and numbered eyebrows

User feedback: the green-dot availability pill and the `01 / WHY CLINICS LOSE MOBILE TRAFFIC` label read as AI slop.

Changes:
- Removed the availability pill, the green status dot, and the status color token entirely.
- Removed all three section-level mono eyebrows above the H2 headings.
- Hero now opens directly with the H1. Sections now open directly with their H2.

Verification: `pillCount: 0`, `sectionEyebrows: 0`.

## De-slop iteration 2 - repeated card-grid cadence

UIverse reference signal: restraint and one strong action instead of repeated identical shells.

Changes:
- Problem section: three white cards replaced with three hairline-topped editorial columns, each carrying only an index, a title and a paragraph. No boxed cards.
- Process section: three cards replaced with a vertical numbered step list separated by hairlines, using large mono numerals. It no longer repeats the problem-section geometry.
- Work section: the mono tag above each card title was removed and moved into the card footer as factual metadata beside the status chip. Cards now read title, description, then evidence.

Verification: `problemItems: 3`, `steps: 3`, card footer tags present, no eyebrow-above-heading pattern in cards.

## De-slop iteration 3 - centered CTA card and duplicated ornament

User feedback direction: continue de-slopping.

Changes:
- Final CTA: removed the centered bordered card with its nested centered paragraph. Replaced with a plain left-aligned statement on the same 1040px rhythm, with generous whitespace and a single primary action.
- Retained only the two CTA helper lines required for the Instagram desktop fallback, since they solve a real routing problem rather than decorate.
- Removed all unused CSS for the deleted pill, dot and centered card.

Verification: `.final` render inspected at 1440px, heading and action left-aligned, no nested card shell.

## Remaining intentional deviations from the original brief

The brief prescribed the availability pill, green dot and numbered section eyebrows. The user explicitly rejected those as AI slop, so iteration 1 overrides the brief. The brief also prescribed three white problem cards, three white process cards and a centered final card. Iterations 2 and 3 override those for the same reason. All prescribed core copy, CTAs, routing, tokens, logo spec and section content remain unchanged.

## Phase 7 verification

- Static scan: zero em dashes, zero emojis, zero banned buzzwords, zero prices, zero "Wexper Bids", zero `transition: all`, zero low-opacity text in `site/`.
- Viewport harness at 360, 390, 768, 1440 and 1920: zero horizontal overflow. H1 renders 34px at 360/390, 38.4px at 768, and 56px at 1440/1920. H2 renders 28px on mobile and 32px on desktop. Mono labels hold at 11px with 0.88px tracking. Minimum interactive height is 44px at every width.
- Heading order: one H1, four H2, eight H3, no skips. Skip link present. Decorative SVGs hidden from assistive tech.
- Copy-handle interaction: button text changes to `Copied`, `aria-live="polite"` announces the result, and the accessible name now matches the visible label in both idle and copied states.
- Lighthouse: accessibility 100, best practices 100, SEO 100, zero failures.
- Browser console: zero errors.
- Performance: DOMContentLoaded approximately 343ms, load approximately 350ms, first contentful paint approximately 412ms on the local server. Trace long-task blocking approximately 29ms on warm reload. No layout-shift entries observed, so CLS is 0.
- Touch icon: 180x180 PNG with rounded corners, verified visually.

## Restrained motion pass

- Scrolling remains native. No scroll-jacking, parallax, GSAP or Lenis is present in the output (`window.gsap` and `window.Lenis` both undefined).
- A 9-line vanilla `IntersectionObserver` adds `is-visible` once per section and immediately unobserves it. No JS library is loaded.
- Sections reveal with `opacity: 0 -> 1` and `translateY(10px -> 0)` over `300ms cubic-bezier(0.16, 1, 0.3, 1)`. Observed computed transition exactly matches that curve.
- Cards and problem items use `border-color` transitions at 150ms. Primary buttons move to `translateY(-1px)` on hover with the background shifting to `#27272A`; verified in the browser.
- `prefers-reduced-motion` disables smooth scrolling, collapses transitions, and forces all sections to `opacity: 1` and `transform: none`. The observer is skipped entirely under reduced motion.
- A `js` class on the document root ensures sections stay visible when scripting is unavailable.
- Lighthouse remains 100/100/100 with zero failures after the motion pass.

