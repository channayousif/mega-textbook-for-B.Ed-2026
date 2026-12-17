# G3 English Review Summary - EFMP-303 Unit 1 (Cycle 2)

- **Course / Unit:** EFMP-303 Unit 1 - Introduction and Historical Background
- **Stage:** G3 (English content review, Cycle 2 under ADR-0019)
- **Reviewer:** `agent:agy` (run `48de56e3-058a-4369-ba49-17a376b51d38`, Gemini 4 Hydrogen (Medium))
- **Report JSON:** `specs/content/efmp-303/reviews/unit-01/G3/agy-g3-48de56e3.json`
- **Supersedes:** `specs/content/efmp-303/reviews/unit-01/G3/20261122T175629Z-g3-desk-991c02c7.json`
- **Disposition:** `revise`

## Previous Findings Verification

1. **Live-browser rendering (was `uncertain`):** Resolved. Production `render-inspect.mjs` against `https://textbook.com.pk` (deployed SHA `1b4e30812fc9f422590c8709790900d20823d3dd`, zero diff to `HEAD`) passed with `defects: 0` across desktop (`1280x900`), narrow (`360x780`), A4 print (`794px`), and SVG geometry.
2. **`fig-U1-8.svg` panel/wordmark overlap (was `advisory`):** Resolved. `measure-figure-text.mjs` (both default and `--ci-fonts`) and `render-inspect` report clean across all 32 Unit 1 SVGs.
3. **G1 formalization in `tasks.md:15` (was `advisory`):** Carried (`unresolved`). Row remains unticked awaiting CurriculumOwner formalization despite `content-spec.md` `status: approved`.

## Blocking Finding (New)

- **Factual date error (`sources`):** `docs/semester-2/efmp-303/unit-01/topic-03.mdx:28,59-60`, `specs/content/efmp-303/figures/unit-01.md:9`, and `static/img/figures/efmp-303/unit-01/fig-U1-5.svg` (plus `.dark.svg` and `.ur` variants) state **"1913 Calcutta University Commission"**. The Calcutta University Commission (Sadler Commission) was appointed in **1917** (and reported in 1919), while **1913** was the Government of India Resolution on Educational Policy. Repair the prose, figure manifest, alt text, and `fig-U1-5` SVG variants so the date and commission name match historical fact.

## Advisory Findings

- `docs/semester-2/efmp-303/unit-01/topic-02.mdx:25`: `"become a officer"` -> `"become an officer"`.
- `docs/semester-2/efmp-303/unit-01/unit-assessment.mdx`: MCQs 6, 8, and 10 are tagged `*(Apply)*` while testing recall (`Remember`); RRQ 2 asks why one milestone was significant while the mark scheme awards all 3 marks for milestone + year only.
- `docs/semester-2/efmp-303/unit-01/topic-01.mdx:155` and `topic-02.mdx:167`: bare URLs in Further reading.

## Deterministic & Visual Checks

- `validate:content`: exit 0
- `check:depth-gate`: exit 0
- `check:figures`: exit 0
- `check:no-em-dash`: exit 0
- `check:no-answer-keys`: exit 0
- `check:docs-sync`: exit 0
- `measure-figure-text.mjs` (default & `--ci-fonts`): exit 0
- `render-inspect.mjs` (`https://textbook.com.pk`): exit 0 (`defects: 0`)
