---
id: crew-guhq-301-u05-repair_en
title: crew repair_en GUHQ-301 unit 5
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u05-repair_en
user: crew
command: crew repair_en
labels: ["crew", "qwen", "repair_en"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - docs/semester-3/guhq-301/unit-05/topic-01.mdx
 - docs/semester-3/guhq-301/unit-05/topic-02.mdx
 - docs/semester-3/guhq-301/unit-05/unit-assessment.mdx
 - history/prompts/guhq-301/crew-guhq-301-u05-repair_en.misc.prompt.md
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-05/topic-01.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-05/topic-02.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-05/unit-assessment.mdx
 - specs/content/guhq-301/coverage/unit-05.md
 - specs/content/guhq-301/reviews/unit-05/G2/20261130T111940229Z-gates.json
 - specs/content/guhq-301/reviews/unit-05/G2/logs-20261130T111940229Z/check-bloom-bands.txt
 - specs/content/guhq-301/reviews/unit-05/G2/logs-20261130T111940229Z/check-concept-graph.txt
 - specs/content/guhq-301/reviews/unit-05/G2/logs-20261130T111940229Z/check-depth-gate.txt
 - specs/content/guhq-301/reviews/unit-05/G2/logs-20261130T111940229Z/check-docs-sync.txt
 - specs/content/guhq-301/reviews/unit-05/G2/logs-20261130T111940229Z/check-figures.txt
 - specs/content/guhq-301/reviews/unit-05/G2/logs-20261130T111940229Z/check-no-answer-keys.txt
 - specs/content/guhq-301/reviews/unit-05/G2/logs-20261130T111940229Z/check-no-em-dash.txt
 - specs/content/guhq-301/reviews/unit-05/G2/logs-20261130T111940229Z/validate-content.txt
 - specs/content/guhq-301/sources/unit-05.md
 - specs/content/guhq-301/tasks.md
 - static/img/figures/guhq-301/unit-05/fig-U5-4.dark.svg
 - static/img/figures/guhq-301/unit-05/fig-U5-4.svg
 - static/img/figures/guhq-301/unit-05/fig-U5-4.ur.dark.svg
 - static/img/figures/guhq-301/unit-05/fig-U5-4.ur.svg
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-301-u05-repair_en

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u05-repair_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/guhq-301/reviews/unit-05/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 5 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-301 Unit 5 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-301/`, and `static/img/figures/guhq-301/unit-05/`.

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
From `specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json` (disposition: revise). Resolve each one:
- [blocking] MCQ 9 stem misstates the Qur'anic wording. docs/semester-3/guhq-301/unit-05/unit-assessment.mdx MCQ 9 says a pupil "notes that verses 2-5 each begin with wa-min sharri (and from the evil of)". api.quran.com (Uthmani + Saheeh International) gives 113:2 = مِن شَرِّ مَا خَلَقَ (min sharri ma khalaq, "From the evil of that which He created", NO waw); only 113:3, 113:4 and 113:5 begin with wa-min sharri. The stem's premise is therefore false for verse 2. The keyed answer A (the verses list evils hanging on the refuge in verse 1) is otherwise correct. Repair: change the stem to "verses 2-5 each b...
- [advisory] 22:4 quotation diverges from the named translation. docs/semester-3/guhq-301/unit-05/topic-01.mdx quotes 22:4 as "It has been decreed for him that whoever takes him as a protector, he will misguide him and lead him to the punishment of the Blaze." Saheeh International (Quran.com translation 20) reads "whoever turns to him - he will misguide him and will lead him to the punishment of the Blaze", and the Kadir (2022) article's own rendering is also "whoever turns to him". The meaning of tawallahu is preserved but the words "takes him as a protector" are not SI's, yet the quote is presented as...
- [advisory] sources/unit-05.md claims "English quotations are under 15 words and cited by surah and ayah", but four quotations exceed 15 words: 22:4 (~26), 38:29 (16), 2:114 (18) and 92:17-18 (17). The register overclaims and the style-guide Citation format expects short quotations. Repair: shorten the quotations to under 15 words or correct the sources-file claim.
- [advisory] Al-Hilali (2026) is cited in topic-01.mdx prose ("Al-Hilali (2026) showed that English translations ... sit on a spectrum between literal and interpretive") and in Further reading (DOI 10.31185/lark.5636, which Crossref confirms resolves to the literal-vs-interpretive paper), but it is NOT registered in specs/content/guhq-301/sources/unit-05.md (which lists only quran-translation and kadir-2022-asbab). The Dukes Quranic Arabic Corpus cited in topic-02 Further reading is likewise unregistered. The claims are supported (the bound al-hilali text exists), so this is register completeness, not a...
- [advisory] unit-assessment.mdx MCQ key is A4/B6 with no item keyed C or D (1,4,6,7,8,10=B; 2,3,5,9=A). A candidate always picking B scores 6 of 10. Rebalance the key positions (cf. the Unit 2/3 repairs).
- [advisory] topic-01.mdx activity "Which principle is at work?" says "About 20 minutes" but its steps total ~35 minutes: Read 3 min/passage x3 = 9, Classify 3x3 = 9, Match 4x3 = 12, Compare 5 = 35. Repair: state ~35 minutes or shorten the per-passage timings. (topic-02 activity correctly totals 20 minutes.)
- [advisory] The 112 (al-Ikhlas) lesson overreaches the unit's own traceability rule. topic-02.mdx ("the lesson is to keep worship sincere and to treat people as equal before God"), fig-U5-4.svg ("Keep worship sincere and equal") and unit-assessment.mdx RRQ 10 model ("the wording makes worship exclusive and equal ... treat people as equal before God") assert an equality lesson that is not traceable to 112's wording (One, al-Samad, neither begets nor born, no equivalent). The unit teaches that a lesson must be traced to the wording, not bolted on. The sincerity lesson follows from tawhid; the human-equal...
- [advisory] Further-reading links use bare URLs as anchor text (topic-01.mdx: doi.org/10.6007/..., quran.com, doi.org/10.31185/lark.5636; topic-02.mdx: quran.com, doi.org/10.6007/..., corpus.quran.com). render-inspect reports these as advisories on each topic page. Use descriptive anchor text.
- [advisory] specs/content/guhq-301/coverage/unit-05.md assessment trace is incomplete/mis-assigned: the summary says "MCQs 6-10 sample Topic 5.2" but MCQ 6 tests the generality principle (Topic 5.1 / U5-02); and the per-sub-topic evidence lines omit MCQ 2 (U5-01), MCQ 6 (U5-02), MCQ 9 (U5-05), RRQ 2 (U5-01), RRQ 8 and RRQ 10. The per-leaf coverage rows are correct. Repair: fix the summary sentence and add the missing assessment IDs to the evidence lines.
- [advisory] render-review exits 1 on a tool limitation, not content defects: four "variant not served" defects for fig-U5-6/7 (placed .webp illustrations probed as .svg/.dark.svg, which 404 by construction). Direct HTTP checks return 200 for every asset (asset-http-check.txt) and the incremental-scroll diagnostic loads every figure and reaches every wide-table last column (lazy-load-diagnostic.txt). A future pass needs the inspector to probe the actual .webp src, or an owner ruling.

## Notes from earlier jobs on this unit
- (guhq-301-u05-review_en, review_en, qwen) Author repair before a fresh G3: fix MCQ 9 stem (113:2 = min sharri, no waw); other advisories have precise locators in the report.
- (guhq-301-u05-review_en, review_en, qwen) render-review exit 1 is only the WebP .svg-probe limitation (fig-U5-6/7, all assets HTTP 200, scroll diagnostic clean) - do not repair the WebPs or record a false exit 0; a pass needs an inspector real-src fix or owner ruling.
- (guhq-301-u05-review_en, review_en, qwen) Advisory row IS appended to tasks.md (Units 2/3 pattern); G3 stays open/advisory, deployed SHA f761c87b6 matched HEAD; a fresh manifest + fresh independent reviewer recheck is owed (ADR-0019, two-cycle limit).
- (guhq-301-u05-illustrate, illustrate, agy) Unit 5 banner (fig-U5-5) and illustrations (fig-U5-6, fig-U5-7) are placed and verified without text, calligraphy, or sacred figures; G3 and G5 reviews remain open.
- (guhq-301-u05-illustrate, illustrate, agy) G3 review must check the occasion-of-revelation claim for verses 22:3 and 22:4 and conduct the religious-content check in content-spec drafting note 7.


## Response snapshot

Repaired GUHQ-301 Unit 5 against all ten G3 findings in English and Urdu (113:2 MCQ 9 stem, SI 22:4 wording, sub-15-word quotations, two source registrations with matching coverage rows, A3/B2/C3/D2 key rebalance, 35-minute activity, dropped 112 equality claim in prose/fig-U5-4/RRQ 10, descriptive links, corrected coverage trace), refreshed G2 evidence, appended the unticked repairs row, and committed the PHR with check:content passing 14/14.

## Outcome

- Impact: repair_en for GUHQ-301 Unit 5 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 23 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Repaired GUHQ-301 Unit 5 against all ten G3 findings in English and Urdu (113:2 MCQ 9 stem, SI 22:4 wording, sub-15-word quotations, two source registrations with matching coverage rows, A3/B2/C3/D2 key rebalance, 35-minute activity, dropped 112 equality claim in prose/fig-U5-4/RRQ 10, descriptive links, corrected coverage trace), refreshed G2 evidence, appended the unticked repairs row, and committed the PHR with check:content passing 14/14.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The frozen G3 bundle still describes pre-repair bytes (its assessment-solutions.md records the old A4/B6 key and old MCQ 9 stem), so the recheck needs a fresh manifest and a different reviewer run (ADR-0019, two-cycle limit).
  - Do not "repair" fig-U5-6/7: that render-review exit 1 is the .webp-probed-as-.svg limitation; a pass needs an inspector real-src fix or an owner ruling.
  - Editing sources/coverage/concepts/figures after `prepare-gate-evidence.mjs` stales that evidence and forces a re-run; Urdu pages remain unrendered at 360px and A4, carried by G5, which has never run for this unit.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
