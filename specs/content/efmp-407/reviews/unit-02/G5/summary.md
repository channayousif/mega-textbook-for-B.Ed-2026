# EFMP-407 Unit 2 - Independent G5 Urdu review

- Course: EFMP-407 (Education for Sustainable Development)
- Unit: Unit 2, Principles and Frameworks of ESD
- Stage: G5 Urdu review
- Reviewer: `agent:claude-crew`
- Reviewer run: `crew-efmp-407-u02-review_ur`
- Translator provenance: `commit:c4169b52d0504514748adb8cdd612682f024cba9`
- Disposition: **revise** (advisory; unsigned; no tracker or gate change)
- Report: `specs/content/efmp-407/reviews/unit-02/G5/crew-efmp-407-u02-review_ur.json`

## Result

The Urdu mirror is complete and faithful. All six files mirror the English structure exactly
(headings, paragraphs, lists, table rows, links, figures and bold spans), all four approved
sub-topics are taught and assessed, the 10/10/5 bank keeps its option order, marks and Bloom
tags, and the ten MCQs were independently answered with 10/10 agreement with both keys. The
rendered Urdu pages pass at desktop, 360px narrow and A4 print geometry, and the six Urdu
schematics are correctly mirrored and legible.

The one blocking issue is register. This unit was translated on 2026-11-07, before style
guide v4.7 and D-2026-0119 (2026-12-24). It has not been rewritten since its English review
passed on 2026-12-27, so it does not yet meet the current register: technical terms are not
bracketed with their English on first use in a topic, and the first-person self-assessment
lines use masculine-only address where the model unit uses the allowed slash form. D-2026-0119
item 6 makes this rewrite the next step. This is a bounded register pass; it must not change
facts, numbers, hedges or sources.

## Criteria

| Criterion | Status | Basis |
|---|---|---|
| authority | pass | Approved guide scope and both SLOs retained; G3 inputs are current |
| sources | pass | Three bound sources, citations, page locators and hedges retained |
| coverage | pass | All four sub-topics taught and assessed; exact structural parity |
| assessment | pass | 10/10/5, 100 marks, option order and tags; independent solve agrees |
| accessibility | pass | Urdu alt text, SVG title/desc, measure exits 0, no clipping or overflow |
| completeness | pass | Six files, no stubs, all sections mirrored |
| semantics | pass | No material divergence; six advisory wording notes |
| terminology | pass | Six key terms bank-backed; assessment and systems terms consistent |
| register | **fail** | Pre-v4.7 register; missing first-use English brackets and neutral checklist address |
| rtl | pass | Nastaliq shaping, bidi, numerals, RTL tables, no clipping; figure flags are tool false positives |

## Blocking finding

R1/R2/R3 at `specs/content/efmp-407/reviews/unit-02/G5/logs-crew-efmp-407-u02-review_ur/register-findings.md`:
the unit needs the v4.7 register rewrite, including first-use English brackets for the domain,
competency and systems terms, and `سکتا/سکتی` in the self-assessment checklist lines. The
rewrite is a separate content job; this review does not edit the unit.

## Advisory notes

- Six small semantic/wording observations (S1-S6 in semantics-comparison.md); none changes a
  fact, number or hedge.
- The G4 handoff's 25 proposed terms remain owner decisions; the frozen bank was not changed.
- render-inspect's six "overlaps the wordmark" flags are false positives of its one-sided
  test. Visual crops show the captions and the wordmark separated, and
  measure-figure-text.mjs exits 0 on all twelve Urdu SVGs in both font modes.
- The G3 dependency is a human desk sign-off, so the automatic signed-report path cannot
  consume it; this review records the human-path dependency and certifies nothing.
- `--no-pdf` means print evidence is the print-media geometry log, not a rendered A4 image.

## Evidence

- Manifest: `specs/content/efmp-407/reviews/unit-02/G5/crew-efmp-407-u02-review_ur/manifest.json`
- Commands and inspection notes: `logs-crew-efmp-407-u02-review_ur/`
- Renders and crops: `renders-crew-efmp-407-u02-review_ur/`

No G3/G5 status, tracker row, translation status, registry entry or publication state was
changed. This report is advisory until protected qualification and acceptance exist.
