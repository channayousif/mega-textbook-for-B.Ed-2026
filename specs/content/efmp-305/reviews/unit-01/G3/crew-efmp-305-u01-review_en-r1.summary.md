# EFMP-305 Unit 1: G3 English review, second and last cycle

**Disposition: escalate** (advisory). 11 blocking findings, 1 owner decision and 7 advisories are open. G3 stays open and
unsigned. Reviewer: `agent:claude-crew`, model claude-opus-5-6. Input: commit ceadc00c9, the same commit
that is live. Report: `crew-efmp-305-u01-review_en-r1.json`; it replaces `codex-01a17f6f.json`.

## What held up

- Repairs from the last report: the segregation task, RRQ 5, MCQ 10, the reading lists, the ERQ total and
  the opening wording are all fixed.
- All 14 content gates pass. My ten MCQ answers match the key.
- The live pages rendered with 0 defects at desktop and 360 px widths and in A4 print emulation.

## Blocking findings

| # | Where | Problem |
|---|---|---|
| Prior 8 | sources/unit-01.md | Four unread sources still have no retrieval attempt or date |
| Prior 9b | unit-assessment.mdx | Nine items sit outside the approved Bloom band; the gate cannot read this unit's blueprint |
| New 1 | topic-01 | The "UNESCO (2020)" definition is a close copy of UNESCO (2005), p. 13 |
| New 2 | topic-02 | The UNICEF passage is about parents' involvement, not out-of-school children |
| New 3 | topic-02, MCQ 9, RRQ 4 | The out-of-school claims for Pakistan have no source |
| New 4 | topic-02, RRQ 9, teacher notes | Hehir says "in most cases"; the unit drops that and wrongly says the report is unavailable |
| New 5 | topic-02, ERQ 5, MCQ 9 | The Sindh Act is said to "require" inclusion; it says the Government "shall endeavor", as Unit 5 teaches |
| New 6 | topic-02 | The six principles are not in the source given for them. Presence, participation and achievement, and Article 24, are missing, yet Units 5 and 6 say Unit 1 taught them |
| New 7 | topic-01, fig-U1-6 | The opening case is both a separate section and a back row; the alt says eight pupils, the picture shows four |
| New 8 | fig-U1-1 alt | Integration is described as "partial placement with adjustment", against the figure and the text |
| New 9 | both topics | Three approved worked examples and two approved key terms are missing |

## Owner decision

The review limit is used up (ADR-0019, and the one extra review in D-2026-0118 D). Please authorise one repair
of the list above and one more G3 review. For Prior 9b, also say whether the items move to the approved
Bloom band or the band is widened.

Details: `assessment-solutions.md`, `source-verification.md` and `limitations.md` in the evidence folder.
