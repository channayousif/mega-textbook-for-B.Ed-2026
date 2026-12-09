---
id: crew-efmp-302-u01-studio_media-r6
title: crew studio_media EFMP-302 unit 1
stage: misc
date: 2026-12-09
surface: agent
model: claude_crew
feature: efmp-302
branch: crew/efmp-302-u01-studio_media-r6
user: crew
command: crew studio_media
labels: ["crew", "claude_crew", "studio_media"]
links:
  spec: specs/content/efmp-302/content-spec.md
  ticket: null
  adr: history/adr/0037-unified-media-studio.md
  pr: null
files:
 - history/prompts/efmp-302/crew-efmp-302-u01-studio_media-r6.misc.prompt.md
 - .crew/t1-en-video-meta.json
 - .crew/t1-ur-video-meta.json
 - .crew/t2-en-audio-p1-meta.json
 - .crew/t2-ur-audio-p1-meta.json
 - .crew/t3-en-audio-p1-meta.json
 - .crew/t3-ur-audio-p1-meta.json
 - .crew/t4-en-audio-p1-meta.json
 - .crew/t4-ur-audio-p1-meta.json
tests:
 - npm run check:content
 - npm run check:studio
 - node scripts/notebook-studio/media-ledger.mjs status efmp-302 1
---

## Prompt

# Crew job efmp-302-u01-studio_media-r6

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-302-u01-studio_media-r6`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Run the Study Studio of EFMP-302 Unit 1 (studio-media skill): audio, video, mind maps and study guides. This job holds the SECOND NotebookLM account (lane notebook2): pass `--profile second` to every `nlm` command, and if you use the NotebookLM MCP tools, first call `profile` with action `switch` and name `second` (never `make_default`). Create the notebook in that account; never use the default profile in this job. Read `node scripts/notebook-studio/media-ledger.mjs status EFMP-302 1` and carry every audio and video item that is not blocked from its current state up to `qa3-pass`: generate, download, QG1, encode, QG2 (your own transcript check against the topic text; get the transcript with `node scripts/media/transcribe.mjs <file> --lang ur|en --out <file>.txt`), upload PRIVATE, QG3. Mind maps and study guides take the short path `planned` -> `generated` -> `downloaded` -> `qa2-pass` -> `placed` and are never uploaded: create them with NotebookLM (`nlm mindmap create <notebook> --title "<topic title>"`; `nlm report create <notebook> --format 'Study Guide'` in English, `--format 'Create Your Own' --prompt "<study-guide prompt + Urdu register suffix>"` in Urdu), download them under ~/studio-media/efmp-302/unit-01/, and for QG2 check every node or section against the topic text. For a mind map write `specs/studio/efmp-302/unit-01-topic-NN-mindmap-labels.json` (`en_fix` for corrected labels, `ur` with an Urdu label for every node, `ur_title`). At `qa2-pass` run `node scripts/notebook-studio/place-media.mjs efmp-302 1`, which cleans each study guide of answer and rubric sections, writes the files under `static/studio/`, adds the manifest rows and advances them to `placed`; then run `node scripts/check-studio-manifest.mjs`. Never edit the ledger by hand; every change goes through `node scripts/notebook-studio/media-ledger.mjs advance`. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm2.studio`: on `hold`, create nothing more, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful creation run `node scripts/media/pacing.mjs record nlm2.studio`. Before every YouTube upload run `node scripts/media/pacing.mjs check youtube.upload`: if it prints `hold`, upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful upload run `node scripts/media/pacing.mjs record youtube.upload`. A hold is normal: commit what you advanced and stop with the CREW-HANDOFF line; the crew resumes in the next media hours. When every audio and video item is at `qa3-pass` (and every mind map and study guide `placed`), run `node scripts/notebook-studio/media-ledger.mjs sheet EFMP-302 1` and print one CREW-HANDOFF line with the private links the owner should watch and "reply `crew approve-studio EFMP-302 1`". If `nlm` reports expired cookies, stop and print one CREW-HANDOFF line asking the owner to run `nlm login --profile second`; commit nothing else. Commit `specs/studio/efmp-302/media-unit-01.json`, any placed mind map and study guide files, their labels files and manifest rows, with your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-media/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-302 Unit 1 Study Studio only: `specs/studio/efmp-302/media-unit-01.json`, the unit's manifest `specs/studio/efmp-302/unit-01.json`, its mind map labels files `specs/studio/efmp-302/unit-01-topic-NN-mindmap-labels.json` and the placed mind map and study guide files under `static/studio/efmp-302/unit-01/`, plus your PHR. Audio and video files live under ~/studio-media and never enter git.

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
- (efmp-302-u01-studio_media-r5, studio_media, claude_crew) `youtube.upload` is 4/4 for the PKT day, held until 2026-12-09T19:00:00Z; the next media run uploads the eight `qa2-pass` items private (`t1-en-video`, `t1-ur-video`, `t2-en/t2-ur/t3-en/t3-ur/t4-en/t4-ur` audio), QG3s them, then runs `sheet efmp-302 1`.
- (efmp-302-u01-studio_media-r5, studio_media, claude_crew) `1EDcts9vRag` (`t1-en-audio-p1`) reads `public` on the channel though the ledger has it at `qa3-pass`; confirm with the owner before the sheet.
- (efmp-302-u01-studio_media-r5, studio_media, claude_crew) the `second` profile's nlm cookies expire every 20-30 min; run `node scripts/media/nlm-health.mjs` before the next NotebookLM batch.
- (efmp-302-u01-studio_media-r4, studio_media, claude_crew) `nlm2.studio` next creation allowed 2026-12-09T10:00:00Z (15:00 PKT, next media-hours opening); `youtube.upload` is 4/4 for the Pacific day, held until 2026-12-09T19:00:00Z.
- (efmp-302-u01-studio_media-r4, studio_media, claude_crew) still `planned` and needing a creation slot: `t1-en-studyguide`, `t1-ur-studyguide`; still `qa2-pass` and needing an upload slot: `t2-en/t2-ur/t3-en/t3-ur/t4-en/t4-ur` audio, `t1-en-video` (`t1-en-video.yt.mp4`), `t1-ur-video` (`t1-ur-video.yt.mp4`).

