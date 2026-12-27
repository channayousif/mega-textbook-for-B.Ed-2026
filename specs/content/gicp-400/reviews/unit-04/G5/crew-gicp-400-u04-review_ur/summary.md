# GICP-400 Unit 4 G5 Urdu review: summary

Disposition: **revise** (first G5 cycle). Advisory agent report; it does not tick G5 and is not signed.

| Criterion | Result | Why |
|---|---|---|
| authority | pass | Report covers Unit 4 only; no tracker, prose, bank or registry edit |
| sources | pass | Citations, URLs, dates and Article numbers match the English |
| coverage | pass | Same topics, SLO tags, figures and order |
| completeness | pass | Every heading, paragraph, item, key and rubric row is present |
| assessment | **fail** | A1, and S4, T1, T3 inside marking schemes |
| accessibility | **fail** | P1: question numbers cover the opening words |
| semantics | **fail** | S1 to S5 |
| terminology | **fail** | T1 to T5 |
| register | **fail** | R1: older academic register (D-2026-0119) |
| rtl | **fail** | P1; the rest of the right-to-left layout reads correctly |

Details, paired locators and suggested repairs: `findings.md`. Independent solution of the bank:
`assessment-solutions.md` (10 of 10 MCQs agree with both keys).

## What was checked

- Every line of the five Urdu pages against the English, and the 12 Urdu SVGs and the opening image.
- The live site, build `ceadc00c9`, whose Unit 4 files are identical to HEAD (`logs/render-review.txt`).
- Images opened: desktop, 360px and A4-width print captures, and figure close-ups. The desktop and
  360px captures were read in part; the print captures were read for all five pages.
- `npm run check:content`: all gates pass (`logs/check-content.txt`).

## Limits

- G3 for this unit is an owner desk sign-off, a human record. The validator accepts only an agent G3
  report as a G5 dependency, so this report cannot be accepted by it as things stand.
- The report cites that desk record as `g3_report`. Its inputs match the current files.
- `commit:c244062b` is the provenance the job gave. It only added the banner; the translation is
  `20b399f7e` (2026-11-06).
- The translator's handoff showed the answer key before the questions were solved.
- Print was viewed as one continuous A4-width page in print style, not as paginated PDF, so page
  breaks were not checked.
- The National Assembly page was opened for this review. The Constitution, Abbas (2023) and the
  Election Commission report were not; the G3 `source-verification.md` covers them.
- Four of the unit's source notes are missing from the input manifest because `citedKeysFor` cuts
  hyphenated keys short. A change to those notes would not make this report stale.
