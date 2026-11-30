---
id: crew-guhq-301-u04-repair_en
title: crew repair_en GUHQ-301 unit 4
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u04-repair_en
user: crew
command: crew repair_en
labels: ["crew", "qwen", "repair_en"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - docs/semester-3/guhq-301/unit-04/topic-01.mdx
 - docs/semester-3/guhq-301/unit-04/topic-02.mdx
 - docs/semester-3/guhq-301/unit-04/topic-03.mdx
 - docs/semester-3/guhq-301/unit-04/unit-assessment.mdx
 - history/prompts/guhq-301/crew-guhq-301-u04-repair_en.misc.prompt.md
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-04/topic-01.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-04/topic-02.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-04/topic-03.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-04/unit-assessment.mdx
 - specs/content/guhq-301/concepts/unit-04.md
 - specs/content/guhq-301/coverage/unit-04.md
 - specs/content/guhq-301/figures/unit-04.md
 - specs/content/guhq-301/reviews/unit-04/G2/20261130T085040264Z-gates.json
 - specs/content/guhq-301/reviews/unit-04/G2/20261130T085649052Z-gates.json
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085040264Z/check-bloom-bands.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085040264Z/check-concept-graph.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085040264Z/check-depth-gate.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085040264Z/check-docs-sync.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085040264Z/check-figures.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085040264Z/check-no-answer-keys.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085040264Z/check-no-em-dash.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085040264Z/validate-content.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-bloom-bands.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-concept-graph.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-depth-gate.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-docs-sync.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-figures.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-no-answer-keys.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-no-em-dash.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/validate-content.txt
 - specs/content/guhq-301/sources/unit-04.md
 - specs/content/guhq-301/tasks.md
 - static/img/figures/guhq-301/unit-04/fig-U4-1.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-1.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-1.ur.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-1.ur.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-2.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-2.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-2.ur.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-2.ur.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-3.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-3.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-3.ur.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-3.ur.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-6.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-6.svg
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-301-u04-repair_en

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u04-repair_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/guhq-301/reviews/unit-04/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 4 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-301 Unit 4 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-301/`, and `static/img/figures/guhq-301/unit-04/`.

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
From `specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en.json` (disposition: revise). Resolve each one:
- [blocking] Verse numbering of 103:1/103:2 is wrong throughout the worked example. docs/semester-3/guhq-301/unit-04/topic-01.mdx 'Split' step ('In 103:1 there are five') and fig-U4-2 ('Verse 103:1 word by word'), fig-U4-1 and fig-U4-3 label وَٱلْعَصْرِ إِنَّ ٱلْإِنسَـٰنَ لَفِى خُسْرٍ as 103:1, and the 'Understanding short verses' table splits 103:1='And the time, indeed' / 103:2='mankind is in loss'. The standard division (api.quran.com, corpus.quran.com (103:1:1)=wal-ʿaṣri 'By the time' and (103:2:1)=inna, and the unit's cited Saheeh International) is 103:1=وَٱلْعَصْرِ ('By time'), 103:2=إِنَّ ٱلْإِنس...
- [blocking] The ruku' marker symbol is wrong. docs/semester-3/guhq-301/unit-04/topic-03.mdx (classroom situation, 'Paragraph-level comprehension' explanation, misconception, 'Check your understanding' Q1, Summary) and unit-assessment.mdx (Unit summary, MCQ 1 option B - the keyed answer, RRQ 8 model answer) state a ruku' is 'marked by ۝'. U+06DD ۝ is ARABIC END OF AYAH (the verse-number rosette); a ruku' is marked by ع (U+08D6 small high ʿayn in text, or a full ع in the margin, Indo-Pak tradition). Verified against the Unicode 14095 Quranic-marks proposal, graphemica.com/06DD, koran.center/en/help, kita...
- [blocking] إِنَّ is transliterated 'innā' (long ā) in the prose. docs/semester-3/guhq-301/unit-04/topic-01.mdx word-by-word section ('The second row, إِنَّ (innā), is indeed' and 'Notice how the Arabic puts innā and la to press the point home'), unit-assessment.mdx MCQ 2 stem, MCQ key 2 and ERQ 2 rubric use 'innā'. corpus.quran.com (103:2:1) transliterates it 'inna', and the unit's own fig-U4-1/2/3 use 'inna'; 'innā' would be إِنَّا (indeed we) and contradicts the unit's own rule 2 which contrasts inna (doubled nūn, short a) with inā. Repair: use 'inna' consistently in the prose, MCQ 2, key 2 and ERQ ...
- [blocking] False prerequisite cross-reference. docs/semester-3/guhq-301/unit-04/topic-02.mdx 'Identifying key words and phrases' says 'Three of them come from roots you met in Unit 1: ء م ن (faith), ص ل ح (righteousness, wholeness) and ص ب ر (patience)'. Unit 1 (docs/semester-3/guhq-301/unit-01/topic-02.mdx) taught only ء م ن of these three as a root; ص ل ح and ص ب ر appear only as words in phrases (ٱلصَّـٰلِحَـٰتِ 'righteous deeds' and 2:153 'patience'), not as taught roots, in units 1-3. Repair: drop the 'met in Unit 1' framing for ص ل ح and ص ب ر (present them as new roots) or correct the reference.
- [advisory] specs/content/guhq-301/sources/unit-04.md rafei-2024-ruqu records OpenAlex W4206656713, which resolves to a different paper ('Structural and Thematic Coherence in Qur'ānic Sūrahs (Taswīr) ... Sūrat Al-Nisā' as a model', DOI 10.29117/jcsis.2022.0321). The correct OpenAlex ID for DOI 10.37264/jiqs.v3i2.7 is W7165405460, whose abstract supports every ruku' claim. The DOI, citation and claims are correct; only the locator is wrong. Repair the OpenAlex ID.
- [advisory] unit-assessment.mdx MCQ key is B7/C3 with no item keyed A or D (items 1,3,6,7,8,9,10=B; 2,4,5=C). A candidate always picking B scores 7 of 10. Rebalance the key positions.
- [advisory] specs/content/guhq-301/coverage/unit-04.md design/assessment trace: the summary line counts MCQ 1 under both Topic 4.1 and Topic 4.3 (it is a ruku' item, Topic 4.3 only), and attributes RRQ 10 to U4-09/Topic 4.3 though RRQ 10 analyses 102:1-8, the Topic 4.2 verse-connections example (U4-06). The per-sub-topic matrix rows are correct; fix the summary sentence and the U4-09 evidence line.
- [advisory] static/img/figures/guhq-301/unit-04/fig-U4-6.svg key-word transliteration nits: 106 al-Quraysh 'riblat al-shitā' should be 'riḥlat' (ḥā not bā); 108 al-Kawthar 'ṣallī' should be 'ṣalli' (short i, matching the prose); 110 an-Naṣr 'sabḥ' should be 'sabbḥ' (doubled bā). Minor, but a learner looking up 'riblat' finds no word.
- [advisory] unit-assessment.mdx ERQ 2 repeats the Topic 4.2 summative task (topic-02.mdx): both compare a word-by-word and a meaning-based translation of 103:1-3 and analyse the same bi-l-ḥaqqi 'to truth' choice. Vary the ERQ passage or focus to avoid double-sampling one task.
- [advisory] Further-reading links use bare URLs as anchor text (topic-01..03.mdx); render-inspect reports this as an advisory on each topic page. Use descriptive anchor text.
- [advisory] render-review exits 1 on a tool limitation, not content defects: six 'variant not served' defects for fig-U4-8/9/10 (placed .webp illustrations probed as .svg/.dark.svg, which 404 by construction). Direct HTTP checks return 200 for every flagged asset (asset-http-check.txt) and the incremental-scroll diagnostic loads every figure and reaches every wide-table last column (lazy-load-diagnostic.txt). A future pass needs the inspector to probe the actual .webp src, or an owner ruling.

## Notes from earlier jobs on this unit
- (guhq-301-u04-review_en, review_en, qwen) Author repair before a fresh G3: 103:1/103:2 verse numbering, ruku' marker is ع not ۝, use inna not innā, and roots ص ل ح/ص ب ر were not taught in Unit 1 (report has precise locators).
- (guhq-301-u04-review_en, review_en, qwen) render-review exit 1 is only the WebP .svg-probe limitation (all assets HTTP 200, scroll diagnostic clean) - do not repair the WebPs or record a false exit 0; a pass needs an inspector real-src fix or owner ruling.
- (guhq-301-u04-review_en, review_en, qwen) sources/unit-04.md cites wrong OpenAlex W4206656713 for the Rafei DOI (correct W7165405460); G3 stays open/advisory, deployed SHA a5f8204fa matched HEAD; advisory row is saved as evidence, not appended to tasks.md.
- (guhq-301-u04-illustrate, illustrate, agy) All four raster illustrations (banner fig-U4-7 and topic scenes fig-U4-8..fig-U4-10) are placed in English and Urdu; Unit 4 G3 review and G5 review remain open.
- (guhq-301-u04-illustrate, illustrate, agy) Still pending from earlier jobs: checking rendered Urdu pages at 360px and A4, G3 resolving English 103:1 verse division error, and G5 review of verse meanings and concept labels.


## Response snapshot

Applied all four blocking and seven advisory GUHQ-301 Unit 4 G3 findings in English and Urdu plus the affected SVGs (103:1-2 verse division, ruku' marker ع, inna, Unit 1 root claim, MCQ key A3/B3/C2/D2, ERQ 2 moved to 107:1-4, OpenAlex W7165405460, coverage/concept recount, descriptive links), refreshed G2 evidence, appended the unticked "advisory: revise; repairs applied" G3 row and the PHR, with check:content passing 14/14.

## Outcome

- Impact: repair_en for GUHQ-301 Unit 4 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 46 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Applied all four blocking and seven advisory GUHQ-301 Unit 4 G3 findings in English and Urdu plus the affected SVGs (103:1-2 verse division, ruku' marker ع, inna, Unit 1 root claim, MCQ key A3/B3/C2/D2, ERQ 2 moved to 107:1-4, OpenAlex W7165405460, coverage/concept recount, descriptive links), refreshed G2 evidence, appended the unticked "advisory: revise; repairs applied" G3 row and the PHR, with check:content passing 14/14.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - G3 recheck needs a fresh manifest and an independent reviewer (ADR-0019); the frozen `reviews/unit-04/G3/.../assessment-solutions.md` records the pre-repair key B7/C3 and old ERQ 2, so it must be re-solved against these bytes.
  - do not "repair" fig-U4-8/9/10  -  the render-review exit 1 is the .webp-probed-as-.svg tool limitation (all assets HTTP 200, scroll diagnostic clean); a pass needs an inspector real-src fix or owner ruling.
  - editing `concepts|coverage|sources|figures` after `prepare-gate-evidence.mjs` stales that evidence and forces a re-run (I hit this once); `tasks.md` and `reviews/` are excluded. Urdu 360px/A4 render remains uninspected, carried by G5.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
