# EFMP-407 Unit 2 - G5 coverage and structural parity

Reviewer: agent:claude-crew. Run: crew-efmp-407-u02-review_ur. Date: 2026-12-27.

## Approved coverage still applies in Urdu

The approved content-spec maps four leaf sub-topics to three topics
(specs/content/efmp-407/content-spec.md:150-161), and the coverage matrix records the same
mapping (specs/content/efmp-407/coverage/unit-02.md:5-10):

| Sub-topic | Urdu location | Taught in | Assessed in |
|---|---|---|---|
| U2-01 UNESCO framework | topic-01.mdx, `وضاحت` | three domains, eight competencies, water example | MCQ 1-4, RRQ 1-3, ERQ 1 |
| U2-02 EE compared with ESD | topic-02.mdx, `وضاحت` | comparison table, overlap, trade-off, Mirpurkhas case | MCQ 5-7, RRQ 4-6, ERQ 2 |
| U2-03 Transformative learning | topic-03.mdx, `تبدیلی لانے والا سیکھنا` | assumption, teaching cycle, worked reflection | MCQ 8, RRQ 7-8, ERQ 3 |
| U2-04 Systems thinking | topic-03.mdx, `نظامی سوچ` | stocks, flows, feedback, delay, boundary | MCQ 9-10, RRQ 9-10, ERQ 4-5 |

Both unit outcomes (SLO:EFMP-407-2-1, SLO:EFMP-407-2-2) are stated in the Urdu index
(index.mdx:38-41) and both are assessed. No sub-topic is heading-only; each has a full
explanation, activity, check, summary, checklist, practicum and summative task.

## Structural parity, English against Urdu

Counts were computed over the same body after frontmatter:

| File | h2 | h3 | paras | list | ordered | table rows | links | figures | bold spans |
|---|---|---|---|---|---|---|---|---|---|
| index | 4 | 0 | 8 | 4 | 3 | 0 | 5 | 1 | 0 |
| topic-01 | 9 | 1 | 20 | 4 | 3 | 10 | 3 | 2 | 9 |
| topic-02 | 9 | 1 | 21 | 4 | 3 | 6 | 2 | 2 | 9 |
| topic-03 | 9 | 2 | 24 | 5 | 3 | 0 | 3 | 2 | 12 |
| unit-assessment | 3 | 6 | 13 | 40 | 50 | 0 | 0 | 0 | 30 |
| unit-teacher-notes | 4 | 0 | 13 | 0 | 0 | 0 | 0 | 0 | 0 |

Every English count equals the Urdu count. Frontmatter is identical for `course_code`,
`unit_no`, `topic_no`, `topic_label`, `clo_refs`, `est_reading_minutes`,
`translation_status` and `assessment_weighting`; the only Urdu extra key is the required
`key_terms` block. All link destinations are byte-identical between the two locales.

## Figures

All six placed figure references in each topic resolve to an `.ur.svg` in
`static/img/figures/efmp-407/unit-02/`; the index uses `fig-U2-7.webp` in both locales.
Each `.ur.svg` has a `.ur.dark.svg` twin and `figures:variants:check` exits 0. The figures
were visually inspected: see render-review-visual.log.

## Reading time and weights

Reading minutes are identical (3, 8, 9, 9, 14, 5) and the 60/40 unit weighting is identical
in all six files. No topic or assessment section was dropped, merged or stubbed.
