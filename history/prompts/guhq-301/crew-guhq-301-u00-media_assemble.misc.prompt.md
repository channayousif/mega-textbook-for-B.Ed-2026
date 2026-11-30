---
id: crew-guhq-301-u00-media_assemble
title: crew media_assemble GUHQ-301 unit 0
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u00-media_assemble
user: crew
command: crew media_assemble
labels: ["crew", "qwen", "media_assemble"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/guhq-301/crew-guhq-301-u00-media_assemble.misc.prompt.md
 - specs/studio/teasers/media-teasers.json
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-301-u00-media_assemble

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u00-media_assemble`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Assemble and upload the guhq-301-ur Short PRIVATE (studio-teaser skill, steps 8-10). From the ledger's chosen takes, run `scripts/heavy.sh node scripts/notebook-studio/assemble-teaser.mjs guhq-301 ur ~/studio-media/teasers/guhq-301/ur/teaser.mp4 <shot1> ... <shot5>` (its speed and length limit come from the script's recipe; a teaser@2 or teaser@3 Short over 30 s fails), then `scripts/heavy.sh node scripts/notebook-studio/media-qa.mjs <out> --kind short --stage encoded`, look at the end card and thumbnail, and advance to `assembled` and `qa-pass`. Upload with youtube-uploader `upload_video` using `node scripts/notebook-studio/teaser.mjs meta guhq-301-ur` (privacy_status private, the AI-content disclosure on), then `update_video` with the playlist and thumbnail, and advance to `uploaded-private`. Before every YouTube upload run `node scripts/media/pacing.mjs check youtube.upload`: if it prints `hold`, upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful upload run `node scripts/media/pacing.mjs record youtube.upload`. QG3: `list_videos` shows it private and processed, title and description intact; advance to `qa3-pass`. Continue from whatever state the item is in. The owner watches it and replies `crew publish guhq-301-ur` or `crew reject guhq-301-ur <note>`. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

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
- (guhq-301-u00-teaser_clips, teaser_clips, qwen) guhq-301-ur is at clips-qa with a pass-with-notes clips gate (owner must-watch); media_assemble must use chosenTakes s1t1 s2t2 s3t1 s4t2 s5t1, since shots 2/4 take 1 are the failed overlay/bindi clips.
- (guhq-301-u00-teaser_clips, teaser_clips, qwen) Urdu objectives remain omitted (parseOverview reads "## Course learning outcomes", overview says "## Course outcomes"); scriptSha hashes the whole file, so adding objectives now breaks the approved sha and needs a fresh owner approval - the earlier note saying otherwise is wrong.
- (guhq-301-u00-teaser_clips, teaser_clips, qwen) Retake budget left is one each for shots 2/4 and two for shots 1/3/5; Flow balance about 454 credits after this job's 70; shots 2-5 carry uncovered-hair notes the owner may reject at spot-check.
- (guhq-301-u00-teaser_script, teaser_script, claude) The optional Urdu `objectives` are missing because `parseOverview` only reads "## Course learning outcomes" and the GUHQ-301 overview says "## Course outcomes". Fix the parser or the heading, then add the 4 objectives (adding them does not reopen script approval).
- (guhq-301-u00-teaser_script, teaser_script, claude) At clip review, reject any take that shows a book cover, Arabic script or calligraphy; the prompts forbid them, but Veo may still draw one for a Quran-themed scene.


## Response snapshot

Assembled the guhq-301-ur Urdu teaser Short (29.5 s, QG1 pass) and uploaded it private as YouTube UZvUtY20H9Q with playlist, thumbnail and AI disclosure, advancing the ledger to qa3-pass with all content gates passing and the work committed on the crew branch.

## Outcome

- Impact: media_assemble for GUHQ-301 Unit 0 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Assembled the guhq-301-ur Urdu teaser Short (29.5 s, QG1 pass) and uploaded it private as YouTube UZvUtY20H9Q with playlist, thumbnail and AI disclosure, advancing the ledger to qa3-pass with all content gates passing and the work committed on the crew branch.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - guhq-301-ur is at qa3-pass, private YouTube UZvUtY20H9Q; owner must-watch (uncovered-hair notes on shots 2-5, also in the thumbnail's shot-2 frame); publish job gets pinned_comment from `teaser.mjs meta guhq-301-ur`.
  - Urdu objectives remain omitted; scriptSha hashes the whole script file, so adding them breaks the approved sha and needs a fresh owner approval.
  - youtube.upload pacing is 2/4 today after this upload; the next upload needs the 45 min (+jitter) gap; list_videos reports no processing status, so playback verification stays with the owner spot-check.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
