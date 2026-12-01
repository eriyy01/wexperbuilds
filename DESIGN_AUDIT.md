# DESIGN_AUDIT.md - Forensic Sample Analysis

Audited live via in-app browser + HTML fetch on 2026-11-30. All measurements are observed, not assumed.

## Sample 1: https://d-a-d.gr/en/ (D.A.D. / Dimitris, Greece)

### Visual layers
- Surface: warm light grey `#E4E4E2` body, near-black `#111` text. Ink-wash mountain / pine-branch artwork in greyscale behind the hero, full-bleed and bled to the edges.
- Type: display and headings in `Sporting Grotesque` (fallback `Manrope`), weight 400, tightly tracked. Observed h1 `39.2px / 39.2px lh / -2.35px ls`, h2 `35.2px / 35.2px lh / -2.11px ls`. Body `Manrope`. The giant "D.A.D." wordmark is an oversized logo treatment, not a text role, roughly 3x viewport gutter height.
- Grid: asymmetric. Left 55% carries eyebrow + headline + intro + black `LET'S TALK` button; right 45% carries four vertical hanging "tag" strips (CUSTOM WORDPRESS / UI/UX DESIGN / WEBSITE REDESIGN / TECHNICAL SEO) rendered as paper tags on a cord. Nav sits in a full-width bar with a solid black CONTACT capsule. Language toggle `EL / EN` at far right.
- Work section: three editorial project rows, each with a framed browser mock, category + location line, heading, short concrete description, service tags, and a `THE PROJECT'S STORY` link. Ends with `ALL WORK`.
- Services: a "Designing and building websites" statement followed by a clean four-item list with hairline separators and `More about X` links.
- Story: "An artist in the digital world" with `10 YEARS` / `100+ PROJECTS` stat pair and real employer names (Novidea, Lithos Digital).
- Close: "It starts with a conversation" + `LET'S TALK`.
- Footer: two-column PAGES / SKILLS link groups, real social links, legal row.

### Mechanics
- Custom theme JS bundle only. No GSAP, no Lenis. `scroll-behavior: auto`. Native scroll.
- Page height ~9331px, zero horizontal overflow.
- Reveals are modest; the choreography is carried by large-scale imagery, scale contrast, and generous section rhythm rather than heavy pinning.
- Mid-scroll shows a full-bleed ink-branch illustration on the same grey ground, used as a visual breath between chapters.

### Keep (adopt and elevate)
- **Oversized typographic wordmark as the hero's focal point.** Rebuild as a kinetic split-line / clip-path reveal driven by scroll progress.
- **Plain-spoken first-person credibility.** "I'm Dimitris. For ten years...", "I read and answer every message myself." Concrete, verifiable, human.
- **Stats as plain facts** (`10 YEARS`, `100+ PROJECTS`), not decorative badges.
- **Service tags as physical paper strips** with vertical text: a distinctive art-directed device instead of generic pill chips.
- **Asymmetric hero split** with intentional negative space on the right rather than a centered hero.
- **Real portfolio descriptions** that name the business, place, and the actual built feature (availability form, map, four-step booking).
- **One strong CTA repeated at boundaries** (hero, close, nav capsule), not scattered.

### Reject (fix in our build)
- Flat, near-monochrome palette with no accent tension: too quiet to hold attention in a scroll-driven build.
- Native scroll with no inertial weighting: feels ordinary.
- Repeating `More about X` link pattern across all four services: template cadence.
- Equal-weight three-project stack with identical framing: no scroll climax.
- Language toggle and footer link groups are fine structurally, but the overall section entries repeat a heading-first rhythm we must vary.

## Sample 2: https://two26.studio/ (Two26 Studio, Bucharest)

### Visual layers
- Surface: blush pink `#F8EEE8` body, saturated orange `#F04B15` display type, near-black pills and accents.
- Type: custom condensed display face `Mdnichrometest` (Webflow-hosted), weight 700, huge. Observed h1/h2 `88.9px / 71.1px lh`, weight 700. Body Arial fallback. Hero headline "LOOKING SUSPICIOUSLY GOOD" is set in two oversized lines, tight and nearly edge-to-edge.
- Art direction: cut-paper collage illustration of two figures, two cats, partial circular line motifs bleeding off both edges. A black "Independent studio" capsule overlaps the headline. A second line under the hero: "Branding & design / No funny business".
- Motion: a looping SVG marquee band reading `LET'S MAKE IT MAKE SENSE • GOOD LOOKS INCLUDED •`. Six small video loops in the about block. Project grid of six cards with hover image swaps (two stacked images per card: base + hover state). Testimonials section with large quote type, names, and roles. FAQ accordion with nine real questions including pricing and timeline objections.
- Nav: minimal top bar with white pill links `Work`, `About us`, centered `TWO 26` wordmark, hours `Monday-Friday 10:00-17:00`, black `Let's Talk` pill. Footer: "Okay, that's enough website" with split Inquiries / Job Applications emails and real socials.

### Mechanics
- GSAP 3.15 + ScrollTrigger + SplitText + DrawSVG + MotionPath + CustomEase/Bounce, plus Lenis 1.1.20 inertial scroll. This is the exact stack pattern our system calls for.
- Body font falls back to Arial, and body copy in the about block uses large orange type with per-word color shifts (black to orange) for emphasis.
- Marquee is an SVG textPath-style repeated track, a good velocity-band reference.
- Zero horizontal overflow. Lenis-locked document height (~700px) while virtual scroll drives the sections.
- Hover-state project cards are a real interaction, not a static grid.

### Keep (adopt and elevate)
- **Lenis + GSAP ScrollTrigger as the motion backbone.** Confirmed viable on a production marketing site.
- **SplitText-driven kinetic headline reveals** and per-word color shifts inside a statement paragraph.
- **Velocity-text marquee band** as a chapter separator.
- **Custom illustration/collage as the brand asset** instead of stock photography.
- **Hover-state project cards** with a second image, making the work grid interactive.
- **Nine-question FAQ that answers real objections**: price, existing brand, remote work, disliked concepts, involvement level, start date, small business, development, and even a personality question about the cats. This is the exact "map friction to UI" behavior our system demands.
- **Split contact emails** (inquiries vs job applications) removing ambiguity about where to write.
- **Playful, specific voice**: "Allergic to generic", "We checked. Unfortunately, yesterday is fully booked."

### Reject (fix in our build)
- Arial body fallback: weak. We lock a legible body face in `@theme`.
- Eyebrow + heading + description stack appears repeatedly ("A BIT ABOUT US", "FEATURED PROJECTS", "OUR SERVICES", "TESTIMONIALS", "FREQUENTLY ASKED QUESTIONS"). Our constitution forbids this pattern; entries must vary.
- Very high visual noise: illustration, cats, circles, marquee, six videos, six cards, five testimonials all compete. We borrow the energy but ration the density.
- Orange-on-blush body paragraphs in the about block are a contrast risk at smaller sizes. We enforce a 4.5:1 floor for secondary text.
- No transparent pricing answer in the FAQ, only "it depends". We resolve pricing friction with an actual transparent breakdown or package builder.

## Cross-sample verdict
Adopt: oversized type, asymmetric composition, real voice, interactive work grid, objection-answering FAQ, Lenis + GSAP choreography, custom art assets.
Reject from both: repeated eyebrow-heading-description openings, generic centered containers, low-contrast decorative text, passive single CTA placement.
Target synthesis: Sample 1's editorial restraint and concrete proof, escalated with Sample 2's motion system and personality. One accent color, one display face, one body face, locked tokens, four distinct scroll mechanics.
