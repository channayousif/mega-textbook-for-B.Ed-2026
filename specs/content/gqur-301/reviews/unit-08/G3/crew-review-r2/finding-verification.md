# Verification of the latest prior findings (cycle 2)

Latest prior report: `specs/content/gqur-301/reviews/unit-08/G3/20261127T192818Z-g3-desk-245d174f.json`
(desk record carrying findings F1-F8 from `01a1608a-2fc5-7f41-a824-c08320f0383b.json`).
Repairs: commit a2c198f71 (2026-11-05), then figure placement eb2349bff and the SVG redraw
e86e29ce9 (2026-12-23). Checked against current files and the live production render.

| ID | Prior severity | Now | Evidence |
|---|---|---|---|
| F1 | blocking | resolved | topic-03.mdx Worked example 1 (the lock): only "If the school instead required a rule of 'no repeated digit', the count would fall to P(10, 3) = 720." No security claim remains. |
| F2 | blocking | resolved | topic-01.mdx "Arranging some of the items: P(n, r)": "(many textbooks write it as nPr)"; no Chaudhry and Kamal attribution. |
| F3 | blocking | resolved | fig-U8-2.svg / .dark.svg caption: "Order matters in every row: swapping two distinct people or letters gives a different result." Seen on the live page (desktop-topic-01.png). |
| F4 | uncertain | resolved | fig-U8-5 title "Which counting method? (distinct items, no unordered repeats)", box "Combination (no repeats)", footer "Unordered choices use C(n, r) when items cannot repeat", side note "Disjoint cases? Count each case, then add."; alt text begins "A flowchart for choosing a counting method among distinct items. If order does not matter and items cannot repeat...". Residual wording in the Topic 8.3 Summary is recorded as advisory A1. |
| F5 | uncertain | unresolved (narrowed) | Author identity is now supplied by the parent as commit:eb2349bff; this is a commit, not an author session, and the later SVG redraw e86e29ce9 (different session) is not named. No parent-prepared frozen bundle was passed; this reviewer ran `prepare` itself on a clean checkout (prepare.log, manifest.json). |
| F6 | uncertain | unresolved | tasks.md still has Unit 8 G1 open ("intake re-evaluation advised (D-2026-0070)"); no GQUR-301 intake decision after D-2026-0070 exists in specs/decisions/log.md. |
| F7 | uncertain | resolved | Live production inspection at deployed SHA 7577668fd (= HEAD for this unit's paths): desktop 1280, narrow 360 and A4 print emulation, 0 defects (render-review.log, renders/). |
| F8 | uncertain | partly resolved | Answer-blind: resolved (independent-solutions.md saved before the answers were read; 25/25 agree). Bound Lane Chapter 5 passage: still missing; the OpenStax Addition Principle passage is also missing from the bound excerpt (source-inspection.md). |
