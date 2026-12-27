# EFMP-407 Unit 6 (Urdu) - rendered-page inspection notes

## Input identity

- Deployed SHA (`~/deploy/deployed-sha`): 3f654d73f6a089e20dcb42c41ce4848834fb91fe.
- Review HEAD: 3f654d73f6a089e20dcb42c41ce4848834fb91fe (same commit).
- `git diff --quiet <deployed> HEAD -- docs/semester-3/efmp-407/unit-06
  i18n/ur/docusaurus-plugin-content-docs/current/semester-3/efmp-407/unit-06
  static/img/figures/efmp-407/unit-06/` exited 0, so the live site is the reviewed input.
- Command: `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-407 6 --locale ur --base
  https://textbook.com.pk --no-pdf --out <this folder>/renders`, exit 0, log
  `logs/render-review.log` (tool's own log `renders/render-inspect.log`, data
  `renders/render-inspect.json`). Browser: Chromium 149.0.7827.0, run 2026-12-27T22:40:46Z.
- Views: desktop 1280x900 full page, narrow 360x780 full page (device scale 2), A4 print
  emulation at 794px (measurements only; `--no-pdf` per the job brief, so no print image).
- Crops inspected by eye are in `renders/crops/` (made from the full-page PNGs with Pillow).

## What the tool measured

All six pages: visibleBroken=0, notServed=0, missingAlt=0, no skipped heading levels, no
horizontal overflow at 360px, tables fit (328/328), print clippedElems=0, every print figure fits.
SVG text geometry clean on all twelve `.ur` variants. Bare-URL link text in the reference lists
is the same in EN (advisory, not a translation matter). Dark variants report 0x0 in light mode
because they are hidden by design.

Print: topic-01 `fig-U6-2.ur.svg` measured w=2 in print emulation while the other print figures
measured 709-762px. Desktop and narrow views show it loaded and correct. This matches the G3
reviewer's lazy-load note for the same figure and is recorded as unverified for print, not as a
content defect.

## What I saw (by eye)

- Nastaliq body text and headings shape correctly; no overlapping heading lines on desktop or at
  360px (`crops/d-t01-top.png`, `crops/n-t01-top.png`). Urdu figures render with Urdu labels, the
  linear/circular diagram reads right to left, and the five-row cost table (fig-U6-2) and the
  label table (fig-U6-6) keep the EN row order with the first column on the right
  (`crops/d-t01-fig2.png`, `crops/d-t03-fig6.png`).
- Western digits, Rs amounts, «%» and the × / ÷ worked steps display in the right order
  (`crops/d-t01-fig2.png`).
- R-B1 (blocking, site CSS): on `unit-assessment` every MCQ card's number badge covers the first
  word of the Urdu stem: MCQ 1 shows «UN» for «UNEP», MCQ 2 hides «خطی», MCQ 3 hides most of
  «توانائی», MCQ 5 hides «خیرات», MCQ 6 covers «(2011)» (`crops/d-assess-mcq-badge.png`,
  `crops/d-assess-mcq3-6.png`, `crops/n-assess-0.png`). Cause: `src/css/custom.css:1273` gives
  `.self-check--inline .self-check__list > li` a physical `padding: ... 3.25rem` on the left,
  while the badge at line 1275 sits at `inset-inline-start` (the right in RTL). LTR is unaffected.
  Repair (outside this unit's files): `padding-inline-start: 3.25rem; padding-inline-end: 1rem`.
- R-B2 (advisory, site CSS): at 360px the option key «الف» wraps into «ال» / «ف» on two lines
  (`crops/n-assess-0.png`); `.self-check__key { min-width: 1.4rem }` (custom.css:1279) is too
  narrow for a three-letter Urdu key. Repair: `white-space: nowrap` on the key.
- R-A1 (advisory, corpus-wide markup): Latin citations ending in "n.d." inside Urdu sentences
  display with the closing full stop moved, e.g. «(.UNEP, n.d)» and «(.Ellen MacArthur
  Foundation, n.d)» (`crops/d-t01-top.png`, `crops/d-t01-mid.png`). 61 Urdu files in `i18n/ur`
  carry the same pattern, so this needs one corpus-level fix (an LTR isolate around the
  citation), not a unit edit.
