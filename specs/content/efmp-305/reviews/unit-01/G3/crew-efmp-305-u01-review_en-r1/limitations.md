# Limits of this review

- **Render input.** Deployed SHA ceadc00c974557a5cf8e74ef7655601a2c0c7c37 equals the reviewed HEAD; the
  diff over the unit's English folder and its figure folder exits 0.
- **Print.** A4 was checked by print-media emulation at 794 px (0 clipped elements, all figures fit).
  No PDF was made (`--no-pdf`) and no printed page was viewed.
- **360 px.** fig-U1-6 and fig-U1-7 are blank boxes in the full-page narrow screenshots. Both load at
  desktop size and are `loading="lazy"`, so this is read as a screenshot effect; their display at
  360 px is unverified. The page has 0 px of horizontal overflow; wide schematics scroll in their own box
  and carry a "View full size" button.
- **Keyboard.** The code that makes overflowing regions focusable was read
  (`src/theme/DocItem/Content.tsx`, `markScrollableRegions`); it was not tested on the live page.
- **Answers section.** Since 2026-12-13 the site withholds it (`src/remark/withhold-answers.mjs`), so the
  answer key and the ERQ rubric table were reviewed in source only.
- **Dark mode** was checked by text geometry, not by eye.
- **Not reviewed:** the Urdu mirror, Units 2 to 6 beyond the passages quoted, and Study Studio material.
