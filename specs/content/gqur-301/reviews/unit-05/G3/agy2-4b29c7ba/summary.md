# GQUR-301 Unit 5 - Independent G3 English Review (Cycle 2)

- **Reviewer identity:** `agent:agy2-g3-reviewer`
- **Reviewer run ID:** `4b29c7ba-1202-4644-bde3-2b9cf56f6466`
- **Model:** Gemini 4 Hydrogen (Medium)
- **Author run ID:** `not supplied by invoking host (commits 47e142532, c358e8dc9, 739ebfbaa, a890d29fd)`
- **Reviewed commit (HEAD):** `4fe3f2c6170c8250c34225e98d43fda7956400c1`
- **Deployed SHA (live render input):** `988f5feec059889177b22f43863d87fffa0f5e85` (zero diff on `docs/semester-2/gqur-301/unit-05/` and `static/img/figures/gqur-301/unit-05/`)
- **Supersedes:** `specs/content/gqur-301/reviews/unit-05/G3/20261122T175629Z-g3-desk-036b017c.json`
- **Disposition:** `escalate` (advisory; G3 remains open and unsigned)

## Verification of prior findings (`20261122T175629Z-g3-desk-036b017c.json`)

1. **RRQ 6 symmetric counterexample (blocking):** **Resolved.** `unit-assessment.mdx:215` now uses `1, 2, 2, 2, 3, 100` (right-skewed with high outlier 100; mean = 18.3, median = 2, mode = 2, so median equals mode and is not greater than mode).
2. **RRQ 7 majority language (blocking):** **Resolved.** `unit-assessment.mdx:217` now states that the mode (25 thousand) is earned by 3 of 12 workers, is not what most workers earn, and is not a majority figure.
3. **Topic 5.1 print-source attribution / Lane Chapter 3 excerpt (uncertain):** **Resolved.** `topic-01.mdx:79-89` attributes the grouped-mode estimate and question-led choice to Lane (2023, Chapter 3); `Chaudhry and Kamal (2008)` is cited at bibliographic level only (`topic-01.mdx:162-164`); `specs/content/gqur-301/sources/texts/lane-u05-2026.md` binds Lane Chapter 3 support.
4. **Solve-before-key protocol (uncertain):** **Resolved.** All 10 MCQs, 10 RRQs, and 5 ERQs were solved independently before reading `## Answers and marking guidance` (`unit-assessment.mdx:186-268`).
5. **Narrow-screen and A4 render inspection (uncertain):** **Resolved.** `scripts/render-inspect.mjs` ran against `https://textbook.com.pk` at deployed SHA `988f5feec059889177b22f43863d87fffa0f5e85` (zero diff from `HEAD` for Unit 5) with 0 defects.
6. **Current G1 open after D-2026-0070 restructure (uncertain):** **Unresolved (carried forward).** `specs/content/gqur-301/tasks.md:45` keeps Unit 5 G1 `▢` awaiting intake re-evaluation; `intake-3/evaluation.md` evaluated the former six-unit partition.
7. **Missing author/reviewer host run identities (uncertain):** **Partially resolved / carried forward.** `reviewer_run_id` (`4b29c7ba-1202-4644-bde3-2b9cf56f6466`) and exact model (`Gemini 4 Hydrogen (Medium)`) are recorded, but `author_run_id` was not supplied by the invoking host.
8. **New `sources` finding (uncertain):** `openstax-stats` (Illowsky & Dean, 2023, Sections 2.5-2.6) is cited in `specs/content/gqur-301/coverage/unit-05.md` and `docs/semester-2/gqur-301/unit-05/topic-02.mdx:78`, and listed in `specs/content/gqur-301/sources/unit-05.md`, but the bound excerpt `specs/content/gqur-301/sources/texts/openstax-stats.md` contains only Unit 1 (Sections 1.1-1.4), not Sections 2.5-2.6.

## Criterion evidence

### `authority` - `unverified`
- `Scheme-and-Course-guides/extracted-text/2nd 2026.txt#L465-468`: Chapter 5 (5.1 Mode, 5.2 Comparison of Mean, Median, Mode, 5.3 Applications and Interpretation).
- `specs/content/gqur-301/content-spec.md#L354-403`: Unit 5 spec matches Chapter 5 (`D-2026-0070`).
- `specs/content/gqur-301/tasks.md#L45` and `specs/content/gqur-301/intake-3/evaluation.md`: G1 unit-spec row remains `▢` pending intake re-evaluation after `D-2026-0070`.

