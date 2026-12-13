# Independent G3 review summary - EFMP-303 Unit 2 (cycle 2)

- **Unit**: EFMP-303 Unit 2, National Education Policies (English)
- **Reviewer**: `agent:claude-crew`, run `crew-efmp-303-u02-review_en-r2`
- **Author input**: `commit:7ebf738b4` (prose last changed in `bd7f4cdb4`)
- **Reviewed commit**: `029228026eff3f492d4f12032ec6a2fa2aa0dc6b`
- **Rendered input**: production build at deployed SHA `24220b9f712e2afbe4452d1318596ae047cd16a2`
  (the unit English directory and figure folder are identical between that SHA and HEAD)
- **Disposition**: `escalate` (F1 and F2 are unresolved blocking sources defects on the second and
  last ADR-0019 cycle, so the unit cannot be repaired and re-reviewed without the owner's
  authorisation)

## What was checked

All seven English unit files, the content spec, coverage matrix, sources register, concept graph,
figure manifest, course guide (2nd semester 2026, Weeks 3-5), style guide and terminology were read.
The two government policy documents cited by the unit were retrieved in full and read at passage
level (source-verification.md). All 10 MCQs were blind-solved before the key was read
(assessment-solutions.md). The six deterministic gates, `check:content` (14/14), figure text
geometry (local and CI fonts) and a production render inspection (desktop, 360px, A4 print, SVG
geometry) were run and logged.

## Prior report findings (20261122T175629Z-g3-desk-1eac8187, revise)

1. Blocking: English `fig-U2-1.svg` title overflowed the 780px viewBox by 10px. **Resolved.** The
   redrawn SVG measures 768.4px wide, `measure-figure-text` exits 0 locally and with `--ci-fonts`,
   and render-inspect section D reports the figure clean.
2. Uncertain: repository-wide `check:figures` exited 1 on other courses' pre-existing mismatches.
   **Resolved.** `check:figures` now exits 0 repository-wide.
3. Advisory: external further-reading URLs. **Resolved.** Both URLs returned HTTP 200 on 2026-12-13
   and the documents were downloaded and read.

## New findings

- **F1 (blocking, sources)**: `docs/semester-2/efmp-303/unit-02/topic-02.mdx:57` says the 2009
  policy called for seven per cent of GDP "within ten years". The cited policy (National Education
  Policy 2009, para 57) commits to 7% of GDP **by 2015**, six years after its November 2009 issue,
  and para 147 says the document is not bounded by a time frame except international agreements.
  Repair: state "by 2015" (or cite the implementation plan) and adjust the surrounding sentence.
- **F2 (blocking, sources)**: `docs/semester-2/efmp-303/unit-02/topic-03.mdx:39-45` and
  `unit-assessment.mdx:24` attribute a framework of "five pillars" (access and equity, quality,
  governance, relevance, partnership) to the NEP 2017. The cited draft (*National Education Policy
  2017-2025*) organises its goals under eight headings and 29 key areas, and its only named
  "pillars" are three (Taleem, Tarbiyya, Tazkyya). No five-pillar framework appears. Repair: use the
  document's actual goal/key-area structure, or present the five themes as the unit's own organising
  summary with no policy attribution.
- **F3 (blocking, process)**: this is the second and last ADR-0019 cycle, so F1 and F2 cannot be
  repaired and re-reviewed without the owner's authorisation; escalate.
- **A-1 (advisory, assessment)**: the MCQ key is B7 / C3 with no A or D; an all-B sheet scores 7/10.
- **A-2 (advisory, assessment)**: RRQ 1's scheme does not credit the explanation its question asks
  for; RRQ 5 accepts three reasons for a two-reason question; ERQ 1's rubric credits one factor for
  a three-factor question.
- **A-3 (advisory, sources)**: "quality education for all" is presented as the 2017 policy's vision;
  the draft's named vision is "Pakistan Vision 2025", with the phrase appearing in SDG discussion.
- **A-4 (advisory, sources)**: the `## Unverifiable sources` declaration understates retrievability;
  both government PDFs were obtained in full on 2026-12-13.

## Criteria

| Criterion | Status |
|---|---|
| authority | pass |
| sources | fail (F1, F2) |
| coverage | pass |
| assessment | pass (A-1, A-2 advisory) |
| accessibility | pass |
| readability | pass |
| pedagogy | pass |

## Accessibility evidence

`render-inspect` against `https://textbook.com.pk` exited 0 with 0 defects: 6 pages at 1280x900
(no broken or unserved images, no missing alt text, no heading-level jumps, no horizontal
overflow), 360x780 (0px document overflow; the one wide table scrolls in its own container with
`tabindex=0` and an aria-label), A4 print 794px (0 clipped elements, all figures fit), and SVG
geometry clean. PNGs are in `renders/`.

## Boundary

This report is advisory. It does not certify the unit, sign anything, tick G3, edit the tracker or
change `translation_status`. This is the second and last ADR-0019 repair/review cycle for this
submission; any further repair needs the owner's authorisation.
