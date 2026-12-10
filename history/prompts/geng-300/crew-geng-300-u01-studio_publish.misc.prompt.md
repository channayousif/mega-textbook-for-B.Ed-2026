---
id: crew-geng-300-u01-studio_publish
title: crew studio_publish GENG-300 unit 1
stage: misc
date: 2026-12-10
surface: agent
model: claude_crew
feature: geng-300
branch: crew/geng-300-u01-studio_publish
user: crew
command: crew studio_publish
labels: ["crew", "claude_crew", "studio_publish"]
links:
  spec: specs/content/geng-300/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/030-media-studio/20261400-geng-300-unit-1-studio-publish.green.prompt.md
 - specs/studio/geng-300/media-unit-01.json
 - specs/studio/geng-300/unit-01.json
tests:
 - npm run check:content
---

## Prompt

# Crew job geng-300-u01-studio_publish

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u01-studio_publish`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner watched the private Study Studio items of GENG-300 Unit 1 and approved them with `crew approve-studio` (via web at 2026-12-10T01:15:24.219Z). Approved keys: t1-en-audio-p1, t1-en-video, t2-en-audio-p1, t2-en-video, t3-en-audio-p1, t3-en-video. For each approved key still at `qa3-pass`: `node scripts/notebook-studio/media-ledger.mjs advance GENG-300 1 <key> approved --json '{"gates":{"owner":{"verdict":"approve","by":"owner","date":"2026-12-10","note":"crew approve-studio via web"}}}'`. Then for each approved item (and any already `approved` from an earlier run) set exactly that video public with youtube-uploader `update_video` (privacy_status public), confirm with `list_videos`, and `node scripts/notebook-studio/media-ledger.mjs advance GENG-300 1 <key> public --json '{"published_at":"<now ISO>"}'`. Then run `node scripts/notebook-studio/place-media.mjs GENG-300 1`, `node scripts/check-studio-manifest.mjs` and `node scripts/build-studio-index.mjs`, and commit the ledger, the unit's Studio manifest and your PHR. Change no other video.

Follow `.claude/skills/studio-media/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GENG-300 Unit 1 Study Studio only: `specs/studio/geng-300/media-unit-01.json`, the unit's manifest `specs/studio/geng-300/unit-01.json`, its mind map labels files `specs/studio/geng-300/unit-01-topic-NN-mindmap-labels.json` and the placed mind map and study guide files under `static/studio/geng-300/unit-01/`, plus your PHR. Audio and video files live under ~/studio-media and never enter git.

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
- (geng-300-u01-pack_prep-t03, pack_prep, claude_crew) the owner must approve the Topic 1.3 script (`pack.mjs approve-script geng-300 1 3 --by "curriculum owner"` or `/app/admin/content-packs`); no sha is recorded, so any edit to `script.md` re-opens the gate and NotebookLM must not start first.
- (geng-300-u01-pack_prep-t03, pack_prep, claude_crew) `pack.mjs sync` needs `.env.local` (`DOCUSAURUS_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`), absent from a fresh worktree; this job copied `/home/a2ahs/mega_book_for_B.Ed/.env.local`, which is git-ignored and untracked.
- (geng-300-u01-pack_make-t01-r1, pack_make, claude_crew) the owner's cut-point gate is next: confirm `specs/studio/packs/geng-300/unit-01/topic-01/cuts.json` (duration 470.715 s, title card kept to 26 s, outro trimmed from 467.715 s) on `/app/admin/content-packs`, then `debrand.mjs render`, Gemini Task (Neon, pack-lesson skill) and `frame.mjs` can run.
- (geng-300-u01-pack_make-t01-r1, pack_make, claude_crew) all four NotebookLM artifacts are generated and downloaded in `~/studio-media/packs/geng-300/unit-01/topic-01/notebooklm/` (overview `ed3893d5`, deck `d0b49747`, mind map `cca5f041`, infographic `6dc59888`); nlm logins expire after about five hours, so run `scripts/media/nlm-health.mjs` before the next create.
- (geng-300-u01-pack_make-t01-r1, pack_make, claude_crew) `notebooklm/mindmap.png` came from a scratch renderer (`.crew/render-mindmap.py`) because the `nlm` CLI downloads a mind map only as JSON; the repo still has no helper for it.


## Response snapshot

Published and placed all six approved GENG-300 Unit 1 Study Studio audio/video items, recording the owner's approval in the ledger and adding host_url rows to the unit manifest.

## Outcome

- Impact: studio_publish for GENG-300 Unit 1 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 3 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Published and placed all six approved GENG-300 Unit 1 Study Studio audio/video items, recording the owner's approval in the ledger and adding host_url rows to the unit manifest.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - no GENG-300 video playlist exists on the channel, so the three videos are public with no playlist; add one with `update_video` when the owner creates it.
  - the study guide and t1 video repeat `topic-01.mdx:52`'s backwards collocation line ("commit a mistake, not make a mistake"); the owner should confirm the intended wording.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
