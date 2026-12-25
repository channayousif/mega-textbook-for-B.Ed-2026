---
id: 20264610
title: Urdu figure labels read in the right direction, and three figure corrections
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 034
branch: fix/urdu-figure-geometry
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/034-backlog-tracking/tasks.md
  ticket: "#811, #859"
  adr: null
  pr: null
files:
  - scripts/fix-urdu-label-direction.mjs
  - tests/unit/urdu-label-direction.test.mjs
  - .claude/skills/generate-figures/references/bilingual-figures.md
  - static/img/figures/ (563 Urdu figures, light and dark)
  - static/img/figures/efmp-408/unit-05/fig-U5-6.svg
  - specs/content/efmp-302/figures/unit-04.md
tests:
  - tests/unit/urdu-label-direction.test.mjs
  - node scripts/measure-figure-text.mjs (every changed figure)
---

## Prompt

Check

(Work continued from the owner's "Ok" to the standards batch and its follow-up order. The owner then chose "Fix all 423", "Keep it, correct the note" for fig-U4-12, and "Yes, fix both" for the two mistakes.)

## Response snapshot

- #811 named misplaced shapes. Twenty of the 21 listed figures were compared with the English and none has one: the shared shapes are arrowheads and centred diamonds. The broken one, EFMP-301 fig-U4-1, was replaced by a picture earlier.
- The real fault was label direction: numbers, colons, commas and English words on the wrong side of the Urdu. A script fixes it without changing any wording. The first scan counted 423 figures; with end commas, minus signs and quoted English included it is 563 figures and 3,468 labels.
- Corrected on the way: EFMP-305 fig-U4-3 (the "40 cm" label was hidden under a panel), GQUR-300 fig-U5-6 (first row ran into the header), EFPG-401 fig-U2-7 (arrow colours), two licence figures (watermark position).
- The CI geometry check, which uses a wider Urdu font, then found six older layout faults, and they are repaired: EFMP-302 fig-U5-5, GICT-300 fig-U3-6, GNAS-301 fig-U3-2 and fig-U5-4 (now also right to left), GPKS-402 fig-U1-1 (labels hung off their boxes) and licence fig-C09-1. A reader without the Nastaliq font on their device sees the wider font too, so run `measure-figure-text.mjs` with and without `--ci-fonts`.
- GICT-300 fig-U1-3 and fig-U2-2 (both languages) had labels with no colour set, almost invisible in dark mode. They now use the ink colour. No other figure has this fault.
- Two mistakes in meaning: EFMP-408 fig-U5-6 now asks "Difficulty unsuitable?", so its arrows are right; EFMP-301 fig-U5-1 in Urdu names Thurstone and Cattell-Horn-Carroll again.
- EFMP-302 fig-U4-12 stays. Its prompt on file now says the teacher stands at the front, as drawn.

## Outcome

- Impact: closes #811 and #859.
- Tests: listed above; one figure per course and all special cases were looked at.
- Next: the content corrections (#844, #847, #849).

## Handoff (for CEO and agents)

- Shipped: the script, the corrected figures and the rule in the figure guide.
- Decisions to respect: run the script on every new or changed `.ur.svg`; never add `direction="rtl"` to a label.
- Pending: GQUR-300 fig-U5-6 in English still has its first row touching the header.
- Issues affected: #811, #859.
