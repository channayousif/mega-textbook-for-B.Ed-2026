---
id: crew-geng-300-u01-pack_make-t02
title: crew pack_make GENG-300 unit 1
stage: misc
date: 2026-12-10
surface: agent
model: claude
feature: geng-300
branch: crew/geng-300-u01-pack_make-t02
user: crew
command: crew pack_make
labels: ["crew", "claude", "pack_make"]
links:
  spec: specs/content/geng-300/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/general/crew-geng-300-u01-pack_make-t02.misc.prompt.md
 - specs/studio/packs/geng-300/unit-01/topic-02/script.approval.json
tests:
 - npm run check:content
---

## Prompt

# Crew job geng-300-u01-pack_make-t02

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u01-pack_make-t02`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner APPROVED the script of this pack (web, 2026-12-10T04:45:21.967Z). First check that the sha256 of `specs/studio/packs/geng-300/unit-01/topic-02/script.md` is 1061e15e098d7ca0e0766ba9acae25d173f8c9dd62440eab7edd893b1576c079; if it is not, the file changed after the owner decided: change nothing for this gate, stop and print one CREW-HANDOFF line saying so. Then record that approval, which is the owner's and not yours: `node scripts/media/pack/pack.mjs approve-script geng-300 1 2 --by "curriculum owner (web 2026-12-10)"`. Then continue as below. Work the content pack for GENG-300 Unit 1 Topic 2 (studio-pack skill), phase pack_make: the NotebookLM pack, the long-form lesson and the Shorts. Start with `node scripts/media/pack/pack.mjs status geng-300 1 2` and do each next step it names, in order, until a stage waits for the owner, the phase ends, or a producer holds. Follow the skill for each step: prompts in `specs/studio/prompts/pack/`, the Gemini skills in `specs/studio/gemini/skills/` through `scripts/media/pack/gemini-task.mjs` (always Neon), images through `scripts/generate-illustration.mjs`, voices and sound effects through `scripts/media/pack/elevenlabs.mjs` (free plan: short lines only, credit line in descriptions). Never approve the script, cut points, Shorts or publication on your own judgement: those are the owner's, and you only record a decision this brief names as the owner's (`pack.mjs approve-script`, `debrand.mjs confirm`, highlights approval, the private spot-check). Every claim must trace to the topic page. Upload only PRIVATE. Before every YouTube upload run `node scripts/media/pacing.mjs check youtube.upload`: if it prints `hold`, upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful upload run `node scripts/media/pacing.mjs record youtube.upload`. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm.studio`: on `hold`, create nothing more, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful creation run `node scripts/media/pacing.mjs record nlm.studio`. A hold is normal: stop with one CREW-HANDOFF line naming the next allowed time. Run every long step (Gemini task, render, `scripts/heavy.sh` jobs) in the foreground and wait for it in this turn: you cannot receive background notifications, and ending your turn while a step runs kills the job (EFMP-301 4.1, 2026-12-09). If a step outlasts one command timeout, rerun its status check until it ends. Reuse renders an earlier attempt left in ~/studio-media/packs/ for this topic instead of making them again. Finish with `node scripts/media/pack/pack.mjs sync geng-300 1 2` and print one CREW-HANDOFF line with what now waits for the owner. Commit the pack's text files and your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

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
- (geng-300-u01-pack_make-t03, pack_make, claude_crew) owner gate next: confirm `specs/studio/packs/geng-300/unit-01/topic-03/cuts.json` (duration 495.142 s, title card 29 s, outro from 492.142 s) on `/app/admin/content-packs` or `debrand.mjs confirm ... --by "curriculum owner"`; then render, Gemini Task (Neon), frame, Shorts, static, metadata.
- (geng-300-u01-pack_make-t03, pack_make, claude_crew) `nlm.studio` is at its 6/day cap until 2026-12-10T19:00Z; the deck/infographic keep the corner "Gemini Notebook" mark (owner ruling 2026-11-28).
- (geng-300-u01-studio_publish, studio_publish, claude_crew) no GENG-300 video playlist exists on the channel, so the three videos are public with no playlist; add one with `update_video` when the owner creates it.
- (geng-300-u01-studio_publish, studio_publish, claude_crew) the study guide and t1 video repeat `topic-01.mdx:52`'s backwards collocation line ("commit a mistake, not make a mistake"); the owner should confirm the intended wording.
- (geng-300-u01-pack_prep-t03, pack_prep, claude_crew) the owner must approve the Topic 1.3 script (`pack.mjs approve-script geng-300 1 3 --by "curriculum owner"` or `/app/admin/content-packs`); no sha is recorded, so any edit to `script.md` re-opens the gate and NotebookLM must not start first.


## Response snapshot

Verified the T1.2 script sha256, recorded the owner's script approval, synced the pack to the console and committed it with its PHR; NotebookLM creation is on hold until 19:00Z.

## Outcome

- Impact: pack_make for GENG-300 Unit 1 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Verified the T1.2 script sha256, recorded the owner's script approval, synced the pack to the console and committed it with its PHR; NotebookLM creation is on hold until 19:00Z.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - GENG-300 U1 T2 script approved (sha 1061e15e...); NotebookLM `nlm.studio` is at its daily cap until 2026-12-10T19:00Z, so rerun pack_make after then (nothing generated yet; stage 4 is the next step).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
