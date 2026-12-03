# CUT_THROUGH_REFINED.md

Two restrained geometry passes on the chosen mark. The concept is unchanged: two planes, a shared baseline, a clear reveal and opposite cuts. Only proportions were tuned.

## Pass one

The shipped mark read unevenly at header size. The tall plane was 6 units wide, the lower plane 10, and the chamfers were mismatched (3x4 and 4x3). Both planes were set to 8 units with matched 4x4 cuts and a 3 unit reveal.

## Pass two, final

The 3 unit reveal broke the underlying rhythm. The geometry now runs on a strict 4-8-4-8 module, with 2 unit margins on each side of the 24 unit grid.

| | Shipped | Final |
|---|---|---|
| Tall plane | `M6 2H9V22H3V6Z` | `M6 2H10V22H2V6Z` |
| Lower plane | `M11 14H21V19L17 22H11Z` | `M14 14H22V18L18 22H14Z` |
| Reveal | 2 units | 4 units |
| Plane widths | 6 and 10 | 8 and 8 |
| Cuts | 3x4 and 4x3 | 4x4 and 4x4 |
| Margins | uneven | 2 units each side |

A 4 unit cut, 8 unit tall plane, 4 unit reveal and 8 unit lower plane gives the mark a logical grid. The reveal reads clearly at favicon size, and the two planes stay optically equal. Shared baseline stays at y22. Ink and paper are unchanged.

## What did not change

Name (Cut Through), meaning, palette, typography, no frame, no void, no effects. The rejected Threshold Void stays rejected.

## Applied files

- `brand/wexper-builds-mark.svg`
- `brand/wexper-builds-lockup.svg`
- `brand/wexper-builds-favicon.svg`
- `brand/cut-through-final.html`
- `design/frames.html` header mark
- `tools/build-site.mjs` and `tools/make-touch-icon.mjs`
- `site/index.html`, `site/favicon.svg`, `site/apple-touch-icon.png`, `dist/index.html`
- `BRAND.md`, `IDENTITY.md`, `CUT_THROUGH_FINAL.md`

Comparison studies: `brand/mark-refinement.html` (pass one), `brand/mark-refinement-2.html` (pass two). Earlier exploration sheets are historical records and keep their original geometry.
