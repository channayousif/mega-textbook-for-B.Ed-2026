# G3 English review, cycle 2: EFPG-402 Unit 7

- **Unit**: EFPG-402 Teaching of Science, Unit 7 Assessment and Evaluation in Science
- **Reviewer**: `agent:g3-reviewer`, Claude Code 2.1.348 session `defa5eb9-139d-43f8-8b5e-0adbfaa077ba`, model `claude-opus-5-5`
- **Reviewed state**: HEAD `a08df18fc9475a625301b5afee7b3c84660d941b`; input manifest `manifest.json` (109 inputs, skill digest `eccc4074...998b`)
- **Author runs**: English draft `046df7b38`; cycle-1 repairs `2e9b6638a` (crew efpg-402-u07 repair). This session wrote none of the reviewed bytes.
- **Supersedes for this cycle**: `20261202T210304Z-g3-desk-3fe5a223.json` (owner desk, revise)
- **Rendered input**: production `https://textbook.com.pk`, deployed SHA `a08df18fc9475a625301b5afee7b3c84660d941b` (`~/deploy/deployed-sha`) equals HEAD; `git diff --quiet <deployed> HEAD -- docs/semester-4/efpg-402/unit-07 static/img/figures/efpg-402/unit-07/` exit 0
- **Disposition**: `escalate`. This is the second and last repair/review cycle under ADR-0019 and `D-2026-0005`. Three blocking findings remain, so another repair needs owner authorisation recorded in `specs/decisions/log.md`.

## Cycle-1 findings, checked against the current files

| Cycle-1 finding | Status now | Evidence |
|---|---|---|
| Blocking: assessment theory attributed to `ncp-science-2022` | **Resolved in prose; residue in one rubric (F-02) and one task (A-08)** | No prose citation of the National Curriculum remains for assessment claims (topic-01.mdx:40, topic-02.mdx:40, topic-03.mdx:40, topic-04.mdx:40, topic-05.mdx:40 and :53 now cite Aggarwal). `sources/unit-07.md` `## Unverifiable sources` now says per sub-topic what rests on the unread Aggarwal and DCAR texts and that NCP supports only SLO context. Aggarwal is guide-listed (`4TH SEMESTER.txt:820`) and title-level print books are authorised for this course (`D-2026-0093` item 7, `D-2026-0001`). ERQ 3's rubric still awards marks for citing NCP "assessment guidelines" |
| Uncertain: render and print not inspected | **Resolved** | Deployed SHA = HEAD for the unit. `scripts/render-inspect.mjs EFPG-402 7 --base https://textbook.com.pk --no-pdf` exit 0, 0 defects (desktop 1280, narrow 360, A4 print-media measurements, SVG text geometry); log `logs/render-review.log`, captures in `render-verify/` |
| Advisory: "gathering, gathering" | Resolved | topic-01.mdx:43 "obtaining, gathering, and synthesizing" |
| Advisory: MCQ keys A1 B8 C1 D0 | Resolved | Now A2 B3 C2 D3; independent solve matches 10/10 (`assessment-solutions.md`) |
| Advisory: fig-U7-10 "five" rows | Resolved | SVG caption, `<desc>` (light and dark), alt topic-05.mdx:49 and manifest :16 say four; no "five" left in either SVG |
| Advisory: fig-U7-3 / fig-U7-8 prompt mismatches | Resolved | Manifest :9 four rows, alt has no "impact on instruction"; manifest :14 three sub-topics and three levels |
| Advisory: ERIC ED536125 | Resolved | sources/unit-07.md:9 ED502570, matching `sources/texts/bscs-2006-5e.md:6` |

## Blocking findings

- **F-01 (pedagogy, new).** fig-U7-8, the unit's model Table of Specifications (topic-04.mdx:51), has a wrong "Item Counts" row. It says Remember 7 items, Understand 8, Apply/Analyze 5, total 20 (fig-U7-8.svg:54 and following, same in .dark.svg). The cells above it list 2 MCQ + 1 RRQ, 2 MCQ + 2 RRQ, 3 MCQ + 1 RRQ = 11 Remember items; 1 RRQ + 1 ERQ, 2 RRQ + 1 ERQ, 2 RRQ = 7 Understand items; 1 ERQ, 2 RRQ, 1 ERQ = 4 Apply/Analyze items: 22 in all. The marks rows and columns are correct. This is the worked model for SLO 7-2 (construct a test from a ToS), the Activity and ERQ 3, so learners copy an inconsistent blueprint. Seen on the live page: `desktop-topic-04-fig-U7-8-crop.png`. Repair: correct the counts (11 / 7 / 4 / 22) or change the cell item lists to fit 7 / 8 / 5, in EN light and dark and the Urdu twins.
- **F-02 (assessment, residue of the cycle-1 sources finding).** ERQ 3 rubric Criterion 4 "National curriculum compliance (0-2 marks)" (unit-assessment.mdx:239-242) rewards a candidate who "cites and justifies how the test items reflect Grade 6 National Curriculum of Pakistan SLOs and assessment guidelines". The stem (:119-124) lists four required parts and none asks for curriculum citation, so a complete answer to the question can lose 2 of 10 marks. The cited NCP progression grid has Grade 6 SLOs (e.g. S-06-B-30, bound excerpt 11) but no assessment guidelines (cycle-1 full-text check, `f3b32de7-.../source-checks/ncp-science-2022-assessment-search.txt`). Repair: add a fifth requirement to the stem asking candidates to align items with named Grade 6 NCP SLOs and drop "assessment guidelines" from the criterion, or replace Criterion 4 with one the stem asks for.
- **F-03 (pedagogy, factual, new).** topic-01.mdx:65-68 worked example: Group 3 "placed fine sand at the bottom and coarse gravel at the top, causing the filter to clog instantly", and Sir Babar judges they "lack practical grasp of physical separation principles". Coarse gravel above finer sand is the arrangement school filter activities usually prescribe (coarse layers strain large particles first, so the fine layer clogs more slowly). Layer order cannot make a filter clog instantly, since flow is set by the finest layer either way. No source supports the claim. The example teaches trainee teachers to mark a correct design as an error. Repair: give Group 3 a fault that does cause the observed result (for example sand packed with clay soil, or no cloth or cotton plug so sand washes through), and keep the measurement, assessment and evaluation steps.

