---
id: crew-geng-300-u01-pack_make-t01
title: crew pack_make GENG-300 unit 1
stage: misc
date: 2026-12-09
surface: agent
model: claude
feature: geng-300
branch: crew/geng-300-u01-pack_make-t01
user: crew
command: crew pack_make
labels: ["crew", "claude", "pack_make"]
links:
  spec: specs/content/geng-300/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/general/crew-geng-300-u01-pack_make-t01.misc.prompt.md
 - specs/studio/packs/geng-300/unit-01/topic-01/script.approval.json
tests:
 - npm run check:content
---

## Prompt

# Crew job geng-300-u01-pack_make-t01

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u01-pack_make-t01`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner APPROVED the script of this pack (web, 2026-12-08T18:07:35.742Z). First check that the sha256 of `specs/studio/packs/geng-300/unit-01/topic-01/script.md` is e48e76cb82677ed3c2d0177c9b195f6e33d40ff2121065ce9ea8a5c141dd1eaa; if it is not, the file changed after the owner decided: change nothing for this gate, stop and print one CREW-HANDOFF line saying so. Then record that approval, which is the owner's and not yours: `node scripts/media/pack/pack.mjs approve-script geng-300 1 1 --by "curriculum owner (web 2026-12-08)"`. Then continue as below. Work the content pack for GENG-300 Unit 1 Topic 1 (studio-pack skill), phase pack_make: the NotebookLM pack, the long-form lesson and the Shorts. Start with `node scripts/media/pack/pack.mjs status geng-300 1 1` and do each next step it names, in order, until a stage waits for the owner, the phase ends, or a producer holds. Follow the skill for each step: prompts in `specs/studio/prompts/pack/`, the Gemini skills in `specs/studio/gemini/skills/` through `scripts/media/pack/gemini-task.mjs` (always Neon), images through `scripts/generate-illustration.mjs`, voices and sound effects through `scripts/media/pack/elevenlabs.mjs` (free plan: short lines only, credit line in descriptions). Never approve the script, cut points, Shorts or publication on your own judgement: those are the owner's, and you only record a decision this brief names as the owner's (`pack.mjs approve-script`, `debrand.mjs confirm`, highlights approval, the private spot-check). Every claim must trace to the topic page. Upload only PRIVATE. Before every YouTube upload run `node scripts/media/pacing.mjs check youtube.upload`: if it prints `hold`, upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful upload run `node scripts/media/pacing.mjs record youtube.upload`. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm.studio`: on `hold`, create nothing more, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful creation run `node scripts/media/pacing.mjs record nlm.studio`. A hold is normal: stop with one CREW-HANDOFF line naming the next allowed time. Finish with `node scripts/media/pack/pack.mjs sync geng-300 1 1` and print one CREW-HANDOFF line with what now waits for the owner. Commit the pack's text files and your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-pack/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GENG-300 Unit 1 Topic 1 content pack only: `specs/studio/packs/geng-300/unit-01/topic-01/`, its static assets under `static/studio/geng-300/unit-01/topic-01/`, its rows in `specs/studio/geng-300/unit-01.json`, plus your PHR. Video, audio and images in progress live under ~/studio-media/packs and never enter git.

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
- (geng-300-u01-pack_prep-t02, pack_prep, claude_crew) the owner must approve the script (`pack.mjs approve-script geng-300 1 2 --by "curriculum owner"` or `/app/admin/content-packs`) before any NotebookLM work; the sha is not yet recorded, so any edit to `script.md` re-opens the gate.
- (geng-300-u01-pack_prep-t02, pack_prep, claude_crew) the four `[SHORT-CANDIDATE]` hooks sit on the word-parts, four-processes, four-structures and misconception blocks; the four-structures and misconception blocks are the strongest Shorts.
- (geng-300-u01-pack_prep-t02, pack_prep, claude_crew) `pack.mjs sync` needs `.env.local`; this worktree's symlink is untracked and should be removed if the deploy env arrives another way.
- (geng-300-u01-pack_prep-t01, pack_prep, claude_crew) the owner must approve the script (`pack.mjs approve-script geng-300 1 1 --by "curriculum owner"` or `/app/admin/content-packs`) before any NotebookLM work; the sha is not yet recorded, so any edit to `script.md` re-opens the gate.
- (geng-300-u01-pack_prep-t01, pack_prep, claude_crew) the topic page carries a known backwards collocation at `docs/semester-300`... precisely `docs/semester-1/geng-300/unit-01/topic-01.mdx:52` ("we commit a mistake (not make a mistake)"), flagged by the earlier media job; my script teaches the standard collocation and leaves the page untouched, so that page line still needs an owner decision.


## Response snapshot

Verified the script sha and recorded the owner's approval, then created the NotebookLM notebook with the topic-only source, the Explainer video and the slide deck, and held at the nlm hourly cap before the mind map and infographic, with a PHR committed.

## Outcome

- Impact: pack_make for GENG-300 Unit 1 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Verified the script sha and recorded the owner's approval, then created the NotebookLM notebook with the topic-only source, the Explainer video and the slide deck, and held at the nlm hourly cap before the mind map and infographic, with a PHR committed.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - After 22:17Z (03:17 PKT), run `pacing.mjs check nlm.studio` and create the mind map and infographic in notebook 6865aeef-be8a-486b-958c-0148c84683cd.
  - Then download video `ed3893d5` and deck `d0b49747` into `~/studio-media/packs/geng-300/unit-01/topic-01/notebooklm/` (nothing is downloaded yet), run `debrand.mjs detect`, and wait for the owner's cut-point gate.
  - This worktree has no `.env.local`, which `pack.mjs sync` needs. I symlinked `~/mega_book_for_B.Ed/.env.local` temporarily and removed the link afterwards.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
