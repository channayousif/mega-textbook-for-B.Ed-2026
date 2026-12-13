---
id: crew-efmp-301-u03-review_en-r1
title: crew review_en EFMP-301 unit 3
stage: misc
date: 2026-12-13
surface: agent
model: claude
feature: efmp-301
branch: crew/efmp-301-u03-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "claude", "review_en"]
links:
  spec: specs/content/efmp-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efmp-301/crew-efmp-301-u03-review_en-r1.misc.prompt.md
 - specs/content/efmp-301/reviews/unit-03/G3/crew-efmp-301-u03-review_en-r1.json
 - specs/content/efmp-301/reviews/unit-03/G3/crew-efmp-301-u03-review_en-r1/
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-301-u03-review_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-301-u03-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of EFMP-301 Unit 3 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/efmp-301/reviews/unit-03/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/efmp-301/unit-03/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-301 3 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-301 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-301/`, and `static/img/figures/efmp-301/unit-03/`.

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

Produced an independent G3 advisory review of EFMP-301 Unit 3 with a validated evidence report, a carry-forward audit of the latest report, production render and glyph evidence, and an advisory tracker row. Disposition: escalate.

## Outcome

- Impact: review_en for EFMP-301 Unit 3 by claude (attempt r1, second and last cycle).
- Tests: npm run check:content passed (14/14) in the job worktree; report validated with `node scripts/review-evidence.mjs validate`.
- Files: 45 file(s), listed above (report JSON, review subfolder with logs, renders, render-verify, source and assessment evidence, and this PHR).
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Recorded Unit 3's independent G3 advisory review at specs/content/efmp-301/reviews/unit-03/G3/crew-efmp-301-u03-review_en-r1.json with its evidence folder; no unit prose, tracker, registry or publication state was changed.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this branch certifies nothing. The prior round's blocking findings were substantively repaired, but the RRQ 10 repair left a clause that contradicts Topic 3.4's Amjad description; disposition escalate because the ADR-0019 cycle limit is exhausted.
- Pending / next owner: crew lead / owner (rule on the one-clause RRQ 10 repair or authorise a bounded fix, then a fresh independent review). Render/provenance are now evidenced; the remaining owner items are the RRQ 10 clause and the advisory metadata wording.
- Notes for the next job on this unit:
  - Advisory tracker row is supplied as an artifact for parent insertion (advisory-tracker-row.md).
  - The production render was inspected at 1280/360/A4; the single render-inspect defect is the known lazy-load false positive (fig-U3-3), cleared by logs/render-verify.txt.
  - Advisories: sources/unit-03.md preamble overstates the IAE booklet and the seifert-hk equivalence; spiral curriculum and ZPD lack bound passages; the approved "reinforcement is bribes" misconception is not named; bare-URL Further reading links.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS; review-evidence validate PASS (disposition escalate)
- Prompt variant (if applicable): crew brief v1 (review_en-r1)
- Next experiment (smallest change to try): none
