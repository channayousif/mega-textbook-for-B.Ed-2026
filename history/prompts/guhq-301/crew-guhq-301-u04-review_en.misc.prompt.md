---
id: crew-guhq-301-u04-review_en
title: crew review_en GUHQ-301 unit 4
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u04-review_en
user: crew
command: crew review_en
labels: ["crew", "qwen", "review_en"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/guhq-301/crew-guhq-301-u04-review_en.misc.prompt.md
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en.json
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/advisory-tracker-row.md
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/assessment-solutions.md
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/limitations.md
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/logs-20261130T052231Z/asset-http-check.txt
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/logs-20261130T052231Z/check-docs-sync.txt
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/logs-20261130T052231Z/check-figures.txt
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/logs-20261130T052231Z/check-no-answer-keys.txt
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/logs-20261130T052231Z/check-no-em-dash.txt
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/logs-20261130T052231Z/check-unit-depth.txt
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/logs-20261130T052231Z/lazy-load-diagnostic.txt
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/logs-20261130T052231Z/measure-figure-text-ci-fonts.txt
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/logs-20261130T052231Z/measure-figure-text.txt
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/logs-20261130T052231Z/validate-content.txt
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/manifest.json
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/desktop-index.png
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/desktop-topic-01.png
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/desktop-topic-02.png
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/desktop-topic-03.png
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/desktop-unit-assessment.png
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/narrow360-index.png
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/narrow360-topic-01.png
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/narrow360-topic-02.png
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/narrow360-topic-03.png
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/narrow360-unit-assessment.png
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/render-inspect.json
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/renders/render-inspect.log
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/source-checks.md
 - specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en/summary.md
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-301-u04-review_en

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u04-review_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GUHQ-301 Unit 4 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/guhq-301/reviews/unit-04/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/guhq-301/unit-04/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-301 4 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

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

## Response snapshot

Added the validated advisory G3 English review of GUHQ-301 Unit 4 (disposition revise: four blocking fact defects - the 103:1/103:2 verse numbering, the ruku' marker symbol, the innā transliteration, and a false Unit-1 root cross-reference - plus seven advisories) with its 28-file evidence folder and PHR, committed on the branch without ticking G3 or pushing.

## Outcome

- Impact: review_en for GUHQ-301 Unit 4 by qwen (attempt 1).
- Tests: npm run check:content passed (all 14 gates) in the job worktree; no finding beyond origin/main.
- Files: 30 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the validated advisory G3 English review of GUHQ-301 Unit 4 (disposition revise) with its 28-file evidence folder and PHR, committed on the branch without ticking G3 or pushing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Author repair needed before a fresh G3: (1) the worked example labels وَالْعَصْرِ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ as "103:1" but the standard division is 103:1=وَالْعَصْرِ / 103:2=إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ (fix fig-U4-1/2/3, Split step, both prose tables, MCQ 2, RRQ 1, ERQ 1/2, key); (2) a ruku' is marked by ع, not ۝ (U+06DD is end-of-ayah) - fix topic-03, MCQ 1 option B, RRQ 8, summaries; (3) use "inna" not "innā" (topic-01, MCQ 2, key 2, ERQ 2 rubric); (4) roots ص ل ح / ص ب ر were not taught in Unit 1 (only ء م ن) - fix the topic-02 cross-reference.
  - Advisory: sources/unit-04.md cites OpenAlex W4206656713 (a different taswīr paper) for the Rafei DOI - correct ID is W7165405460; MCQ key B7/C3 no A/D; coverage trace MCQ 1 double-count + RRQ 10 mis-attribution; fig-U4-6 "riblat"/"ṣallī"/"sabḥ" nits; ERQ 2 repeats Topic 4.2 summative; bare-URL links.
  - render-review exit 1 is the WebP inspector limitation (six .webp .svg-probe 404s; all assets HTTP 200, scroll diagnostic loads every figure and reaches every wide-table last column) - do not "repair" the WebPs or record a false exit 0; a clean unit still needs an inspector real-src fix or owner ruling to reach pass.
  - G3 stays open, report is advisory (deployed SHA a5f8204fa matched HEAD); after repair the parent must prepare a fresh manifest and a fresh reviewer rechecks (max two cycles); advisory tracker row is saved as evidence, not appended to tasks.md.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
