---
id: crew-efpg-402-u00-teaser_script-r1
title: crew teaser_script EFPG-402 unit 0
stage: misc
date: 2026-12-10
surface: agent
model: claude
feature: efpg-402
branch: crew/efpg-402-u00-teaser_script-r1
user: crew
command: crew teaser_script
labels: ["crew", "claude", "teaser_script"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/030-media-studio/20261412-efpg-402-teaser-one-idea.green.prompt.md
 - specs/studio/teasers/efpg-402.json
 - specs/studio/teasers/media-teasers.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u00-teaser_script-r1

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u00-teaser_script-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner rejected the current efpg-402-ur script: "take any one idea, all clips should be connected Also use english terminology with urdu قاعدہ /Law". Revise `specs/studio/teasers/efpg-402.json` to answer that note (keep what was not criticised), run `node scripts/notebook-studio/teaser.mjs check efpg-402` until it passes, then `node scripts/notebook-studio/teaser.mjs rehash efpg-402-ur`. Stop at `scripted`: the owner approves with `crew approve-script efpg-402-ur`. Never call gflow, Flow, Veo or any image or video generator in this job, and never record an approval: no credit may be spent before the owner approves the script (FR-012). Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The EFPG-402 teaser only: `specs/studio/teasers/efpg-402.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Notes from earlier jobs on this unit
- (efpg-402-u00-teaser_script, teaser_script, qwen) Owner approval pending via `crew approve-script efpg-402-ur`; no Flow credit before it (FR-012), no public upload before the owner's `crew publish` (FR-013).
- (efpg-402-u00-teaser_script, teaser_script, qwen) Approved identity sha256 3cfd9b6e0a016f22cdf1daea67e042bb342837c8d8662c6efd1073a7289f9e69; if the script changes, `teaser.mjs rehash` while still scripted and re-ask the owner.
- (efpg-402-u00-teaser_script, teaser_script, qwen) ur objectives omitted because the overview heading is `## Course objectives` (parseOverview only matches `## Course learning outcomes`, counts 0); course_summary kept, so a heading change would re-trigger the QG0 count check.


## Response snapshot

Rewrote the efpg-402-ur teaser script as one connected magnet lesson on finding a law (inductive, then deductive) with English terms, and rehashed it for the owner's approval.

## Outcome

- Impact: teaser_script for EFPG-402 Unit 0 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 3 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Rewrote the efpg-402-ur teaser script as one connected magnet lesson on finding a law (inductive, then deductive) with English terms, and rehashed it for the owner's approval.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - efpg-402-ur is `scripted` with sha256 1d47d16e58813bd218e29f4e1f5cae9a554be6fb0500fd8df784286bbfb36061; no Flow credit before the owner approves it (FR-012).
  - At clip review, check that the foil stays on the tray in shot 4, the two piles are right in shot 5, and the magnet carries no N/S letters in any shot.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
