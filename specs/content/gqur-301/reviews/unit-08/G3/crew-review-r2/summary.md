# GQUR-301 Unit 8 independent G3 review, cycle 2 (advisory)

Disposition: **escalate**. G3 stays open and unsigned. This report certifies nothing and
authorises no publication. Report: `specs/content/gqur-301/reviews/unit-08/G3/crew-gqur-301-u08-review_en-r1.json`.
Supersedes, as the latest cycle, `20261127T192818Z-g3-desk-245d174f.json` (earlier reports are unchanged).

- Reviewer: agent:claude-g3-reviewer, Claude Code session 18b72765-b1e2-4941-b38b-e7aa76ac93e8, model claude-opus-5-5.
- Author identity as supplied by the parent: commit:eb2349bff27cdd259cf2f0d8154dfd03371d0ab4. This session drafted none of the unit.
- Reviewed checkout and rendered input: 7577668fd38ec76cb626f91ee53e38fb3c1d02ba (HEAD and deployed SHA; `git diff --quiet` over the unit's English dir and figure dir exited 0).

## Why escalate

This is the second and last repair/review cycle under ADR-0019. The three blocking content
defects from cycle 1 (F1-F3) and the flowchart scope problem (F4) are fixed. What remains cannot
be cleared by another author pass alone:

- **F6, uncertain (authority):** Unit 8 G1 is still open in tasks.md, and D-2026-0070 advises a
  fresh GQUR-301 intake before G3. No later intake decision exists. Owner/evaluator action.
- **F8, uncertain (sources):** no bound Lane Chapter 5 passage, yet coverage rows U8-01/U8-02 and
  Topics 8.1/8.2 rely on `lane2023`; the bound OpenStax excerpt also omits the Addition Principle
  that Topic 8.3 cites. Live pages, fetched 2026-12-27, support every attributed claim, but the
  passages must be bound under `sources/texts/` before a pass can rest on them.
- **F5, uncertain (provenance):** the author identity is a commit, not an author run; the later
  SVG redraw commit e86e29ce9 is not named; the parent passed no prepared frozen bundle (this
  reviewer prepared it on a clean checkout).

Any further G3 cycle needs owner authorisation recorded in `specs/decisions/log.md`.

## Criteria

| Criterion | Status | Basis |
|---|---|---|
| authority | unverified | F6, F5; guide `2nd 2026.txt:479-482` matches content-spec Unit 8 and the three topics |
| sources | unverified | F8; OpenStax bound excerpt supports 8.1/8.2; Lane and the Addition Principle only by unbound retrieval |
| coverage | pass | U8-01..03 each taught in an Explanation section and assessed (MCQ 1-10, RRQ 1-10, ERQ 1-5) |
| readability | pass | situations before formulas, small listed cases, misconceptions named |
| pedagogy | pass | F1/F3/F4 fixed; activities feasible with listed materials (advisory A4) |
| assessment | pass | 25 bank items solved answer-blind, all agree; topic summatives agree; blueprint Analyze+ item present (ERQ 3, ERQ 5) |
| accessibility | pass | live render: alt text on all 9 figures, heading order clean, 360px tables/figures scroll with labels, A4 print no clipping |

## Advisory (not blocking)

- A1: Topic 8.3 Summary says "If order does not matter, use C(n, r)" without the "items cannot repeat" condition the table and flowchart now state.
- A2: Further reading calls Lane's Chapter 5 "Permutations and Combinations"; the chapter is "Probability" and P&C is one of its sections.
- A3: At 360px the SVG figures keep their 780px width inside a horizontal scroller; the flowchart's decision column is off-screen until the reader scrolls or uses "View full size". The alt text carries the meaning.
- A4: The Topic 8.3 card-sort activity and the teacher notes ask for six problem cards per group but give no card set; supplying six sample cards would make it ready to use.

## Checks

validate:content, check:depth-gate, check:figures, check:no-em-dash, check:no-answer-keys,
check:docs-sync all exit 0; render-review (render-inspect.mjs against https://textbook.com.pk,
chromium 149, --no-pdf) exit 0 with 0 defects. Logs and PNGs are hashed in the report.