### `sources` - `unverified`
- `specs/content/gqur-301/sources/unit-05.md`: lists `lane-u05-2026` and `openstax-stats`, plus bibliographic-only `Chaudhry and Kamal (2008)`.
- `specs/content/gqur-301/sources/texts/lane-u05-2026.md`: bound Chapter 3 notes support `topic-01.mdx:79-89`, `topic-02.mdx`, and `topic-03.mdx:77-79`.
- `specs/content/gqur-301/sources/texts/openstax-stats.md`: bound excerpt covers only Unit 1 (Sections 1.1-1.4); Sections 2.5-2.6 cited in `coverage/unit-05.md` and `topic-02.mdx:78` are not bound in `sources/texts/`.

### `coverage` - `pass`
- All three guide sub-topics (5.1 Mode, 5.2 Comparison, 5.3 Applications and interpretation) are taught in `topic-01.mdx`, `topic-02.mdx`, and `topic-03.mdx`, mapped in `coverage/unit-05.md` and `concepts/unit-05.md`, and assessed in `unit-assessment.mdx` (10 MCQ, 10 RRQ, 5 ERQ; >= 2 MCQ and >= 2 RRQ per topic).

### `assessment` - `pass`
- Independent solutions were derived for all 25 items before reading `unit-assessment.mdx:186-268`:
  - **MCQs 1-10:** 1-B (Remember), 2-C (Apply: 9 occurs 3x), 3-C (Apply: 9 and 10 tie at 3x), 4-C (Remember: unordered categories), 5-B (Understand: ranked categories), 6-B (Apply: mean 42 > median 38 > mode 35 -> right skew), 7-B (Understand: 0,0,2,2 symmetric bimodal), 8-C (Apply: mean scales to total), 9-C (Apply: most common -> mode), 10-B (Understand: median resists high-fee outliers). All 10 match the supplied key.
  - **RRQs 1-10:** (1) 3,5,7,9 equal frequency -> no mode; 2,2,6,9,9 -> modes 2 and 9. (2) Modal class 10-19 min (17/42 pupils). (3) Bimodal 30 and 70 -> two subgroups hidden by mean ~50. (4) Mean 50 > median 45 -> right skew. (5) Sum 80/12 = 6.67, median 7, mode 7 -> slight left skew. (6) Rule of thumb broken by `1, 2, 2, 2, 3, 100` (right-skewed, mean 18.3, median 2 = mode 2). (7) Owner used mean 377/12 = 31.4k; worker reports median/mode 25k (mode earned by 3/12, not majority). (8) Naming measure resolves "average" ambiguity. (9) a-mode, b-median, c-mean. (10) Single mean hides far villages and measure ambiguity/spread. All 10 match model answers and mark schemes.
  - **ERQs 1-5:** (1) Set 1 mode = samosa (14/40); Set 2 mean = 3.1, median = 3, bimodal 3 and 5; use mode for snack choice, mean for weekly stock. (2) Mean = 412/11 = 37.5, median = 35, mode = 33; right skew from 58; limit of rule. (3) Mean = 48/12 = 4 km, median = 3 km, mode = 3 km; claim hides 8 km and 16 km villages. (4) Mode for home language, median for skewed income, mean for meal-cost budget. (5) Headline likely mean; salary right-skewed; ask for measure name, median, spread/coverage. Bloom demand and Band 0-3 rubrics match the blueprint (Analyze to Evaluate).

### `accessibility` - `pass`
- `render-inspect.mjs` against `https://textbook.com.pk` (deployed SHA `988f5feec059889177b22f43863d87fffa0f5e85`, identical to `HEAD` on Unit 5 files and figures) exited 0 with 0 defects across all 6 pages (`index`, `topic-01`, `topic-02`, `topic-03`, `unit-assessment`, `unit-teacher-notes`) at desktop 1280x900, narrow 360x780, and A4 print 794px.
- `measure-figure-text.mjs` (default and `--ci-fonts`) exited 0 on all 24 SVGs (0 text overflows; 24 cosmetic `.panel` background-box overlaps with wordmark).
- Advisory: `render-inspect.log` notes 2 bare-URL links in `Further reading` on each topic page.

### `readability` - `pass`
- Prose across `index.mdx` and `topic-01.mdx` through `topic-03.mdx` is clear, well-paced for HSC/intermediate entrants, free of em dashes, and defines all statistical terms with worked examples.

### `pedagogy` - `pass`
- All three topics follow the classroom situation -> explanation -> misconception -> group activity -> retrieval -> reflection -> practicum -> summative task cycle. Pakistani/Sindhi contexts (Sukkur, Karachi, Larkana) and raster illustrations (`fig-U5-7.webp` through `fig-U5-10.webp`) are culturally accurate and pedagogically aligned.
