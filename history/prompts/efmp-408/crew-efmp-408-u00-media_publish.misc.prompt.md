---
id: crew-efmp-408-u00-media_publish
title: crew media_publish EFMP-408 unit 0
stage: misc
date: 2026-12-10
surface: agent
model: claude
feature: efmp-408
branch: crew/efmp-408-u00-media_publish
user: crew
command: crew media_publish
labels: ["crew", "claude", "media_publish"]
links:
  spec: specs/content/efmp-408/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/general/crew-efmp-408-u00-media_publish.misc.prompt.md
 - specs/studio/teaser-stats.json
 - specs/studio/teasers/media-teasers.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-408-u00-media_publish

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-408-u00-media_publish`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner approved publishing efmp-408-ur (`crew publish` via web at 2026-12-02T20:30:36.986Z, video MeJmFE1Bo4A). If the item is `qa3-pass`, advance it: `node scripts/notebook-studio/teaser.mjs advance efmp-408-ur approved --json '{"gates":{"owner":{"verdict":"approve","by":"owner","date":"2026-12-02","note":"crew publish via web"}}}'`. Before setting each video public run `node scripts/media/pacing.mjs check youtube.publish`: if it prints `hold`, set nothing more public, keep the ledger at the state reached (the rest stay `approved`), commit what you advanced, print one CREW-HANDOFF line with the next allowed time and stop; the crew runs this job again then. Right after each video goes public run `node scripts/media/pacing.mjs record youtube.publish`. Any other later `update_video` (a new thumbnail, description or playlist on an existing video) is paced the same way on `youtube.update`. Then set exactly that video (MeJmFE1Bo4A) public with youtube-uploader `update_video` (privacy_status public), confirm with `list_videos`, and advance to `public` with `{"published_at":"<now ISO>"}`. Then run `node scripts/notebook-studio/teaser-stats.mjs` and commit `specs/studio/teaser-stats.json` (the home page ranks teasers by it). Change no other video.

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The EFMP-408 teaser only: `specs/studio/teasers/efmp-408.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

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
- (efmp-408-u00-teaser_script, teaser_script, qwen) Owner approval pending via `crew approve-script efmp-408-ur`; no Flow credit before it (FR-012).
- (efmp-408-u00-teaser_script, teaser_script, qwen) Presenter wardrobe is a navy blue shalwar kameez with a cream dupatta covering the hair (shots 1 and 5); at clip QA reject any take with readable text, maps, flags or emblems.
- (efmp-408-u00-teaser_script, teaser_script, qwen) Approved identity is sha256 14454c82466fa1511e4eab1170e97db87ef3b9bda039aae5d95d8cd35b5f16e9; if the script file changes, `teaser.mjs rehash` while still scripted and ask the owner again.


## Response snapshot

Advanced the efmp-408-ur teaser to approved and then public, set MeJmFE1Bo4A public on YouTube and confirmed it, refreshed teaser-stats.json, and committed with a PHR.

## Outcome

- Impact: media_publish for EFMP-408 Unit 0 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 3 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Advanced the efmp-408-ur teaser to approved and then public, set MeJmFE1Bo4A public on YouTube and confirmed it, refreshed teaser-stats.json, and committed with a PHR.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Owner still has to pin the pinned_comment from `teaser.mjs meta efmp-408-ur` in YouTube Studio; cross-posting (step 11) has not been done.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
