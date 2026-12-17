# EFMP-407 Unit 2 - Independent G3 English Review Summary (Cycle 2)

- **Reviewer:** `agent:agy` (run `267dd92c-1165-4a27-9a57-f8985867177c`, model `Gemini 4 Hydrogen (Medium)`)
- **Stage:** G3 English (cycle 2 of 2, ADR-0019)
- **Disposition:** `pass` (advisory; G3 remains open and unsigned pending protected qualification and Ed25519 signing)
- **Supersedes:** `specs/content/efmp-407/reviews/unit-02/G3/20261202T210304Z-g3-desk-591da2d8.json` and `specs/content/efmp-407/reviews/unit-02/G3/fa119959-1e9c-4a6e-a37c-5c0336b92ab6.json`
- **Rendered input identity:** Deployed SHA `23b16426d7ed3531a6acd360c466f1ffc28a4a8b` (`git diff --quiet` against `HEAD` exited 0 for `docs/semester-3/efmp-407/unit-02/` and `static/img/figures/efmp-407/unit-02/`).

## Prior findings verified

1. **Visual browser and print inspection (`uncertain` -> resolved):** `scripts/render-inspect.mjs EFMP-407 2 --base https://textbook.com.pk --no-pdf` ran against the live production build at deployed SHA `23b16426d7ed3531a6acd360c466f1ffc28a4a8b` (zero diff with `HEAD`). All 6 pages, 1280x900 desktop, 360x780 narrow (with horizontal table scrolling on `<table>` via `tabindex="0"` and `aria-label`), A4 794px print emulation (`clippedElems=0`), and SVG text geometry for all 12 light/dark variants exited 0 with `defects: 0`.
2. **Duplicated Unit 1 rows in `tasks.md` (`advisory` -> resolved):** Verified absent in `specs/content/efmp-407/tasks.md` under `## Unit 2 backward-design alignment` (lines 54-64).
3. **`course-overview.mdx` availability note (`advisory` -> resolved):** Verified `docs/semester-3/efmp-407/course-overview.mdx` line 46 now reads `Units are published as they are written. Units 1 and 2 are available now.`

## Criteria summary

- **Authority (`pass`):** Matches `Scheme-and-Course-guides/extracted-text/3rd 2026.txt:345-348` and `specs/content/efmp-407/content-spec.md:137-183` (4 sub-topics U2-01..U2-04, 3 topics, 48 min within 35-55 band, all 4 misconceptions addressed).
- **Sources (`pass`):** All three bound sources (`unesco-2017-esd-objectives`, `maurer-bogner-2019`, `unesco-2024-greening`) verified against `specs/content/efmp-407/sources/texts/`; original classroom examples and limits are explicitly disclosed, and unread guide readings are documented in `sources/unit-02.md`.
- **Coverage (`pass`):** `specs/content/efmp-407/coverage/unit-02.md` maps U2-01..U2-04 accurately to `topic-01.mdx`, `topic-02.mdx`, and `topic-03.mdx`, with matching headings, worked examples, activities, and assessments.
- **Assessment (`pass`):** Independent solve of all 10 MCQs, 10 RRQs, and 5 ERQs in `unit-assessment.mdx` matches the supplied keys and rubrics with 100% agreement; `check:no-answer-keys` exited 0.
- **Accessibility (`pass`):** `render-inspect.mjs` exited 0 with 0 defects across desktop, 360px narrow, A4 print, and SVG text geometry; `measure-figure-text.mjs` (default and `--ci-fonts`) exited 0 for all 12 SVGs.
- **Readability (`pass`):** Clear B.Ed register with all specialist terms defined on first use; `check:no-em-dash` exited 0.
- **Pedagogy (`pass`):** Complete 9-part learning cycle across all three topics, feasible low-cost Sindh classroom tasks, explicit ethical safeguarding, and supportive `unit-teacher-notes.mdx`.
