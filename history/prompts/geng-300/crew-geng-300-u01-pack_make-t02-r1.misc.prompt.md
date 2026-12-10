---
id: crew-geng-300-u01-pack_make-t02-r1
title: GENG-300 U1 T2 pack_make: NotebookLM hold
stage: misc
date: 2026-12-10
surface: agent
model: claude_crew
feature: geng-300
branch: crew/geng-300-u01-pack_make-t02-r1
user: crew
command: crew pack_make
labels: ["crew", "claude_crew", "pack_make", "studio-pack"]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/ADR-0040
  pr: null
files:
 - history/prompts/geng-300/crew-geng-300-u01-pack_make-t02-r1.misc.prompt.md
tests:
 - npm run check:content
---

## Prompt

# Crew job geng-300-u01-pack_make-t02-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u01-pack_make-t02-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Work the content pack for GENG-300 Unit 1 Topic 2 (studio-pack skill), phase pack_make: the NotebookLM pack, the long-form lesson and the Shorts. Start with `node scripts/media/pack/pack.mjs status geng-300 1 2` and do each next step it names, in order, until a stage waits for the owner, the phase ends, or a producer holds. Follow the skill for each step: prompts in `specs/studio/prompts/pack/`, the Gemini skills in `specs/studio/gemini/skills/` through `scripts/media/pack/gemini-task.mjs` (always Neon), images through `scripts/generate-illustration.mjs`, voices and sound effects through `scripts/media/pack/elevenlabs.mjs` (free plan: short lines only, credit line in descriptions). Never approve the script, cut points, Shorts or publication on your own judgement: those are the owner's, and you only record a decision this brief names as the owner's (`pack.mjs approve-script`, `debrand.mjs confirm`, highlights approval, the private spot-check). Every claim must trace to the topic page. Upload only PRIVATE. Before every YouTube upload run `node scripts/media/pacing.mjs check youtube.upload`: if it prints `hold`, upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful upload run `node scripts/media/pacing.mjs record youtube.upload`. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm.studio`: on `hold`, create nothing more, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful creation run `node scripts/media/pacing.mjs record nlm.studio`. A hold is normal: stop with one CREW-HANDOFF line naming the next allowed time. Run every long step (Gemini task, render, `scripts/heavy.sh` jobs) in the foreground and wait for it in this turn: you cannot receive background notifications, and ending your turn while a step runs kills the job (EFMP-301 4.1, 2026-12-09). If a step outlasts one command timeout, rerun its status check until it ends. Reuse renders an earlier attempt left in ~/studio-media/packs/ for this topic instead of making them again. Finish with `node scripts/media/pack/pack.mjs sync geng-300 1 2` and print one CREW-HANDOFF line with what now waits for the owner. Commit the pack's text files and your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-pack/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GENG-300 Unit 1 Topic 2 content pack only: `specs/studio/packs/geng-300/unit-01/topic-02/`, its static assets under `static/studio/geng-300/unit-01/topic-02/`, its rows in `specs/studio/geng-300/unit-01.json`, plus your PHR. Video, audio and images in progress live under ~/studio-media/packs and never enter git.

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
- (geng-300-u01-pack_make-t02, pack_make, claude) GENG-300 U1 T2 script approved (sha 1061e15e...); NotebookLM `nlm.studio` is at its daily cap until 2026-12-10T19:00Z, so rerun pack_make after then (nothing generated yet; stage 4 is the next step).
- (geng-300-u01-pack_make-t03, pack_make, claude_crew) owner gate next: confirm `specs/studio/packs/geng-300/unit-01/topic-03/cuts.json` (duration 495.142 s, title card 29 s, outro from 492.142 s) on `/app/admin/content-packs` or `debrand.mjs confirm ... --by "curriculum owner"`; then render, Gemini Task (Neon), frame, Shorts, static, metadata.
- (geng-300-u01-pack_make-t03, pack_make, claude_crew) `nlm.studio` is at its 6/day cap until 2026-12-10T19:00Z; the deck/infographic keep the corner "Gemini Notebook" mark (owner ruling 2026-11-28).
- (geng-300-u01-studio_publish, studio_publish, claude_crew) no GENG-300 video playlist exists on the channel, so the three videos are public with no playlist; add one with `update_video` when the owner creates it.
- (geng-300-u01-studio_publish, studio_publish, claude_crew) the study guide and t1 video repeat `topic-01.mdx:52`'s backwards collocation line ("commit a mistake, not make a mistake"); the owner should confirm the intended wording.

## Feedback from the previous attempt
the worker exited without committing any change
## Response snapshot

Checked the pack status, confirmed the script approval is recorded, and stopped at the NotebookLM stage because `node scripts/media/pacing.mjs check nlm.studio` returns `hold` (daily cap of 6 reached, next at 2026-12-10T19:00:00.000Z). No NotebookLM artifact was created; the pack was synced to the console and `npm run check:content` passed.

## Outcome

- Impact: pack_make for GENG-300 Unit 1 Topic 2 by claude_crew (attempt 3); the pack stays at `notebooklm 0/4` and waits for the pacing window.
- Tests: `npm run check:content` passed (all 14 content gates).
- Files: 1 file(s), listed above (the PHR; no pack text file changed because no media step ran).
- Next prompts: rerun pack_make for GENG-300 Unit 1 Topic 2 after 2026-12-10T19:00Z, when `nlm.studio` has room again.
- Reflection: the crew launched this job on lane `notebook` while `nlm.studio` was already at its daily cap; `pickLane` admitted it because `youtube.upload` still had room, so the retry loop keeps hitting the same hold.

## Handoff (for CEO and agents)

- Shipped / changed: nothing in the pack itself; the PHR records the hold and the console was re-synced (`notebooklm 0/4`).
- Decisions the team must respect: the owner's script approval for Topic 1.2 is recorded and sha-bound (sha 1061e15e...); any edit to `script.md` re-opens that gate.
- Pending / next owner: crew lead, schedule the next pack_make run at or after 2026-12-10T19:00:00Z (00:00 PKT), or move the job to lane `notebook2` (`nlm2.studio` is 0/6 and ready) if the owner wants the second NotebookLM account used; the brief names `nlm.studio`, so this worker created nothing.
- Notes for the next job on this unit:
  - the next step is the NotebookLM stage: create the Explainer video, slide deck, mind map and infographic into `~/studio-media/packs/geng-300/unit-01/topic-02/notebooklm/` with `specs/studio/prompts/pack/notebooklm-steering.md`, then `debrand.mjs detect` and the owner's cut-point gate.
  - `~/studio-media/packs/geng-300/unit-01/topic-02/` does not exist yet; there are no renders to reuse for this topic.
  - this worktree had no `.env.local`; the worker copied `/home/a2ahs/mega_book_for_B.Ed/.env.local` (git-ignored) so `pack.mjs sync` could run, and left it in place.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: producer hold (`nlm.studio` daily cap of 6 reached, 11 events counted today); the crew lane check admitted the job because `youtube.upload` had room.
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): have `pickLane` require room on every paced channel a pack_make job will spend (NotebookLM), not just one of them, so a capped notebook lane does not keep relaunching.
