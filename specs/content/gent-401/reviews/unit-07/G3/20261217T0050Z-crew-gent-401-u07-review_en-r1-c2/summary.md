# GENT-401 Unit 7 G3 English review, cycle 2 of 2 (advisory)

- Reviewer: `agent:claude-crew` (claude-opus-5-5), crew job `gent-401-u07-review_en-r1`, session `231a69a4-a156-4b0f-ab77-21285a77a53d`. This reviewer drafted and repaired none of the reviewed bytes.
- Reviewed commit and rendered input: `275f71dbbb28830d5fc2e917fe1ee6f0dd6b754f`, the SHA deployed to https://textbook.com.pk. The unit's English and figure directories are identical between the deployed SHA and HEAD.
- Input manifest: `manifest.json` (93 inputs). Previous report checked: `../20261202T210304Z-g3-desk-b20848c7.json` (same findings as `../20261127T192818Z-g3-desk-ccff9884.json` and `../crew-gent-401-u07-review_en-r1.json`).
- Disposition: **escalate**. All 10 earlier blocking and uncertain findings (F1-F10) are fixed. A sentence added during the repair has no support in its source (N1, blocking). This was the last repair cycle ADR-0019 allows, so N1 goes to the owner.
- Report: `../20261217T0050Z-crew-gent-401-u07-review_en-r1-c2.json`. It is advisory and unsigned. It does not certify G3, and no tracker gate was ticked.

## Criteria

| Criterion | Status | Basis |
|---|---|---|
| authority | pass | Guide Weeks 14-15 leaves = content-spec U7-01 to U7-06; Create item present (ERQ 5) |
| coverage | pass | Each leaf taught under its own Explanation heading with a worked example |
| sources | fail | N1: Blair (2021) claim at topic-02.mdx:36 is not in the abstract. All OpenStax claims were re-read live and are supported |
| readability | pass | Plain HSC-level prose; A2/A3 fixed |
| pedagogy | pass | Worked examples now consistent (F1-F3); advisories N4, N5, N9 |
| assessment | pass | MCQs solved blind, all keys agree; tasks match rubrics (F4, F5); advisory N3 |
| accessibility | pass | Live render on desktop, at 360 px and in A4 print: no skipped headings, alt text everywhere, tables scroll with keyboard access, nothing clipped; every figure loads once scrolled into view |

## Earlier findings checked against current files

F1 through F10 are fixed. So are A1-A4 and A6-A8. A5 is only partly fixed: in the coverage matrix, U7-06 still maps to Blair, but the Communication skills section does not cite Blair. The A4 repair added the sentence behind N1.

## Blocking (repair request for the owner)

- **N1** `topic-02.mdx:36`: "Blair (2021) finds that practising pitches in teams builds student confidence in structuring ideas and handling critique." The abstract, the only part of the study that was read, reports a 25-student survey. Students rated the team pitch assignment fun, helpful and satisfying, and said they would take similar courses. The abstract measures nothing about confidence, structuring ideas or handling critique. Restate what the abstract reports or remove the sentence (the Urdu mirror's matching sentence needs the same fix).

## Advisory

- N2 `topic-01.mdx:71` overstates the Yuwono & Rachmawati review: the abstract says nothing about acting "early", and it says identifying, assessing and mitigating together improve operations.
- N3 The ERQ 5 rubric does not score the scaling strategy the task asks for. In ERQ 3, the 1-mark descriptor "missing or vague presentation" overlaps the 0-mark "None".
- N4 The skill labels in fig-U7-4 do not match the four skills the topic teaches.
- N5 The fig-U7-3 caption says to spend "most of the time" on problem and solution, but the worked example spends 60 of 180 s on them.
- N6 "Built across Units 2 to 7": the course project first appears in Unit 4.
- N7 render-inspect logged two "image did not load" defects. Both came from lazy loading below the fold. A scroll check shows every figure loads, and the served bytes match HEAD. At 360 px, fig-U7-1 and fig-U7-3 render small, but each has a View full size link.
- N8 The `## Unverifiable sources` entry for mellor-2009 gives no retrieval attempts, date or owner authorisation.
- N9 The teacher notes cite a "weekly total" check that Rukhsar's case does not contain.
- N10 "A twenty-slide pitch usually fails" goes further than OpenStax 7.3, which also says ten to twenty slides can explain a company. topic-02 also repeats the list of investor interests at lines 56 and 66.

## Evidence

- `logs/`: the six mandatory checks, `build-content-status` and `check-content` (all exit 0), `render-review.txt` (render-inspect on the live site, exit 1 for N7), `render-review-figures.txt` (scroll check, exit 0, script `figure-scroll-check.mjs`), and `assessment-solve.txt`.
- `renders/`: full-page captures from render-inspect at desktop and 360 px, with its JSON and log. `renders-figures/`: each figure captured at desktop and 360 px after scrolling it into view.
- `sources/excerpts.md`: the source passages read on 2026-12-16.
