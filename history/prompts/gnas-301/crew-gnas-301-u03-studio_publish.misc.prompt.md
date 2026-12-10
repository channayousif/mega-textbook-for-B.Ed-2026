---
id: crew-gnas-301-u03-studio_publish
title: crew studio_publish GNAS-301 unit 3
stage: misc
date: 2026-12-10
surface: agent
model: claude_crew
feature: gnas-301
branch: crew/gnas-301-u03-studio_publish
user: crew
command: crew studio_publish
labels: ["crew", "claude_crew", "studio_publish"]
links:
  spec: specs/content/gnas-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/029-notebook-studio/20261366-gnas-301-u03-studio-publish.green.prompt.md
 - specs/studio/gnas-301/media-unit-03.json
 - specs/studio/gnas-301/unit-03.json
tests:
 - npm run check:content
---

## Prompt

# Crew job gnas-301-u03-studio_publish

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gnas-301-u03-studio_publish`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner watched the private Study Studio items of GNAS-301 Unit 3 and approved them with `crew approve-studio` (via web at 2026-12-10T01:15:24.616Z). Approved keys: t1-en-audio-p1, t1-ur-audio-p1, t2-en-audio-p1, t2-ur-audio-p1, t3-en-audio-p1, t3-ur-audio-p1, t4-en-audio-p1, t4-ur-audio-p1, t1-en-video, t1-ur-video. For each approved key still at `qa3-pass`: `node scripts/notebook-studio/media-ledger.mjs advance GNAS-301 3 <key> approved --json '{"gates":{"owner":{"verdict":"approve","by":"owner","date":"2026-12-10","note":"crew approve-studio via web"}}}'`. Then for each approved item (and any already `approved` from an earlier run) set exactly that video public with youtube-uploader `update_video` (privacy_status public), confirm with `list_videos`, and `node scripts/notebook-studio/media-ledger.mjs advance GNAS-301 3 <key> public --json '{"published_at":"<now ISO>"}'`. Then run `node scripts/notebook-studio/place-media.mjs GNAS-301 3`, `node scripts/check-studio-manifest.mjs` and `node scripts/build-studio-index.mjs`, and commit the ledger, the unit's Studio manifest and your PHR. Change no other video.

Follow `.claude/skills/studio-media/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GNAS-301 Unit 3 Study Studio only: `specs/studio/gnas-301/media-unit-03.json`, the unit's manifest `specs/studio/gnas-301/unit-03.json`, its mind map labels files `specs/studio/gnas-301/unit-03-topic-NN-mindmap-labels.json` and the placed mind map and study guide files under `static/studio/gnas-301/unit-03/`, plus your PHR. Audio and video files live under ~/studio-media and never enter git.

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
- (gnas-301-u03-studio_media-r6, studio_media, claude_crew) Owner spot-check list (7 must-hear): https://youtu.be/l3sREFNZwKA · https://youtu.be/fP-E-FjaIOc · https://youtu.be/9nkUjk1sPYQ · https://youtu.be/O3gwH8nqS5w · https://youtu.be/lcMoSPPj95E · https://youtu.be/-u5JuJNx7gk · https://youtu.be/b3wpFeBUOuk - reply `crew approve-studio GNAS-301 3`
- (gnas-301-u03-studio_media-r6, studio_media, claude_crew) All 10 uploads are private; only the owner's approval opens `studio_publish`. The 390 px EN/UR embed check is still deferred to the placement build, as on the earlier items.
- (gnas-301-u03-studio_media-r6, studio_media, claude_crew) The youtube-uploader MCP still mangles the `tags` array, so each new upload needs the 50-quota `yt-describe.mjs` in-place repair (done for both new items).
- (gnas-301-u03-studio_media-r5, studio_media, claude_crew) `t4-en-audio-p1` and `t4-ur-audio-p1` stay at `qa2-pass`; `youtube.upload` is held until 2026-12-08T21:03:54Z and allows one upload per hour, so they need two separate hours (encoded mp4 and thumbnail ready under `~/studio-media/gnas-301/unit-03/topic-04`).
- (gnas-301-u03-studio_media-r5, studio_media, claude_crew) metadata for both is pre-generated in `.crew/t4-en-meta.json` and `.crew/t4-ur-meta.json` (playlists `PLLdTwYdZvUFc` / `PLH7WvExVOw8U`); `youtube-meta.mjs` needs a built `static/content-index.json`, which is git-ignored, so run `npm run build:content-index` first.


## Response snapshot

Published the owner-approved GNAS-301 Unit 3 Study Studio audio/video items (10 YouTube videos set public, ledger advanced to `placed`, unit manifest rows with `host_url`) and committed the ledger, manifest and PHR.

## Outcome

- Impact: studio_publish for GNAS-301 Unit 3 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 3 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Published the owner-approved GNAS-301 Unit 3 Study Studio audio/video items (10 YouTube videos set public, ledger advanced to `placed`, unit manifest rows with `host_url`) and committed the ledger, manifest and PHR.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - `build-studio-index.mjs` rewrites every `static/studio/flashcards/**` deck (30 unrelated files, key reordering); I reverted them, so revert them again if you rerun it.
  - six of the ten videos were already `public` on YouTube before this job while the ledger still read `qa3-pass`; the ledger now records `published_at` 2026-12-10T01:33:18Z for all ten.
  - the 390 px EN/UR embed check stays deferred to the placement build, as on the earlier units.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
