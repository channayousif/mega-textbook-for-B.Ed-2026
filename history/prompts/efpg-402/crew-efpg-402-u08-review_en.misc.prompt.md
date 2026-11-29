---
id: crew-efpg-402-u08-review_en
title: crew G3 English review EFPG-402 unit 8
stage: misc
date: 2026-11-29
surface: agent
model: qwen
feature: efpg-402
branch: crew/efpg-402-u08-review_en
user: crew
command: crew review_en
labels: ["crew", "qwen", "review_en"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en.json
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/manifest.json
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/assessment-solutions.md
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/summary.md
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/validate-content.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/check-depth-gate.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/check-figures.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/check-no-em-dash.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/check-no-answer-keys.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/check-docs-sync.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/check-concept-graph.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/check-bloom-bands.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/check-content.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/build-content-status.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/measure-figure-text.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/measure-figure-text-ci-fonts.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/render-review.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/logs/asset-http-check.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/render-inspect.json
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/render-inspect.log
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/desktop-index.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/desktop-topic-01.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/desktop-topic-02.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/desktop-topic-03.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/desktop-topic-04.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/desktop-topic-05.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/desktop-unit-assessment.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/narrow360-index.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/narrow360-topic-01.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/narrow360-topic-02.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/narrow360-topic-03.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/narrow360-topic-04.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/narrow360-topic-05.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en/renders/narrow360-unit-assessment.png
 - specs/content/efpg-402/tasks.md
 - history/prompts/efpg-402/crew-efpg-402-u08-review_en.misc.prompt.md
tests:
 - node scripts/review-evidence.mjs validate specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en.json
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u08-review_en

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u08-review_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of EFPG-402 Unit 8 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/efpg-402/reviews/unit-08/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/efpg-402/unit-08/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFPG-402 8 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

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

## Response snapshot

Independent G3 English review of EFPG-402 Unit 8 completed as agent:qwen. Disposition revise: one blocking sources finding (topic-03 action-research definition misattributed to the SEP scientific-method entry) plus ten advisory/uncertain findings. Contract report validated, advisory tracker row appended, G3 left open and unticked.

## Outcome

- Impact: review_en for EFPG-402 Unit 8 by qwen (attempt 1).
- Tests: node scripts/review-evidence.mjs validate PASS (structurally valid: revise); npm run check:content exit 0; all deterministic content checks exit 0; measure-figure-text and --ci-fonts exit 0 on 20 EN SVGs; render-inspect exit 1 (WebP-as-SVG tool limitation plus fig-U8-10 lazy-load artifact, assets confirmed HTTP 200).
- Files: 36 file(s), listed above.
- Next prompts: a separate author repairs the blocking sources finding and advisories; the parent prepares a fresh manifest and a fresh reviewer rechecks (at most two cycles per stage).
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Advisory G3 evidence report at specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en.json (33 evidence files: manifest, 14 logs, 16 render artifacts, assessment-solutions.md, summary.md) and an advisory G3 tracker row. No content, registry, translation_status or gate status changed.
- Decisions the team must respect: G3 stays advisory and unticked; no certification, no initials, no signature. The independent MCQ key B,C,B,B,C,B,B,C,B,B matches the supplied key exactly, so the bank is correct; the blocking issue is source attribution, not assessment correctness.
- Pending / next owner: a separate repair_en author (not this reviewer) to fix finding 1 and the advisories; then a fresh independent G3 review on a new manifest.
- Notes for the next job on this unit:
  - Blocking: topic-03.mdx:42 action-research definition cites Hepburn & Andersen (SEP scientific-method), whose bound excerpt does not define action research; attribute correctly (bind a Carr & Kemmis / Kemmis & McTaggart excerpt or present as the unit's synthesis) and keep the SEP citation on the scientific-method analogy only.
  - fig-U8-9.svg:41 names "5E" but lists only Engage, explore, explain; align EN/UR light/dark and the manifest prompt to all five Es.
  - MCQ key is A0/B7/C3/D0; rebalance option positions. sources/unit-08.md:14 "No claim rests on it alone" overstates the Yadav scientific-temper attribution; Shulman PCK and the fig-U8-10 four-era periodization are unbound.
  - render-review exit 1 is a tool limitation (Section D probes .svg URLs for the .webp illustrations fig-U8-12..16) plus a fig-U8-10 desktop lazy-load capture artifact; fig-U8-10.svg and all WebPs serve HTTP 200 and pages are clean at three viewports and A4 print. Do not treat these as content defects.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none in the unit's assessment (independent key matched); source-attribution defect in topic-03.
- Graders run and results (PASS/FAIL): review-evidence validate PASS; check:content PASS; render-inspect exit 1 (tool limitation, not content).
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
