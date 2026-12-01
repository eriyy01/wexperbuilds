# FRAMED_CUT_STRUCTURE.md

Structure is locked and applied to the live site. Color was decided separately in `COLOR_DECISION.md`.

## Chosen structure

V1 Classic, refined with true opposing chamfers. Sheet: `brand/framed-cut-design.html`.

Exact 24 unit geometry:

- Frame: `x 1, y 1, width 22, height 22, radius 2, stroke 1`
- Tall plane: `M8 5H11V19H5V8Z`, a 6 by 14 plane with a 3 unit clipped top corner
- Lower plane: `M13 13H21V16L18 19H13Z`, an 8 by 6 plane with a 3 unit clipped bottom corner
- Reveal between planes: 2 units
- Shared baseline: y 19
- Inner padding from frame: 2 units

## Assets

- `brand/framed-cut-mark.svg` - mark only, transparent background
- `brand/framed-cut-lockup.svg` - horizontal lockup with 12px gap
- `brand/framed-cut-favicon.svg` - favicon with outer tile radius 4 and inner frame radius 2

## Lockups

Horizontal: mark 24px, gap 12px, Outfit SemiBold 16px at -0.04em tracking.
Stacked: mark 48px, wordmark centered below.
Reversed: same geometry, inverted value, held as a structural option only.

## Sizing

Minimum 16px. Below 16px use the favicon version. Approved sizes are 16, 24, 32, 48, 96 and 180px.

## Clear space and rules

Keep one frame width of clear space outside the frame. Never rotate, crop, outline, stretch, add text inside, fill the reveal, or introduce a third plane.

## Meaning

Frame is the studio's standard. Tall plane is the founder. Lower plane is the build. The two-unit reveal is the clinic's own space. Opposite chamfers imply direction from discovery to launch without an arrow.

## Note

OpenPencil was disconnected, so the mark was drawn as a hand-built SVG and inspected at multiple sizes. No site layout, copy, palette or typography was changed.
