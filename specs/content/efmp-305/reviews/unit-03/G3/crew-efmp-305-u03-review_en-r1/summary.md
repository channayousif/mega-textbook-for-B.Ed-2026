# Independent Review Summary: EFMP-305 Unit 3 (English, G3)

**Course**: EFMP-305 (Inclusive Education, B.Ed 4-Year Semester 2)
**Unit**: Unit 3, Inclusive Teaching Strategies
**Stage**: G3 (English independent review, ADR-0019)
**Reviewer**: `agent:claude-crew`, run `crew-efmp-305-u03-review_en-r1`
**Reviewed commit**: `245ed1349b4010c06f2fabf575be43a924e50537`
**Disposition**: `pass` (advisory only; no certification claimed)

## What this run did

This is the second and final ADR-0019 cycle for the unit. The prior report
(`20261122T175629Z-g3-desk-ced68686.json`, disposition `revise`) was checked finding by finding
against the current bytes, and the unit was re-reviewed from a clean-tree manifest of 107 bound
inputs prepared with `scripts/review-evidence.mjs prepare EFMP-305 3 G3`.

All seven contract commands were run and exited 0: `validate:content`, `check:depth-gate`,
`check:figures`, `check:no-em-dash`, `check:no-answer-keys`, `check:docs-sync`, and `render-review`
(`scripts/render-inspect.mjs EFMP-305 3 --base https://textbook.com.pk --no-pdf`, 0 defects, 12 PNGs
at 1280x900, 360x780 and A4 794). `measure-figure-text` exited 0 on all 24 unit SVGs in both the
default and `--ci-fonts` modes. The full 14-gate `npm run check:content` suite passed.

## Prior findings

1. **Blocking, repo-wide gate exit codes** (EFMP-305 Unit 6 depth, EFMP-304 alt text): **resolved**.
   `check:depth-gate` and `check:figures` now exit 0; all 14 content gates pass.
2. **Uncertain, unverifiable source full text**: **resolved as reported**. Three of the five sources
   (`subandiyah2025`, `serman2026`, `cast2024`) were retrieved on 2026-11-03 and are bound with
   excerpts that support the prose; the two subscription works (`vernon2020`, `florian2014`) remain
   declared under `## Unverifiable sources` per `D-2026-0001`, and the prose stays inside the
   declaration. The reported condition (no full text retrieved, no excerpts bound) no longer holds.
3. **Advisory, terminology banking**: **resolved**. The nine EFMP-305 pairs are banked in
   `specs/content/terminology.csv` (lines 133-141) and `concepts/unit-03.md` reaffirms that G4
   translators must use them.

## New advisory findings (none blocking)

- **Numeric consistency.** The photosynthesis class is 51 in the prose and the unit assessment but
  50 in `fig-U3-6`, its alt text and its manifest row; the first-time planning cost is "about 25
  minutes ... about 3 minutes" in `topic-01.mdx:255-259` but "20 minutes ... about 5 minutes" in
  `topic-03.mdx:175-176` and the unit summary; and `topic-02.mdx:36` says "Four boys did the work of
  twenty-nine" in a class of 58 with five benches of six described. Locations and repair suggestions
  are in the report.
- **Spec metadata drift.** `content-spec.md:422` maps `florian2014` to U3-1 and U3-3, while
  `coverage/unit-03.md:19` and `sources/unit-03.md:34` map it to U3-1 and U3-4.
- **Stale excerpt note.** `sources/texts/serman2026.md` says the unit prints the authors without
  initials; the unit now prints "Serman, S., & Ningrum, E. S. C.".
- **Bare-URL link text** in the three Further reading lists (render-inspect: 3/3/2), a screen-reader
  host text and a course convention elsewhere.

## Criteria

`authority`, `sources`, `coverage`, `assessment`, `accessibility`, `readability` and `pedagogy` all
pass. The guide's Weeks 5-7 leaves are covered by U3-1 to U3-5; the 10/10/5 bank was solved
independently (10/10 MCQ agreement) and the schemes and rubrics check out; the five approved
misconceptions are named and corrected; the rendered pages and print view are clean.

This report is advisory. It does not certify the unit, sign anything, append a tracker row, change
`translation_status`, alter the registry, merge, or publish.
