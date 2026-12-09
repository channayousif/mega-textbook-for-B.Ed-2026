---
id: crew-efmp-302-u01-studio_media-r2
title: crew studio_media EFMP-302 unit 1
stage: misc
date: 2026-12-09
surface: agent
model: claude_crew
feature: efmp-302
branch: crew/efmp-302-u01-studio_media-r2
user: crew
command: crew studio_media
labels: ["crew", "claude_crew", "studio_media"]
links:
  spec: specs/content/efmp-302/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efmp-302/crew-efmp-302-u01-studio_media-r2.misc.prompt.md
 - specs/studio/efmp-302/media-unit-01.json
 - specs/studio/efmp-302/unit-01-topic-01-mindmap-labels.json
 - specs/studio/efmp-302/unit-01-topic-02-mindmap-labels.json
 - specs/studio/efmp-302/unit-01.json
 - static/studio/efmp-302/unit-01/topic-01/mindmap.en.json
 - static/studio/efmp-302/unit-01/topic-01/mindmap.ur.json
 - static/studio/efmp-302/unit-01/topic-02/mindmap.en.json
 - static/studio/efmp-302/unit-01/topic-02/mindmap.ur.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-302-u01-studio_media-r2

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-302-u01-studio_media-r2`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Run the Study Studio of EFMP-302 Unit 1 (studio-media skill): audio, video, mind maps and study guides. Read `node scripts/notebook-studio/media-ledger.mjs status EFMP-302 1` and carry every audio and video item that is not blocked from its current state up to `qa3-pass`: generate, download, QG1, encode, QG2 (your own transcript check against the topic text; get the transcript with `node scripts/media/transcribe.mjs <file> --lang ur|en --out <file>.txt`), upload PRIVATE, QG3. Mind maps and study guides take the short path `planned` -> `generated` -> `downloaded` -> `qa2-pass` -> `placed` and are never uploaded: create them with NotebookLM (`nlm mindmap create <notebook> --title "<topic title>"`; `nlm report create <notebook> --format 'Study Guide'` in English, `--format 'Create Your Own' --prompt "<study-guide prompt + Urdu register suffix>"` in Urdu), download them under ~/studio-media/efmp-302/unit-01/, and for QG2 check every node or section against the topic text. For a mind map write `specs/studio/efmp-302/unit-01-topic-NN-mindmap-labels.json` (`en_fix` for corrected labels, `ur` with an Urdu label for every node, `ur_title`). At `qa2-pass` run `node scripts/notebook-studio/place-media.mjs efmp-302 1`, which cleans each study guide of answer and rubric sections, writes the files under `static/studio/`, adds the manifest rows and advances them to `placed`; then run `node scripts/check-studio-manifest.mjs`. Never edit the ledger by hand; every change goes through `node scripts/notebook-studio/media-ledger.mjs advance`. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm.studio`: on `hold`, create nothing more, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful creation run `node scripts/media/pacing.mjs record nlm.studio`. Before every YouTube upload run `node scripts/media/pacing.mjs check youtube.upload`: if it prints `hold`, upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful upload run `node scripts/media/pacing.mjs record youtube.upload`. A hold is normal: commit what you advanced and stop with the CREW-HANDOFF line; the crew resumes in the next media hours. When every audio and video item is at `qa3-pass` (and every mind map and study guide `placed`), run `node scripts/notebook-studio/media-ledger.mjs sheet EFMP-302 1` and print one CREW-HANDOFF line with the private links the owner should watch and "reply `crew approve-studio EFMP-302 1`". If `nlm` reports expired cookies, stop and print one CREW-HANDOFF line asking the owner to run `nlm login`; commit nothing else. Commit `specs/studio/efmp-302/media-unit-01.json`, any placed mind map and study guide files, their labels files and manifest rows, with your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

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
- (efmp-302-u01-studio_media-r1, studio_media, qwen) `youtube.upload` held until 2026-11-30T02:39:58Z (1/hr, 2/4 today) - the seven `qa2-pass` audio briefs (t1-ur, t2-en, t2-ur, t3-en, t3-ur, t4-en, t4-ur) are encoded and only need upload slots; `nlm.studio` held until 2026-11-30T01:59:21Z (2/hr, 3/6 today) - the eight `planned` items (t1-en-video, t1-ur-video, four mind maps, two study guides) need creation slots.
- (efmp-302-u01-studio_media-r1, studio_media, qwen) Use rebuilt notebook 8c261482-2825-471a-84a2-ea273f7780cb on the default account (original 3b21d14f is on the signed-out second account); per-topic EN/UR source IDs are in `.crew/sources.json`, and the mind map/study guide ledger items still name 3b21d14f so update `notebook_id` via `advance` when creating them.
- (efmp-302-u01-studio_media-r1, studio_media, qwen) t4-ur-audio carries an `urdu_flag` for the owner's ear; the second nlm profile is still failing (tunnel port 18803 already bound); no EFMP-302 video playlist exists so the unit videos go up without one, and `crew approve-studio efmp-302 1` should wait until every audio/video item reaches qa3-pass.
- (efmp-302-u01-studio_media, studio_media, claude_crew) Both lanes are at their Pacific-day caps (`nlm2.studio` 6/6, `youtube.upload` 4/4, held until 2026-11-28T19:00Z), so the ten still-`planned` items (t4 audios, both unit videos, four mind maps, two study guides) resume next media day; the five `qa2-pass` briefs are encoded and only need an upload slot.
- (efmp-302-u01-studio_media, studio_media, claude_crew) The owner can watch the one ready item now, https://youtu.be/1EDcts9vRag, but `crew approve-studio efmp-302 1` should wait until the remaining audio and video items reach `qa3-pass`; no EFMP-302 video playlist exists, so the videos go up without one.


## Response snapshot

Advanced EFMP-302 Unit 1 Study Studio by uploading the topic 1.1 Urdu audio brief private to qa3-pass, placing the topic 1.1 and 1.2 mind maps (EN+UR) with labels and manifest rows, and recreating the unit overview video to qa2-pass, all committed with its PHR.

## Outcome

- Impact: studio_media for EFMP-302 Unit 1 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 9 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Advanced EFMP-302 Unit 1 Study Studio by uploading the topic 1.1 Urdu audio brief private to qa3-pass, placing the topic 1.1 and 1.2 mind maps (EN+UR) with labels and manifest rows, and recreating the unit overview video to qa2-pass, all committed with its PHR.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - `youtube.upload` is 4/4 for the PKT day (next 2026-12-09T19:00:00Z) and `nlm.studio` is at its 2/hour cap (next 2026-12-09T01:01:01Z), so no upload or creation slot is open now.
  - still `qa2-pass` and needing an upload slot: t2-en, t2-ur, t3-en, t3-ur, t4-en, t4-ur audio plus `t1-en-video` (`t1-en-video.yt.mp4`); still `planned`: t1-ur-video, t3/t4 mind maps, both study guides.
  - nlm auth expires every 20-30 min on this host; run `node scripts/media/nlm-health.mjs` before the next NotebookLM batch (failed calls did not consume a pacing slot).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
