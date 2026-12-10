---
id: crew-guhq-301-u00-media_publish
title: crew media_publish GUHQ-301 unit 0
stage: misc
date: 2026-12-10
surface: agent
model: claude_crew
feature: guhq-301
branch: crew/guhq-301-u00-media_publish
user: crew
command: crew media_publish
labels: ["crew", "claude_crew", "media_publish"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/030-media-studio/20261410-guhq-301-teaser-publish.green.prompt.md
 - specs/studio/teaser-stats.json
 - specs/studio/teasers/media-teasers.json
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-301-u00-media_publish

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u00-media_publish`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner approved publishing guhq-301-ur (`crew publish` via web at 2026-12-02T20:30:36.480Z, video UZvUtY20H9Q). If the item is `qa3-pass`, advance it: `node scripts/notebook-studio/teaser.mjs advance guhq-301-ur approved --json '{"gates":{"owner":{"verdict":"approve","by":"owner","date":"2026-12-02","note":"crew publish via web"}}}'`. Before setting each video public run `node scripts/media/pacing.mjs check youtube.publish`: if it prints `hold`, set nothing more public, keep the ledger at the state reached (the rest stay `approved`), commit what you advanced, print one CREW-HANDOFF line with the next allowed time and stop; the crew runs this job again then. Right after each video goes public run `node scripts/media/pacing.mjs record youtube.publish`. Any other later `update_video` (a new thumbnail, description or playlist on an existing video) is paced the same way on `youtube.update`. Then set exactly that video (UZvUtY20H9Q) public with youtube-uploader `update_video` (privacy_status public), confirm with `list_videos`, and advance to `public` with `{"published_at":"<now ISO>"}`. Then run `node scripts/notebook-studio/teaser-stats.mjs` and commit `specs/studio/teaser-stats.json` (the home page ranks teasers by it). Change no other video.

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The GUHQ-301 teaser only: `specs/studio/teasers/guhq-301.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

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
- (guhq-301-u00-media_assemble, media_assemble, qwen) guhq-301-ur is at qa3-pass, private YouTube UZvUtY20H9Q; owner must-watch (uncovered-hair notes on shots 2-5, also in the thumbnail's shot-2 frame); publish job gets pinned_comment from `teaser.mjs meta guhq-301-ur`.
- (guhq-301-u00-media_assemble, media_assemble, qwen) Urdu objectives remain omitted; scriptSha hashes the whole script file, so adding them breaks the approved sha and needs a fresh owner approval.
- (guhq-301-u00-media_assemble, media_assemble, qwen) youtube.upload pacing is 2/4 today after this upload; the next upload needs the 45 min (+jitter) gap; list_videos reports no processing status, so playback verification stays with the owner spot-check.
- (guhq-301-u00-teaser_clips, teaser_clips, qwen) guhq-301-ur is at clips-qa with a pass-with-notes clips gate (owner must-watch); media_assemble must use chosenTakes s1t1 s2t2 s3t1 s4t2 s5t1, since shots 2/4 take 1 are the failed overlay/bindi clips.
- (guhq-301-u00-teaser_clips, teaser_clips, qwen) Urdu objectives remain omitted (parseOverview reads "## Course learning outcomes", overview says "## Course outcomes"); scriptSha hashes the whole file, so adding objectives now breaks the approved sha and needs a fresh owner approval - the earlier note saying otherwise is wrong.


## Response snapshot

Published the GUHQ-301 Urdu teaser UZvUtY20H9Q after the owner's web approval, advanced its ledger to public, recorded pacing, refreshed teaser-stats.json and committed the PHR.

## Outcome

- Impact: media_publish for GUHQ-301 Unit 0 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 3 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Published the GUHQ-301 Urdu teaser UZvUtY20H9Q after the owner's web approval, advanced its ledger to public, recorded pacing, refreshed teaser-stats.json and committed the PHR.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - youtube.publish is 2/6 today; the next publish switch is allowed after the 40 min gap and 1/hour cap, about 2026-12-10T16:27Z at the earliest.
  - owner still needs to pin the `pinned_comment` from `node scripts/notebook-studio/teaser.mjs meta guhq-301-ur` in YouTube Studio (the MCP has no comment tool).
  - `node scripts/build-studio-index.mjs` rewrites tracked files under `static/studio/flashcards/`; revert that path before committing any future publish job.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
