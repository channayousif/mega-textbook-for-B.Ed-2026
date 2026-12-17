# EFMP-408 Unit 4 - Independent G3 English Review Summary

- **Course / Unit:** EFMP-408, Unit 4: Performance-Based and Classroom Assessment
- **Stage:** G3 (English)
- **Reviewer:** `agent:agy2-g3-reviewer` (`reviewer_run_id`: `6117d85b-4be3-43c6-893f-7738aa7150da`, model: Gemini 4 Hydrogen (Medium))
- **Author run:** `commit:5c29a31db` (independent Claude Code authoring session)
- **Disposition:** `escalate` (all content criteria pass; `accessibility` is `unverified` because `fig-U4-7.svg` did not load during the `render-inspect.mjs` capture)

## Criterion Evidence

### 1. Authority (`pass`)
- `Scheme-and-Course-guides/extracted-text/4TH SEMESTER.txt` (`:250-257`) defines Week 9 (Performance-Based Assessment: practical tests, presentations, portfolios and projects, analytic and holistic rubrics) and Week 10 (Classroom Assessment Techniques: quizzes, observations, peer and self-assessment, feedback strategies).
- `specs/content/efmp-408/content-spec.md` (`:237-284`) maps `U4-01` through `U4-09` to Topics 4.1, 4.2, and 4.3, with `SLO:EFMP-408-4-1`, `SLO:EFMP-408-4-2`, and `SLO:EFMP-408-4-3`, 70-95 reading-min budget (actual: 79 min across 6 files), and 10/10/5 summative assessment with a Create item (ERQ 4) asking the reader to design a performance task with an analytic rubric.

### 2. Sources (`pass`)
- `specs/content/efmp-408/sources/unit-04.md` lists `hec-2013-classroom-assessment` (`guide-required`) and `seifert-sutton-2009` (`open-access-substitute`, verified 2026-11-24). No unverifiable sources are needed.
- `specs/content/efmp-408/sources/texts/hec-2013-classroom-assessment.md` (Notes 6-9) and `Scheme-and-Course-guides/extracted-text/course-guides-2025/ClassroomAssess_Sept13.txt` (`:570-611`, `:1103-1109`, `:1291-1305`) directly support performance task definitions, portfolio types and conferences, rubric structure, Wiggins (2012) and Hattie and Timperley (2007) feedback definitions, Butler's finding on comments vs grades, and the seven feedback guidelines in `topic-03.mdx:73-79`.
- `specs/content/efmp-408/sources/texts/seifert-sutton-2009.md` (Note 6) supports assessment as integral to teaching, selection of assessment techniques, and the link between feedback and pupil motivation/confidence.

### 3. Coverage (`pass`)
- Every sub-topic in `specs/content/efmp-408/coverage/unit-04.md` (`U4-01` to `U4-09`) is taught in the mapped file and section:
  - `topic-01.mdx`: Practical tests and presentations (`U4-01`), Portfolio assessment (`U4-02`), Projects as assessment (`U4-03`).
  - `topic-02.mdx`: Analytic rubrics (`U4-04`), Holistic rubrics (`U4-05`).
  - `topic-03.mdx`: Quizzes and classroom observation (`U4-06`), Peer assessment (`U4-07`), Self-assessment (`U4-08`), Feedback strategies and what makes feedback usable (`U4-09`).
- All 8 `<Glossary term="...">` entries resolve in `glossary.json`.

### 4. Readability (`pass`)
- Accessible to HSC/intermediate graduates entering B.Ed Semester 4; every specialist term is defined before use and linked to `glossary.json`.
- Pakistani/Sindhi classroom grounding appears throughout: Sanghar Class 5 General Science (`topic-01.mdx:30`), Khairpur Class 6 starch test (`topic-01.mdx:50`), Sukkur Class 6 Urdu portfolio (`topic-01.mdx:74`), Larkana Class 5 soil task (`topic-01.mdx:86`) and Class 7 English report (`topic-02.mdx:30`), Sukkur Class 4 multiplication (`topic-03.mdx:30`), Hyderabad Class 5 fractions (`topic-03.mdx:47`), Jacobabad Class 6 water cycle (`topic-03.mdx:86`).

### 5. Pedagogy (`pass`)
- Each topic follows the 9-part learning cycle (classroom situation, explanation with worked examples and common misconceptions, collaborative activity, Check your understanding, summary, self-assessment checklist, practicum transfer, summative task with mini-rubric, further reading).
- Common misconceptions from `content-spec.md` are explicitly addressed and countered.

### 6. Assessment (`pass`)
- Independently solved all 10 MCQs, 10 RRQs, and 5 ERQs from `docs/semester-4/efmp-408/unit-04/unit-assessment.mdx:36-139` before reading lines 142-268.
- All 10 MCQ answers (`1.B, 2.B, 3.B, 4.A, 5.B, 6.B, 7.B, 8.C, 9.B, 10.A`) match the key with unambiguous stems and plausible distractors.
- All 10 RRQ model answers and mark schemes (2-3 marks each) and all 5 ERQ rubrics (10 marks each, including ERQ 4 Blueprint Create item) are clear, Bloom-aligned, and differentiate performance levels.

### 7. Accessibility (`unverified`)
- Deterministic SVG geometry checks (`measure-figure-text.mjs` default and `--ci-fonts`) exited 0 on all 24 English/Urdu light/dark SVGs (`fig-U4-1`, `fig-U4-2`, `fig-U4-3`, `fig-U4-5`, `fig-U4-6`, `fig-U4-7`).
- Live render inspection against `https://textbook.com.pk` (deployed SHA `cf5ced3cf9af52337679195ff109eea390174f33`, zero diff with `HEAD` for Unit 4) verified `index` (`fig-U4-4.webp`), `topic-01` (`fig-U4-1.svg`, `fig-U4-5.svg`), `topic-02` (`fig-U4-2.svg`, `fig-U4-6.svg`), `topic-03` (`fig-U4-3.svg`), `unit-assessment`, `unit-teacher-notes`, narrow 360px scrollable tables (`tabindex="0"`, `aria-label="Scrollable table..."`, `docHorizontalOverflow=0px`), and A4 print views (`clippedElems=0`).
- However, `render-inspect.mjs` exited 1 because `fig-U4-7.svg` at the bottom of `topic-03` reported `natural=0x0` (`loading="lazy"` did not trigger before capture), leaving `fig-U4-7.svg` blank in `desktop-topic-03.png`. `curl -sI https://textbook.com.pk/img/figures/efmp-408/unit-04/fig-U4-7.svg` returned `HTTP/2 200` (`image/svg+xml`). Per `review-unit/SKILL.md` and `.crew/brief.md`, `fig-U4-7.svg` live presentation is treated as unverified rather than a content defect, and the review is escalated.
