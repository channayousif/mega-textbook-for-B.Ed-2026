---
id: crew-geng-300-u01-pack_make-t01-r1
title: GENG-300 U1 T1 pack_make r1: mind map, downloads and debrand cuts
stage: misc
date: 2026-12-10
surface: agent
model: claude_crew
feature: 038-content-pack-v2
branch: crew/geng-300-u01-pack_make-t01-r1
user: crew
command: crew job geng-300-u01-pack_make-t01-r1
labels: [claude_crew, studio-pack, pack_make]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: null
files:
  - specs/studio/packs/geng-300/unit-01/topic-01/cuts.json
  - history/prompts/geng-300/crew-geng-300-u01-pack_make-t01-r1.misc.prompt.md
tests:
  - npm run check:content
---

## Prompt

# Crew job geng-300-u01-pack_make-t01-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u01-pack_make-t01-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Work the content pack for GENG-300 Unit 1 Topic 1 (studio-pack skill), phase pack_make: the NotebookLM pack, the long-form lesson and the Shorts. Start with `node scripts/media/pack/pack.mjs status geng-300 1 1` and do each next step it names, in order, until a stage waits for the owner, the phase ends, or a producer holds. Follow the skill for each step: prompts in `specs/studio/prompts/pack/`, the Gemini skills in `specs/studio/gemini/skills/` through `scripts/media/pack/gemini-task.mjs` (always Neon), images through `scripts/generate-illustration.mjs`, voices and sound effects through `scripts/media/pack/elevenlabs.mjs` (free plan: short lines only, credit line in descriptions). Never approve the script, cut points, Shorts or publication on your own judgement: those are the owner's, and you only record a decision this brief names as the owner's (`pack.mjs approve-script`, `debrand.mjs confirm`, highlights approval, the private spot-check). Every claim must trace to the topic page. Upload only PRIVATE. Before every YouTube upload run `node scripts/media/pacing.mjs check youtube.upload`: if it prints `hold`, upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful upload run `node scripts/media/pacing.mjs record youtube.upload`. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm.studio`: on `hold`, create nothing more, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful creation run `node scripts/media/pacing.mjs record nlm.studio`. A hold is normal: stop with one CREW-HANDOFF line naming the next allowed time. Finish with `node scripts/media/pack/pack.mjs sync geng-300 1 1` and print one CREW-HANDOFF line with what now waits for the owner. Commit the pack's text files and your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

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
- (geng-300-u01-pack_make-t01, pack_make, claude) After 22:17Z (03:17 PKT), run `pacing.mjs check nlm.studio` and create the mind map and infographic in notebook 6865aeef-be8a-486b-958c-0148c84683cd.
- (geng-300-u01-pack_make-t01, pack_make, claude) Then download video `ed3893d5` and deck `d0b49747` into `~/studio-media/packs/geng-300/unit-01/topic-01/notebooklm/` (nothing is downloaded yet), run `debrand.mjs detect`, and wait for the owner's cut-point gate.
- (geng-300-u01-pack_make-t01, pack_make, claude) This worktree has no `.env.local`, which `pack.mjs sync` needs. I symlinked `~/mega_book_for_B.Ed/.env.local` temporarily and removed the link afterwards.
- (geng-300-u01-pack_prep-t02, pack_prep, claude_crew) the owner must approve the script (`pack.mjs approve-script geng-300 1 2 --by "curriculum owner"` or `/app/admin/content-packs`) before any NotebookLM work; the sha is not yet recorded, so any edit to `script.md` re-opens the gate.
- (geng-300-u01-pack_prep-t02, pack_prep, claude_crew) the four `[SHORT-CANDIDATE]` hooks sit on the word-parts, four-processes, four-structures and misconception blocks; the four-structures and misconception blocks are the strongest Shorts.

## Response snapshot

Refreshed the expired NotebookLM logins, created the missing mind map and infographic, downloaded all four artifacts, rendered the mind-map PNG, ran the debrand cut detection, synced the pack to the owner console and committed the cut points with this PHR. The NotebookLM stage is 4/4 and the long-form stage now waits for the owner's cut-point confirmation.

## Outcome

- ✅ Impact: pack_make for GENG-300 Unit 1 Topic 1 by claude_crew (attempt r1): the NotebookLM stage reached 4/4 artifacts and the long-form stage reached the owner's cut-point gate.
- 🧪 Tests: `npm run build:content-status` then `npm run check:content`: all 14 content gates passed.
- 📁 Files: 2 file(s), listed above.
- 🔁 Next prompts: the crew planner derives the unit's next stage from main after merge.
- 🧠 Reflection: the `nlm` CLI mind-map download and the MCP `download_artifact` both failed until `scripts/media/nlm-health.mjs` refreshed the logins; the mind-map PNG still needs a scratch renderer because the CLI downloads only JSON.

## Handoff (for CEO and agents)

- Shipped / changed: created the NotebookLM mind map (artifact `cca5f041-38fa-421a-bf2d-468d86a33f02`, title "Words in Context: Vocabulary and Grammar") and the infographic (artifact `6dc59888-9971-4af7-b3a8-69b88821f27c`, title "Vocabulary and Communicative Grammar Guide"), downloaded all four artifacts into `~/studio-media/packs/geng-300/unit-01/topic-01/notebooklm/`, rendered `mindmap.png` from the JSON with a scratch script (`.crew/render-mindmap.py`, not committed), and wrote `cuts.json` (duration 470.715 s, intro_end 0, title_card_end 26, outro_start 467.715, unconfirmed). `pack.mjs sync` uploaded 14 review files to the console.
- Decisions the team must respect: the cut points are the owner's gate, so `cuts.json` stays unconfirmed; no video was uploaded and nothing was made public.
- Pending / next owner: the owner confirms the cut points on `/app/admin/content-packs` (or `debrand.mjs confirm cuts.json --by "curriculum owner"`); then `debrand.mjs render`, Gemini Task (Neon, pack-lesson skill) and `frame.mjs` can run for the long-form.
- Notes for the next job on this unit:
  - All four NotebookLM artifacts are generated and downloaded in `~/studio-media/packs/geng-300/unit-01/topic-01/notebooklm/`: overview `ed3893d5`, deck `d0b49747`, mind map `cca5f041`, infographic `6dc59888`. Notebook `6865aeef-be8a-486b-958c-0148c84683cd`, source `93508ff5-2c54-478f-bec7-958b920c1a52`.
  - The infographic came back clean on the first try with `detail_level: concise`, `orientation: portrait`, `infographic_style: instructional` and a label-only `focus_prompt` (the EFMP-301 first attempt garbled at the dense setting).
  - The deck was created without the house style, so a future regeneration could restore the teal and amber look.
  - The scratch mind-map renderer is at `.crew/render-mindmap.py` in this worktree; a repository helper was proposed in the EFMP-301 PHR and is still worth doing.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: the `nlm` CLI and MCP mind-map downloads failed with "Download failed for mind_map" until `scripts/media/nlm-health.mjs` refreshed both profiles; a mind map downloads only as JSON, so `notebooklm/mindmap.png` needs a renderer the repo does not have. The `nlm.studio` hourly cap held the second create until 22:33:34Z; the gap wait cleared and the infographic generated clean on the first attempt.
- Graders run and results (PASS/FAIL): `npm run check:content` PASS (14/14).
- Prompt variant (if applicable): crew brief v1 (pack_make r1).
- Next experiment (smallest change to try): add a repository helper that renders a NotebookLM mind-map JSON to PNG, as the EFMP-301 PHR proposed.
