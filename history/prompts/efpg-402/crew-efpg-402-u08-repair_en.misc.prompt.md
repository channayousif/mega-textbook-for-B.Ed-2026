---
id: crew-efpg-402-u08-repair_en
title: crew repair_en EFPG-402 unit 8
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: efpg-402
branch: crew/efpg-402-u08-repair_en
user: crew
command: crew repair_en
labels: ["crew", "qwen", "repair_en"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - docs/semester-4/efpg-402/unit-08/topic-01.mdx
 - docs/semester-4/efpg-402/unit-08/topic-02.mdx
 - docs/semester-4/efpg-402/unit-08/topic-03.mdx
 - docs/semester-4/efpg-402/unit-08/topic-04.mdx
 - docs/semester-4/efpg-402/unit-08/topic-05.mdx
 - docs/semester-4/efpg-402/unit-08/unit-assessment.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-08/topic-01.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-08/topic-02.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-08/topic-03.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-08/topic-04.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-08/topic-05.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-08/unit-assessment.mdx
 - specs/content/efpg-402/figures/unit-08.md
 - specs/content/efpg-402/sources/unit-08.md
 - specs/content/efpg-402/translations/unit-08/handoff.md
 - specs/content/efpg-402/tasks.md
 - specs/content/efpg-402/reviews/unit-08/G2/20261130T030346380Z-gates.json
 - specs/content/efpg-402/reviews/unit-08/G2/logs-20261130T030346380Z/validate-content.txt
 - specs/content/efpg-402/reviews/unit-08/G2/logs-20261130T030346380Z/check-depth-gate.txt
 - specs/content/efpg-402/reviews/unit-08/G2/logs-20261130T030346380Z/check-figures.txt
 - specs/content/efpg-402/reviews/unit-08/G2/logs-20261130T030346380Z/check-concept-graph.txt
 - specs/content/efpg-402/reviews/unit-08/G2/logs-20261130T030346380Z/check-bloom-bands.txt
 - specs/content/efpg-402/reviews/unit-08/G2/logs-20261130T030346380Z/check-no-em-dash.txt
 - specs/content/efpg-402/reviews/unit-08/G2/logs-20261130T030346380Z/check-no-answer-keys.txt
 - specs/content/efpg-402/reviews/unit-08/G2/logs-20261130T030346380Z/check-docs-sync.txt
 - static/img/figures/efpg-402/unit-08/fig-U8-9.svg
 - static/img/figures/efpg-402/unit-08/fig-U8-9.dark.svg
 - static/img/figures/efpg-402/unit-08/fig-U8-9.ur.svg
 - static/img/figures/efpg-402/unit-08/fig-U8-9.ur.dark.svg
 - history/prompts/efpg-402/crew-efpg-402-u08-repair_en.misc.prompt.md
tests:
 - npm run check:content
 - scripts/heavy.sh node scripts/measure-figure-text.mjs (default and --ci-fonts) on fig-U8-9 EN/UR light/dark
---

## Prompt

# Crew job efpg-402-u08-repair_en

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u08-repair_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/efpg-402/reviews/unit-08/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 8 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFPG-402 Unit 8 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-08/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Open findings from the latest G3 report
From `specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en.json` (disposition: revise). Resolve each one:
- [blocking] docs/semester-4/efpg-402/unit-08/topic-03.mdx:42 - the action-research definition ("disciplined, self-reflective inquiry ... improve the rationality, effectiveness, and justice of their own educational practices") is cited to (Hepburn & Andersen, 2015/2026; Yadav, 2002). The bound sep-scientific-method.md excerpts 1-6 are about the scientific method (systematic observation, hypothesis testing, Popper corroboration, Dewey's inquiry steps, fallibility) and do not define action research; the rationality/effectiveness/justice formulation is Carr & Kemmis-style. The co-cited Yadav is unread (tit...
- [advisory] docs/semester-4/efpg-402/unit-08/topic-01.mdx:44 - "fostering what Yadav (2002) identifies as a scientific temper" rests on the unread print monograph for that specific attribution; the bound ncp-science-2022.md excerpt does not name scientific temper. sources/unit-08.md:14 "No claim in the unit rests on it alone" is therefore overstated at claim level. Repair: soften or disclose the attribution as title-level (D-2026-0001), or bind supporting evidence, and qualify the declaration (as Unit 5 did).
- [advisory] docs/semester-4/efpg-402/unit-08/topic-02.mdx:47 - "Coined by Lee Shulman" (PCK), also stated in MCQ 3, has no bound source supporting the Shulman attribution (ncp-science-2022.md does not mention PCK/Shulman; yadav-2002 unread). The claim is factually correct but unbound. Repair: bind a Shulman excerpt or present PCK without the source-dependent "coined by" attribution.
- [advisory] static/img/figures/efpg-402/unit-08/fig-U8-9.svg:41 - row 2 is labelled "2. Inquiry & 5E / Instructional Model" but its feature cell reads "5E: Engage, explore, explain;" (three of the five Es). topic-05.mdx prose lists all five (Engage, Explore, Explain, Elaborate, Evaluate) and the figures/unit-08.md prompt lists four. A learner recovering the model from the figure gets an incomplete 5E. Repair: align fig-U8-9 (EN and UR, light and dark) and the manifest prompt to the five Es.
- [advisory] docs/semester-4/efpg-402/unit-08/unit-assessment.mdx - MCQ answer key is B,C,B,B,C,B,B,C,B,B (A 0, B 7, C 3, D 0). B is modal at 7/10 and A/D are never correct, a predictable-position quality issue (keys are all correct). Repair: rebalance option positions so all four letters are used and no letter is overwhelmingly modal, as Units 2/4/5 did.
- [advisory] docs/semester-4/efpg-402/unit-08/unit-assessment.mdx ERQ 3 - supplies a pre-written distance-time-graph scenario, whereas content-spec.md:494 worded the required Create item as planning an action-research cycle on a science-classroom problem "they observed in school placement". The Create demand is met and the rubric matches. Repair: invite the learner's own placement-observed problem (keeping the graph scenario as an example) or record the deviation.
- [advisory] docs/semester-4/efpg-402/unit-08/topic-04.mdx:44 - reproduces the Brundtland sustainable-development definition verbatim (20 words, italicised) while sources/unit-08.md:3 claims "quotations are under 15 words and cited". The definition IS bound-source-supported (unesco-2017-esd.md excerpt 1) and correctly attributed. Repair: trim the quotation or correct the declaration's word-count claim.
- [advisory] docs/semester-4/efpg-402/unit-08/topic-03.mdx:81 - "melted identical ice cubes in each container to observe heat capacity directly". The bucket-vs-cup demonstration shows total thermal energy (mass x specific heat x temperature), not heat capacity per se. Minor precision; the core heat/temperature misconception correction is sound. Repair: reword to "observe that total thermal energy depends on mass as well as temperature".
- [advisory] docs/semester-4/efpg-402/unit-08/topic-05.mdx:42 and the Historical Evolution section / fig-U8-10 timeline - the four-era periodization (recitation -> verification -> constructivist -> STEM/ESD) is cited to Hepburn & Andersen + NCC, but neither bound excerpt gives that periodization; content-spec.md requires fig-U8-10 "from a bound source". The narrative is broadly accurate. Repair: bind a source for the periodization or present it as the unit's synthesis.
- [advisory] docs/semester-4/efpg-402/unit-08/topic-01..05.mdx Further reading sections use bare URLs as link text (render-inspect advisory bare-URL link text). Repair: use descriptive link text while keeping the APA citation URL.
- [uncertain] render-review tooling limitation (not a content defect): scripts/render-inspect.mjs exited 1 with 11 defects. 10 are "fig-U8-12..16: variant light/.dark not served" because Section D builds geometry URLs as <id>.svg/<id>.dark.svg while those figures are .webp (HTTP 404 by construction). 1 is "topic-05: visible image did not load fig-U8-10.svg" (desktop natural=0x0, a lazy-load capture artifact). Direct HTTP checks (logs/asset-http-check.txt) confirm fig-U8-10.svg (image/svg+xml, 4359 bytes) and all six WebPs serve HTTP 200; fig-U8-10 loads in A4 print (w=762) and all 20 schematic SVG varian...

## Notes from earlier jobs on this unit
- (efpg-402-u08-review_en, review_en, qwen) Blocking repair is source attribution only: topic-03.mdx:42 needs a real action-research source bound (or the definition presented as the unit's synthesis), keeping the SEP citation on the scientific-method analogy; the assessment bank itself is correct. Mirror any repair in the Urdu draft.
- (efpg-402-u08-review_en, review_en, qwen) fig-U8-9.svg:41 lists 3 of the 5 Es (fix EN/UR, light/dark + manifest prompt); MCQ key A0/B7/C3/D0 needs position rebalancing (UR option order mirrors EN); sources/unit-08.md:14 "no claim rests on it alone" overstates the Yadav grounding.
- (efpg-402-u08-review_en, review_en, qwen) render-review exit 1 is the render-inspect WebP-as-SVG tool defect plus a fig-U8-10 lazy-load artifact (assets confirmed HTTP 200, pages clean), same as Unit 5; it blocks a pass disposition but is not a content defect, so do not "repair" the WebPs.
- (efpg-402-u08-illustrate, illustrate, agy) Banner fig-U8-11 and topic scenes fig-U8-12..16 are placed in English and Urdu files with refreshed G2 gate evidence.
- (efpg-402-u08-illustrate, illustrate, agy) Independent qualified G3 English review and G5 Urdu review (with rendered page inspection) remain open in tasks.md.

## Response snapshot

Applied every Unit 8 G3 finding in English and mirrored each edit into the Urdu draft: the action-research definition and the four-era periodization are now presented as the unit's synthesis (SEP citation kept only on the scientific-method analogy), the Yadav scientific-temper and Shulman PCK attributions were removed and the sources declaration qualified, the heat-capacity wording was corrected, fig-U8-9 (EN/UR, light/dark) and its manifest prompt list all five Es, the MCQ key was rebalanced to A2/B3/C2/D3, ERQ 3 invites a placement-observed problem with a generalized rubric, the Brundtland word-count declaration was corrected, and Further reading uses descriptive link text. Refreshed G2 gate evidence, repointed the G2 tracker row, appended the "advisory: revise; repairs applied" G3 row, and left G3 unticked.

## Outcome

- ✅ Impact: repair_en for EFPG-402 Unit 8 by qwen (attempt 1); all blocking and advisory content findings resolved, the uncertain render-review finding recorded as a tool limitation.
- 🧪 Tests: npm run check:content passed (14/14 gates); measure-figure-text exit 0 on fig-U8-9 EN/UR light/dark in both default and --ci-fonts faces; prepare-gate-evidence ran all 8 draft gates PASS.
- 📁 Files: 30 file(s), listed above.
- 🔁 Next prompts: a fresh independent qualified G3 English review (and G5 Urdu review) on the repaired bytes; the crew planner derives the next stage from main after merge.
- 🧠 Reflection: the blocking sources finding was repaired by synthesis rather than binding a new Carr & Kemmis excerpt, as the review job's note explicitly sanctioned; no bound action-research source existed to bind.

## Handoff (for CEO and agents)

- Shipped / changed: Applied the Unit 8 G3 findings in English and Urdu (definition and periodization as synthesis, attributions removed, sources declaration qualified, five Es in fig-U8-9, MCQ rebalance, ERQ 3 placement wording, Brundtland declaration, heat-capacity wording, descriptive links), refreshed G2 evidence and added the tracker row, leaving G3 unticked.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this job certifies nothing. The action-research definition and fig-U8-10 periodization are the unit's synthesis (recorded in sources/unit-08.md); the content-spec asks for fig-U8-10 "from a bound source", a deviation the next reviewer should judge.
- Pending / next owner: fresh independent G3 English review and G5 Urdu review (with rendered page inspection) remain open; crew lead merges when CI is green.
- Notes for the next job on this unit:
  - render-review still exits 1 on the WebP-as-SVG geometry URLs (fig-U8-12..16) plus a fig-U8-10 desktop lazy-load artifact; assets serve HTTP 200 and pages are clean. This is a render-inspect.mjs tool limitation, not a content defect; do not "repair" the WebPs.
  - MCQ key is now A,C,D,B,D,A,D,C,B,B (A2/B3/C2/D3); Urdu option order mirrors English. The frozen review assessment-solutions.md still records the old key B,C,B,B,C,B,B,C,B,B.
  - fig-U8-9 row 2 now uses three text lines (EN baselines 136/151/166; UR 195/222/249); geometry verified in both faces.
- Paperclip issues affected: none (work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS (14/14); measure-figure-text PASS (default and --ci-fonts); prepare-gate-evidence 8/8 PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none