## Advisory findings

- **A-01** fig-U7-7 shows five stages (5 = "Trial & Analyze"), matching its manifest row and the content-spec plan, but topic-04.mdx:42 calls it a "six-stage development cycle (fig-U7-7)" and lists six; Check-your-understanding 1 (:105) and the self-assessment (:115) also say six.
- **A-02** fig-U7-10 alt text (topic-05.mdx:49), `<desc>` (light and dark) and manifest :16 say the table pairs misconceptions with "diagnostic probes"; its columns are Misconception, Cognitive Origin and Targeted Remedial Intervention. Describe the cognitive-origin column instead.
- **A-03** Figure and text disagree on detail: fig-U7-8 names the units Living Systems, Chemical World and Physical Energy while the topic-04 worked example it illustrates (:77-80) uses Chemical Substances and Light and Waves; fig-U7-3's formative example checks plant mass "before teaching food chains" while the topic-02 worked example uses it before cellular respiration.
- **A-04** topic-04.mdx:89-101 Activity: 30 percent and 40 percent of 25 marks with a 40/60 topic split give cells of 3, 4, 3 and 4.5, 6, 4.5 marks. Give a rounding rule or choose numbers that divide evenly.
- **A-05** Bloom labels: topic-01.mdx:88 is labelled Apply but asks the learner to "Evaluate"; topic-04.mdx:107 is labelled Apply but asks the learner to "Analyze" content and construct validity, and construct validity is never taught in the unit.
- **A-06** topic-05.mdx:117 summative task asks for a "three-tier diagnostic assessment tool"; the topic teaches only two-tier items (:89). Explain the third tier (usually confidence) or ask for two-tier.
- **A-07** topic-05.mdx:63 has pupils heat iron and sulfur in a test tube with no safety note (sulfur dioxide); make it a ventilated teacher demonstration and replace "observe an irreversible chemical bond" with what pupils actually observe. :64 says paper and crumpled paper land together "when air resistance is eliminated" without a classroom means; fig-U7-10's coin-and-disc drop is one, so point to it.
- **A-08** National Curriculum residue in tasks and reading lists: topic-02.mdx:114 asks learners to contrast practice with "how national curriculum standards intend [formative and summative assessment] to function", which the cited NCP does not state; NCP is listed as further reading at topic-02.mdx:130, topic-03.mdx:129 and topic-05.mdx:131 for sub-topics the sources table no longer maps to it.
- **A-09** The `dcar-science-4-8` declaration (sources/unit-07.md:22) says only "bound excerpt not committed on this host". The PDF is retrievable but image-only (CorelDRAW 2007 export, 92 pages, 0 extractable words; `source-checks/dcar-science-4-8-text-layer.txt`). Record that as the retrieval attempt.
- **A-10** topic-02.mdx:128-129 lists the BSCS 5E report twice, once as "BSCS. (2006)" and once with its authors.
- **A-11** MCQ 6 rationale (unit-assessment.mdx:141) calls direct observation "the only valid way"; "the most valid" is defensible.
- **A-12** topic-04.mdx:56-57 calls content areas the "horizontal dimension" and cognitive domains the "vertical dimension"; fig-U7-8 runs content down the rows and cognitive levels across the columns. Say "rows" and "columns" to match the figure.

## What passes

- **Authority**: guide Unit 7 sections 7.1-7.5 (`4TH SEMESTER.txt:789-795`) match the approved spec's U7-01..U7-06 and five topics (`content-spec.md:433-486`); SLOs at index.mdx:31-32 match content-spec.md:437 and trace to guide objective 6 (`4TH SEMESTER.txt:735`).
- **Sources**: prose claims now rest on sources the declaration honestly describes; bound BSCS excerpts support the 5E evaluation discussion; Aggarwal and DCAR reliance is disclosed per sub-topic under `D-2026-0001` and `D-2026-0093` item 7. Remaining source issues are advisory (A-08, A-09) or assessment (F-02).
- **Coverage**: each sub-topic is taught under its mapped `###` heading (`coverage/unit-07.md`); U7-03's "practical and performance assessment" is taught at topic-03.mdx:47-74; `check:depth-gate` exit 0.
- **Assessment**: derived MCQ answers equal the key 10/10; RRQ model answers agree with derived answers; blueprint counts and Bloom bands meet the spec; the required Create ToS item is ERQ 3. F-02 is the open defect.
- **Readability and accessibility**: plain HSC-level English, complete nine-part cycles; live render has no broken or unserved images, no missing alt, no skipped headings; at 360 px every mini-rubric table is its own scroller with `tabindex=0` and an aria-label; A4 print shows no clipped elements and every figure fits.
- **Deterministic checks**: validate:content, check:depth-gate, check:figures, check:no-em-dash, check:no-answer-keys, check:docs-sync, check:bloom-bands, check:concept-graph, check:svg-style and measure-figure-text (default and `--ci-fonts`, 20 English SVGs) all exit 0.

The report is advisory and unsigned. It does not certify G3, add a tracker row or authorise publication.
