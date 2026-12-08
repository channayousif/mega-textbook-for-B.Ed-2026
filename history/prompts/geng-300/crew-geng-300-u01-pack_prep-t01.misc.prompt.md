---
id: crew-geng-300-u01-pack_prep-t01
title: crew pack_prep GENG-300 unit 1
stage: misc
date: 2026-12-08
surface: agent
model: claude_crew
feature: geng-300
branch: crew/geng-300-u01-pack_prep-t01
user: crew
command: crew pack_prep
labels: ["crew", "claude_crew", "pack_prep"]
links:
  spec: specs/content/geng-300/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/038-content-pack-v2/20261360-geng-300-u01-t1-pack_prep.green.prompt.md
 - specs/studio/packs/geng-300/unit-01/topic-01/angle.md
 - specs/studio/packs/geng-300/unit-01/topic-01/script.md
tests:
 - npm run check:content
---

## Prompt

# Crew job geng-300-u01-pack_prep-t01

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u01-pack_prep-t01`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Work the content pack for GENG-300 Unit 1 Topic 1 (studio-pack skill), phase pack_prep: intake, angle and the script draft. Start with `node scripts/media/pack/pack.mjs status geng-300 1 1` and do each next step it names, in order, until a stage waits for the owner, the phase ends, or a producer holds. Follow the skill for each step: prompts in `specs/studio/prompts/pack/`, the Gemini skills in `specs/studio/gemini/skills/` through `scripts/media/pack/gemini-task.mjs` (always Neon), images through `scripts/generate-illustration.mjs`, voices and sound effects through `scripts/media/pack/elevenlabs.mjs` (free plan: short lines only, credit line in descriptions). Never approve the script, cut points, Shorts or publication on your own judgement: those are the owner's, and you only record a decision this brief names as the owner's (`pack.mjs approve-script`, `debrand.mjs confirm`, highlights approval, the private spot-check). Every claim must trace to the topic page. Upload only PRIVATE. Before every YouTube upload run `node scripts/media/pacing.mjs check youtube.upload`: if it prints `hold`, upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful upload run `node scripts/media/pacing.mjs record youtube.upload`. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm.studio`: on `hold`, create nothing more, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful creation run `node scripts/media/pacing.mjs record nlm.studio`. A hold is normal: stop with one CREW-HANDOFF line naming the next allowed time. Finish with `node scripts/media/pack/pack.mjs sync geng-300 1 1` and print one CREW-HANDOFF line with what now waits for the owner. Commit the pack's text files and your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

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
- (geng-300-u01-studio_media-r2, studio_media, claude_crew) owner spot-check the six private links https://youtu.be/Fre7sTw5_6c, https://youtu.be/ENYN7SBfvio, https://youtu.be/DPYt3jQonhw, https://youtu.be/7ifK57fXOBM, https://youtu.be/U2IwWi49Y7g, https://youtu.be/XEeyIya0_1I, then reply `crew approve-studio geng-300 1`.
- (geng-300-u01-studio_media-r2, studio_media, claude_crew) no GENG-300 video playlist exists on the channel, so the three videos went up without one; `media-ledger.mjs` needs the lowercase course (`sheet geng-300 1`, uppercase returns an empty sheet).
- (geng-300-u01-studio_media-r2, studio_media, claude_crew) the t1 items Fre7sTw5_6c and ENYN7SBfvio already list PUBLIC although the ledger is at qa3-pass, and the study guide repeats the topic's backwards collocation line at `topic-01.mdx:52` ("commit a mistake, not make a mistake").
- (geng-300-u01-studio_media-r1, studio_media, claude_crew) youtube.upload is at its hourly cap of 1; next allowed 2026-11-26T20:22:25Z (4 a day). Remaining qa2-pass items for the next media-hours run: t2-en-video, t3-en-audio-p1 (audio playlist PLLdTwYdZvUFc), t3-en-video (still no GENG-300 video playlist on the channel).
- (geng-300-u01-studio_media-r1, studio_media, claude_crew) t2-en-audio-p1 is private at qa3-pass (https://youtu.be/DPYt3jQonhw). The t1 items Fre7sTw5_6c and ENYN7SBfvio now list as PUBLIC on the channel although the ledger still says qa3-pass, so the owner should still reply `crew approve-studio geng-300 1` to record approval.


## Response snapshot

wrote the GENG-300 Unit 1 Topic 1 content-pack angle and long-form script traced to the topic page, synced them to the console, and stopped at the owner's script-approval gate with all 14 content gates green.

## Outcome

- Impact: pack_prep for GENG-300 Unit 1 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 3 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: wrote the GENG-300 Unit 1 Topic 1 content-pack angle and long-form script traced to the topic page, synced them to the console, and stopped at the owner's script-approval gate with all 14 content gates green.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - the owner must approve the script (`pack.mjs approve-script geng-300 1 1 --by "curriculum owner"` or `/app/admin/content-packs`) before any NotebookLM work; the sha is not yet recorded, so any edit to `script.md` re-opens the gate.
  - the topic page carries a known backwards collocation at `docs/semester-300`... precisely `docs/semester-1/geng-300/unit-01/topic-01.mdx:52` ("we commit a mistake (not make a mistake)"), flagged by the earlier media job; my script teaches the standard collocation and leaves the page untouched, so that page line still needs an owner decision.
  - `pack.mjs sync` needs `.env.local` with `DOCUSAURUS_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`; the worktree symlink is untracked and should be removed if the deploy env arrives another way.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
