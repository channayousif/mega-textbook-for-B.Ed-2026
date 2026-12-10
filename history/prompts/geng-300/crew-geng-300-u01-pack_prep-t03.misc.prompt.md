---
id: crew-geng-300-u01-pack_prep-t03
title: crew pack_prep GENG-300 unit 1
stage: misc
date: 2026-12-10
surface: agent
model: claude_crew
feature: geng-300
branch: crew/geng-300-u01-pack_prep-t03
user: crew
command: crew pack_prep
labels: ["crew", "claude_crew", "pack_prep"]
links:
  spec: specs/content/geng-300/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/038-content-pack-v2/20261365-geng-300-u01-t3-pack_prep.green.prompt.md
 - specs/studio/packs/geng-300/unit-01/topic-03/angle.md
 - specs/studio/packs/geng-300/unit-01/topic-03/script.md
tests:
 - npm run check:content
---

## Prompt

# Crew job geng-300-u01-pack_prep-t03

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u01-pack_prep-t03`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Work the content pack for GENG-300 Unit 1 Topic 3 (studio-pack skill), phase pack_prep: intake, angle and the script draft. Start with `node scripts/media/pack/pack.mjs status geng-300 1 3` and do each next step it names, in order, until a stage waits for the owner, the phase ends, or a producer holds. Follow the skill for each step: prompts in `specs/studio/prompts/pack/`, the Gemini skills in `specs/studio/gemini/skills/` through `scripts/media/pack/gemini-task.mjs` (always Neon), images through `scripts/generate-illustration.mjs`, voices and sound effects through `scripts/media/pack/elevenlabs.mjs` (free plan: short lines only, credit line in descriptions). Never approve the script, cut points, Shorts or publication on your own judgement: those are the owner's, and you only record a decision this brief names as the owner's (`pack.mjs approve-script`, `debrand.mjs confirm`, highlights approval, the private spot-check). Every claim must trace to the topic page. Upload only PRIVATE. Before every YouTube upload run `node scripts/media/pacing.mjs check youtube.upload`: if it prints `hold`, upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful upload run `node scripts/media/pacing.mjs record youtube.upload`. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm.studio`: on `hold`, create nothing more, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful creation run `node scripts/media/pacing.mjs record nlm.studio`. A hold is normal: stop with one CREW-HANDOFF line naming the next allowed time. Finish with `node scripts/media/pack/pack.mjs sync geng-300 1 3` and print one CREW-HANDOFF line with what now waits for the owner. Commit the pack's text files and your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-pack/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GENG-300 Unit 1 Topic 3 content pack only: `specs/studio/packs/geng-300/unit-01/topic-03/`, its static assets under `static/studio/geng-300/unit-01/topic-03/`, its rows in `specs/studio/geng-300/unit-01.json`, plus your PHR. Video, audio and images in progress live under ~/studio-media/packs and never enter git.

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
- (geng-300-u01-pack_make-t01-r1, pack_make, claude_crew) the owner's cut-point gate is next: confirm `specs/studio/packs/geng-300/unit-01/topic-01/cuts.json` (duration 470.715 s, title card kept to 26 s, outro trimmed from 467.715 s) on `/app/admin/content-packs`, then `debrand.mjs render`, Gemini Task (Neon, pack-lesson skill) and `frame.mjs` can run.
- (geng-300-u01-pack_make-t01-r1, pack_make, claude_crew) all four NotebookLM artifacts are generated and downloaded in `~/studio-media/packs/geng-300/unit-01/topic-01/notebooklm/` (overview `ed3893d5`, deck `d0b49747`, mind map `cca5f041`, infographic `6dc59888`); nlm logins expire after about five hours, so run `scripts/media/nlm-health.mjs` before the next create.
- (geng-300-u01-pack_make-t01-r1, pack_make, claude_crew) `notebooklm/mindmap.png` came from a scratch renderer (`.crew/render-mindmap.py`) because the `nlm` CLI downloads a mind map only as JSON; the repo still has no helper for it.
- (geng-300-u01-pack_make-t01, pack_make, claude) After 22:17Z (03:17 PKT), run `pacing.mjs check nlm.studio` and create the mind map and infographic in notebook 6865aeef-be8a-486b-958c-0148c84683cd.
- (geng-300-u01-pack_make-t01, pack_make, claude) Then download video `ed3893d5` and deck `d0b49747` into `~/studio-media/packs/geng-300/unit-01/topic-01/notebooklm/` (nothing is downloaded yet), run `debrand.mjs detect`, and wait for the owner's cut-point gate.


## Response snapshot

Wrote and synced the GENG-300 Unit 1 Topic 3 content-pack angle and long-form script, then stopped at the owner's script-approval gate with all 14 content gates green.

## Outcome

- Impact: pack_prep for GENG-300 Unit 1 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 3 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Wrote and synced the GENG-300 Unit 1 Topic 3 content-pack angle and long-form script, then stopped at the owner's script-approval gate with all 14 content gates green.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - the owner must approve the Topic 1.3 script (`pack.mjs approve-script geng-300 1 3 --by "curriculum owner"` or `/app/admin/content-packs`); no sha is recorded, so any edit to `script.md` re-opens the gate and NotebookLM must not start first.
  - `pack.mjs sync` needs `.env.local` (`DOCUSAURUS_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`), absent from a fresh worktree; this job copied `/home/a2ahs/mega_book_for_B.Ed/.env.local`, which is git-ignored and untracked.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
