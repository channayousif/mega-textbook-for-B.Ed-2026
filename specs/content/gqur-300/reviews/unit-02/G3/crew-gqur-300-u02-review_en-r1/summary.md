# Independent G3 review summary - GQUR-300 Unit 2 (cycle 2)

- **Unit**: GQUR-300 Unit 2, Numbers and Operations (English)
- **Reviewer**: `agent:claude-crew`, run `crew-gqur-300-u02-review_en-r1`
- **Author input**: `commit:c3e3f3d83` (latest commit touching the unit English directory;
  content repairs of 2026-11-10 are in its history)
- **Reviewed commit**: `74233ba533ac6e68d5d5240a7cb154158864d294`
- **Rendered input**: production build at deployed SHA
  `74233ba533ac6e68d5d5240a7cb154158864d294`; `git diff --quiet <deployed-sha> HEAD` on the unit
  English directory and figure folder exits 0, so the deployed bytes are the reviewed bytes
- **Disposition**: `pass`

## What was checked

All six English unit files, the content spec (Unit 2), coverage matrix, concept graph, sources
register, figure manifest and banner, course guide (1st semester 2026, Unit 2), style guide and
glossary were read. The three cited sources were checked against their committed excerpts and,
for `gula2025`, against the live ERIC record at passage level (source-verification.md). All 10
MCQs, 10 RRQs and 5 ERQs were blind-solved before the supplied answers were read
(assessment-solutions.md). The six deterministic review commands, `check:content` (14/14), figure
text geometry (local and CI fonts) and a production render inspection (desktop, 360px, A4 print,
SVG geometry) were run and logged.

## Prior report findings (20261122T175629Z-g3-desk-8d0613c7, revise)

1. **Blocking N01 (sources of the exponent definition)**: `topic-03.mdx:41-46` and `:58-63` now
   state that the exponent counts how many times the base appears as a factor, and explicitly
   separate factors from multiplication operations (2^3 has three factors and two multiplications;
   8^2 has two factors and one multiplication). **Resolved.**
2. **Blocking N02 (ERQ-04 conversion rubric)**: `unit-assessment.mdx:211-212` now awards 0 for none,
   1 for one or two, 2 for three or four and 3 for all five conversions, so all three marks are
   reachable. **Resolved.**
3. **Advisory P05 (assessment stem)**: `unit-assessment.mdx:138-141` now asks which score performed
   worst despite having the second-largest raw score (42/60), matching the teacher notes. **Resolved.**
4. **Advisory N03 (bazaar ledger)**: `topic-01.mdx:89-97` now uses a dimensionally consistent cash
   ledger with a 2,000-rupee opening balance and six rupee changes. **Resolved.**
5. **Advisory N04 (courtyard tiling)**: `topic-03.mdx:91-98` now asks for the area 64 tiles cover
   and explicitly accepts the zero-cutting-waste tie. **Resolved.**
6. **Uncertain E03 (Gula and Lovric attribution)**: `topic-03.mdx:69-72` is narrowed to the ERIC
   record's task-category and transfer claims, and `sources/unit-02.md:13-19` discloses that the
   publisher full text was not verified. The live ERIC record confirms the quoted claims.
   **Resolved.**
7. **Uncertain E01 (no rendered evidence)**: a production render inspection was run this cycle.
   **Resolved** (see accessibility evidence).
8. **Uncertain E02 (session provenance)**: the reviewer run identity is the real Claude Code
   session id and the model is recorded. Author-session attestation remains an owner/host matter.
   Carried as advisory A-5.
9. **Uncertain E04 (manifest binding)**: `ncm` and `openstax-prealgebra` excerpts are committed but
   omitted from the prepared manifest by the `citedKeysFor` year rule; `terminology.csv` is bound
   for G4/G5 only by ADR-0027. Carried as advisory A-2.
10. **P06, P07, P08**: retained as advisories (NCC `n.d.` owner editorial call; shared glossary
    entries `Root` and `Operation`; practice-item repetition).

## New advisory findings

- **A-1 (assessment)**: the MCQ key is a2 / b7 / c1 / d0 (`unit-assessment.mdx:152-163`); an
  all-b sheet scores 7/10 and no item keys d. No style-guide rule is breached.
- **A-2 (process)**: `sources/texts/ncm.md` and `sources/texts/openstax-prealgebra.md` are cited in
  the coverage and sources tables but omitted from the prepared input manifest because
  `scripts/lib/review-evidence.mjs` `citedKeysFor` only binds keys containing a four-digit year.
  Both were read directly and support the unit.
- **A-3 (accessibility)**: the further-reading links render as bare URLs (`topic-01.mdx:152-157`,
  `topic-02.mdx:148-152`, `topic-03.mdx:156-161`). Advisory only; the links are descriptive in
  context.
- **A-4 (accessibility)**: `.ur.svg` `fig-U2-6` shows a cosmetic wordmark collision under the
  default local font (`measure-figure-text` reports it, exit 0; the CI-font run is clean). Urdu
  variant, so G5 scope.
- **A-5 (process)**: the reviewer run id is the real Claude Code session id and the model is
  recorded; the author input is a commit. Host-attested session provenance and the protected
  signing host remain owner responsibilities under ADR-0019.

## Criteria

| Criterion | Status |
|---|---|
| authority | pass |
| sources | pass |
| coverage | pass |
| assessment | pass (A-1 advisory) |
| accessibility | pass (A-3, A-4 advisory) |
| readability | pass |
| pedagogy | pass |

## Accessibility evidence

`render-inspect` against `https://textbook.com.pk` exited 0 with 0 defects: 6 pages at 1280x900
(no broken or unserved images, no missing alt text, no heading-level jumps, no horizontal
overflow), 360x780 (0px document overflow on every page; no wide table, so no scroll container
needed), A4 print 794px (0 clipped elements, every figure fits), and all 12 English SVG variants
clean in the browser geometry probe. PNGs are in `renders/`. `measure-figure-text` exits 0 on all
24 unit SVGs locally and with `--ci-fonts`.

## Boundary

This report is advisory. It does not certify the unit, sign anything, tick G3, edit the tracker or
change `translation_status`. This is the second and last ADR-0019 repair/review cycle for this
submission; the disposition is `pass` with the advisories above.