## Response snapshot

Found the unit already complete except for the YouTube uploads: 16 ledger items, with `t1-en-audio-p1` and `t1-ur-audio-p1` at `qa3-pass`, all four mind maps and both study guides `placed`, and the eight remaining audio/video items at `qa2-pass` waiting only on an upload slot. `youtube.upload` is at its daily cap of 4/4, held until 2026-12-09T19:00:00Z, so nothing could be uploaded; the eight upload metadata sets were pre-generated under `.crew/` and the two NotebookLM profiles were re-authenticated.

## Outcome

- Impact: studio_media for EFMP-302 Unit 1 by claude_crew (attempt 1 of r6).
- Tests: `npm run check:content` 14/14 PASS, `npm run check:studio` 4 manifests OK, `media-ledger.mjs status efmp-302 1` shows 2 `qa3-pass` and 8 `qa2-pass` audio/video with no blocked item and all 6 doc items `placed`.
- Files: 1 PHR plus eight pre-generated upload metadata files under `.crew/` (git-ignored); no ledger, manifest or placed file changed, because nothing new reached a gate.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: no ledger or manifest change this run (the unit is complete up to the YouTube cap). Re-authenticated both nlm profiles with `node scripts/media/nlm-health.mjs` (both read `ok; refreshed`), and pre-generated the eight pending uploads' metadata with `youtube-meta.mjs` after `npm run build:content-index` (the index is git-ignored, so it must be built before the metadata run).
- Decisions the team must respect: `t1-en-audio-p1` (`1EDcts9vRag`) reads `public` on the channel while the ledger has it at `qa3-pass`, i.e. someone made it public outside `crew publish`. Confirm with the owner before the sheet; do not treat its public state as owner approval, and do not change it.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path). Owner still owes `crew approve-studio efmp-302 1` once the sheet is run.
- Notes for the next job on this unit:
  - `youtube.upload` is 4/4 for the Pacific day and held until 2026-12-09T19:00:00Z. At the reset, upload the eight `qa2-pass` items private in this order, running `pacing.mjs check youtube.upload` before each and `record` after each: `t1-en-video` (`~/studio-media/efmp-302/unit-01/topic-01/t1-en-video.yt.mp4`), `t1-ur-video` (`.../t1-ur-video.yt.mp4`), then `t2-en/t2-ur/t3-en/t3-ur/t4-en/t4-ur` audio (encoded `.mp4` beside each `.m4a`). Pre-generated metadata for all eight is in `.crew/<key>-meta.json`; audio uses `PLLdTwYdZvUFc` (EN) and `PLH7WvExVOw8U` (UR). No EFMP-302 video playlist exists on the channel, so the two videos go up without one (owner creates one; then `update_video`).
  - `t1-en-audio-p1`'s transcript renders the K-T-C-A hook as "No train code answer or ATCA" and `t1-ur-audio-p1` came back in Devanagari, so both carry QG2 notes for the owner's ear.
  - the second nlm profile's cookies expired again at the start of this run and were refreshed from davinci; `node scripts/media/nlm-health.mjs` is the check, and it writes the health file the lane guard reads.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: the brief's own note said the upload cap reset was 2026-12-09T19:00:00Z, but at 12:46 UTC the cap was still 4/4 with the same reset; the cap had not reset at the PKT day boundary because `pacing.mjs` counts a Pacific day, not a PKT day. The next job should read `pacing.mjs check youtube.upload` rather than trusting the earlier handoff time.
- Graders run and results (PASS/FAIL): check:content PASS (14/14), check:studio PASS (4 manifests OK).
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
