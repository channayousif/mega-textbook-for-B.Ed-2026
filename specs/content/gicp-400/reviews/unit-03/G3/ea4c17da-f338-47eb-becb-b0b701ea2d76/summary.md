# GICP-400 Unit 3 - independent G3 English advisory review (cycle 2)

Disposition: **escalate**. Advisory only. G3 remains open, unsigned and uncertified.

Reviewer: agent:claude-crew
Reviewer Run ID: ea4c17da-f338-47eb-becb-b0b701ea2d76
Author Run ID: crew/gicp-400-u03-author (commit 4a904f85203432f66c7c4069da4a1684f53e3f9b)
Model: LongCat-2.5
Reviewed commit: 74233ba533ac6e68d5d5240a7cb154158864d294
Rendered input: production build at https://textbook.com.pk, deployed SHA
7e160cd0dd2c63b32bb8f2b8e430e7be6ebd0f46.

This fresh session did not author or translate this unit. This is the second and final
review cycle under ADR-0019. The cycle-1 report
(`specs/content/gicp-400/reviews/unit-03/G3/f6947550-7510-4662-98d5-9c955da536bd.json`)
returned `escalate` with two uncertain findings (accessibility and secondary-source
access) and one provenance uncertainty. This report verifies each against the current
files.

## Verified in this cycle

- **Accessibility: RESOLVED.** The brief now permits inspecting the production build.
  `git diff --quiet 7e160cd0 HEAD` on the unit's English directory and figures exits 0,
  so the live site is the reviewed input. `scripts/render-inspect.mjs GICP-400 3 --base
  https://textbook.com.pk --no-pdf` exits 0 with 0 defects on all four pages: no broken
  or unserved images, no missing alt text, no heading-level jumps, 0px document overflow
  at 360px, the wide mini-rubric tables scroll in their own `<table>` container with
  `tabindex="0"` and an aria-label, 0 clipped elements at A4 794px, and every figure
  fits. `measure-figure-text.mjs` exits 0 on all eight EN SVGs and again with
  `--ci-fonts`. See `evidence/accessibility.md` and `renders/`.
- **Provenance: RESOLVED for this run.** The author job is `crew/gicp-400-u03-author`
  (commit 4a904f852, "author, codex"); the reviewer run is ea4c17da-f338-47eb-becb-b0b701ea2d76; the model is
  LongCat-2.5. A 95-input manifest was prepared locally over a clean tree and recomputed
  with no missing, extra or changed file. The author identity is reconstructed from the
  committed job, not from a coordinator attestation. See `evidence/input-verification.txt`.

## Carried or new findings

- **Sources: FAIL (blocking, unresolved).** The full text of Abbas (2023) was retrieved
  for this review (DOI 10.52337/pjia.v6i2.842, HTTP 200, 11 pages). It treats 1947-1956
  only: "1962" and "Basic Democracies" do not occur, and "1969" appears only in the
  reference list. Yet `sources/unit-03.md` and `coverage/unit-03.md` map Abbas to
  U3-04, U3-05 and U3-06, and `topic-02.mdx:63` and `:83` cite it for the 1962
  Constitution's internal contradictions, its collapse and the 1969 abrogation. Those
  citations are unsupported. The pre-1956 citation at `topic-01.mdx` is supported. The
  repair is to remove or replace the post-1958 Abbas citations and the three coverage
  rows, or to bind a source that actually covers 1962-1969. See `evidence/sources.md`.
- **Sources declaration: carried uncertainty.** Shah (2026) is used only for the
  "constitutional compass" reading, which the retrieved publisher summary supports, but
  its full text was not obtainable (DOI host HTTP 403) and the failure is recorded under
  "Consultation limits" rather than under `## Unverifiable sources`. Khan (2017),
  Newberg (1995) and the Senate history remain declared but unread.
- **Language (advisory).** `topic-02.mdx:63` "holded" for "held"; `topic-02.mdx:65`
  and `:136` "disvoting rights" for a word such as "disenfranchisement"; `topic-02.mdx:93`
  and `unit-assessment.mdx:155` "an powerful" for "a powerful".
- **Numbers (advisory).** `topic-01.mdx` says East Bengal occupied "one-seventh" of the
  land area; at about 15.6% the usual figure is closer to one-sixth. The "twelve
  Principles of Law-Making" count and the "63 percent" 1965 result are not verified
  against a bound primary text.

## Criteria

- authority: **pass**. The guide's Week 5-6 leaves (3rd 2026.txt:601-608) match the
  content spec's U3-01..U3-06 and the coverage matrix; each leaf has an exact Explanation
  heading.
- sources: **fail** (Abbas misattribution above).
- coverage: **pass**. U3-01..U3-03 in topic-01, U3-04..U3-06 in topic-02; 10 MCQ, 10 RRQ,
  5 ERQ; reading time 53 minutes in the 40-55 band.
- assessment: **pass**. All 25 items solved independently; all ten MCQ keys match; RRQ
  model answers and ERQ rubrics distinguish performance levels. See `evidence/assessment.md`.
- accessibility: **pass**. See above.
- readability: **pass**. Plain definitions before use, worked examples, Sindhi classroom
  vignettes; zero em dashes. The language errors above are advisory.
- pedagogy: **pass**. Nine-part cycles, feasible activities, misconceptions named and
  corrected, analytic mini-rubrics.

## Deterministic checks

`validate:content`, `check:depth-gate`, `check:figures`, `check:no-em-dash`,
`check:no-answer-keys`, `check:docs-sync`, `check:content`, `check:bloom-bands`,
`check:concept-graph`, `measure-figure-text` and `measure-figure-text --ci-fonts` all
exit 0. `render-review` exits 0. Logs are under `evidence/` and `renders/`.

## Next steps

This is the last cycle. The blocking Abbas finding and the carried source-declaration
uncertainty need an owner decision: either author a bounded repair (remove or replace the
post-1958 Abbas citations and coverage rows, and move the Shah non-retrieval into
`## Unverifiable sources`) and re-open the stage, or accept the unit with the limitation
recorded. G3 stays open and unticked.
