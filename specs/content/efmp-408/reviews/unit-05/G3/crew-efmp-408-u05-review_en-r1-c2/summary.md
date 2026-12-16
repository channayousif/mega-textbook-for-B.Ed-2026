# Summary - EFMP-408 Unit 5 G3 English review, cycle 2

Reviewer: agent:claude-g3-reviewer | Model: claude-opus-5-5 (Claude Opus 5.5)
Reviewer run: claude session b547611f-b4d3-49b4-8dac-58cafca478f2 (crew job efmp-408-u05-review_en-r1)
Author runs reviewed: crew efmp-408-u05-author (38d4162d0), banner 156a5cb7c, repair a4f178a4a (#862). This
reviewer drafted, translated and repaired none of these bytes.
Reviewed commit: 298372f8736635c8da3823065137348b53b26de3 (input manifest: manifest.json, 99 inputs)
Rendered input: production https://textbook.com.pk at deployed SHA 2754df428478a2037dca4522b5a55cfc614cad51
(no diff from HEAD on docs/semester-4/efmp-408/unit-05/ and static/img/figures/efmp-408/unit-05/)
Report: specs/content/efmp-408/reviews/unit-05/G3/crew-efmp-408-u05-review_en-r1-c2.json
Supersedes for this unit: specs/content/efmp-408/reviews/unit-05/G3/crew-efmp-408-u05-review_en-r1.json (cycle 1, agy)

## Disposition: ESCALATE

Six blocking findings are open, and this is the second and last review cycle that ADR-0019 allows
without owner authorisation. A further repair and review cycle needs the owner's authorisation recorded
in `specs/decisions/log.md`. Every blocking finding has a precise location and a concrete repair, so a
bounded repair job is straightforward once authorised.

## Cycle-1 findings re-checked

- Uncertain (render and print not inspected): **closed**. The live site now matches HEAD for this unit,
  and the pages were inspected at 1280px, 360px and A4 print. The inspection found F-02, F-03 and F-06.
- Advisory (MCQ keys cluster on B): **still open** and recounted: 8 of 10, not 7 (carried as F-12).
- The cycle-1 report rated assessment, pedagogy and sources as passing. This cycle re-derived every
  answer and worked example and read the cited passages; the defects below were present then too.

## Blocking findings

1. **F-01 (topic-02.mdx:55)**: the outlier example claims the median "stays" and that the outlier
   left the median and mode untouched, but the median moves from 7.5 to 7.
2. **F-02 (fig-U5-6)**: the flowchart's last decision is inverted: "Difficulty suitable? yes" leads to
   "Revise its difficulty" and "no" leads to "Keep the item". The manifest prompt has the same error.
3. **F-03 (fig-U5-4)**: the "comparator" panel overlaps the "mark alone" panel and hides part of its text.
4. **F-04 (MCQ 6)**: the keyed option's "because" clause is false as a rule, and so is the key rationale.
5. **F-05 (topic-01.mdx:173-177, fig-U5-4)**: a mark of 58 is graded C and called a "middling failure",
   which contradicts the topic's own bandings (D = 50-59).
6. **F-06 (unit-assessment ERQ 5)**: the page overflows by 75px at 360px because the ERQ 5 table nested
   in its card does not scroll.

## Advisory findings

F-08 summative and Activity context mismatch in Topic 5.3. F-09 the item-decision advice diverges
from the guide it quotes. F-10 Seifert and Sutton chapter number (11, not 10) and the wording of the
attribution. F-11 the hec-2013-testdev bound note has no Unit 5 evidence. F-12 MCQ key clustering, Bloom
tags and the ERQ 5 rubric descriptor. F-13 wording slips.

## Criteria

| Criterion | Status | Basis |
|---|---|---|
| authority | pass | Guide Weeks 11-12 (4TH SEMESTER.txt:258-265) -> content-spec U5-01..U5-07 -> coverage matrix -> taught sections |
| sources | pass | All HEC, OpenStax and HEC 2017/USS claims verified (source-verification.md); advisories F-09 to F-11 |
| coverage | pass | Every sub-topic taught with a worked example and assessed |
| assessment | fail | F-04; all other keys and model answers re-derived and agree (assessment-solutions.md) |
| accessibility | fail | F-02, F-03, F-06 from the production render |
| readability | pass | HSC-level, plain register; advisories F-13 |
| pedagogy | fail | F-01, F-05 |

## Commands

validate:content, check:depth-gate, check:figures, check:no-em-dash, check:no-answer-keys,
check:docs-sync, check:bloom-bands, check:concept-graph: all exit 0. measure-figure-text (both font
modes) exit 0 on all 24 unit SVGs. render-review (render-inspect on production) exit 1 with 3 defects,
of which 1 is real (F-06) and 2 are lazy-loading artefacts. render-verify (targeted follow-up) exit 0,
and its screenshots show F-02 and F-03. check:content exit 0 (logs/check-content.txt).

This report is advisory. It does not certify the unit, does not tick G3 and carries no signature.
