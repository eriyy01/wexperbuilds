# CUT_THROUGH_REFINED.md

A restrained geometry refinement of the chosen mark. The concept is unchanged: two planes, a shared baseline, a clear reveal and opposite cuts. Only the proportions were tuned.

## Why

The shipped mark read unevenly at header size. The tall plane was 6 units wide, the lower plane 10, and the chamfers were mismatched (3x4 and 4x3). At 24px the lower block dominated and the cuts lost their rhythm.

## What changed

| | Shipped | Refined |
|---|---|---|
| Tall plane | `M6 2H9V22H3V6Z` | `M7 2H11V22H3V6Z` |
| Lower plane | `M11 14H21V19L17 22H11Z` | `M14 14H22V18L18 22H14Z` |
| Reveal | 2 units | 3 units |
| Plane widths | 6 and 10 | 8 and 8 |
| Cuts | 3x4 and 4x3 | 4x4 and 4x4 |

Both planes are now eight units wide, so the founder and the build carry equal weight. The cuts are identical 45 degree chamfers on opposite corners, and the wider reveal keeps the two planes separate at favicon size. Shared baseline stays at y22. Ink and paper are unchanged.

## What did not change

Name (Cut Through), meaning, palette, typography, no frame, no void, no effect. The rejected Threshold Void stays rejected.

## Applied files

- `brand/wexper-builds-mark.svg`
- `brand/wexper-builds-lockup.svg`
- `brand/wexper-builds-favicon.svg`
- `brand/cut-through-final.html`
- `design/frames.html` header mark
- `tools/build-site.mjs` and `tools/make-touch-icon.mjs`
- `site/index.html`, `site/favicon.svg`, `site/apple-touch-icon.png`, `dist/index.html`
- `BRAND.md`, `IDENTITY.md`, `CUT_THROUGH_FINAL.md`

The study used to choose this version is `brand/mark-refinement.html`. Earlier exploration sheets are historical records and keep their original geometry.
