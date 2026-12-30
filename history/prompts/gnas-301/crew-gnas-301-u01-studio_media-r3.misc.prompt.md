---
id: crew-gnas-301-u01-studio_media-r3
title: crew studio_media GNAS-301 unit 1 (attempt 4)
stage: misc
date: 2026-12-30
surface: agent
model: claude_crew
feature: gnas-301
branch: crew/gnas-301-u01-studio_media-r3
user: crew
command: crew studio_media
labels: ["crew", "claude_crew", "studio_media"]
links:
  spec: specs/content/gnas-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/gnas-301/crew-gnas-301-u01-studio_media-r3.misc.prompt.md
 - specs/studio/gnas-301/media-unit-01.json
 - specs/studio/gnas-301/unit-01.json
 - specs/studio/gnas-301/unit-01-topic-02-mindmap-labels.json
 - specs/studio/gnas-301/unit-01-topic-03-mindmap-labels.json
 - specs/studio/gnas-301/unit-01-topic-04-mindmap-labels.json
 - static/studio/gnas-301/unit-01/topic-01/studyguide.en.md
 - static/studio/gnas-301/unit-01/topic-01/studyguide.ur.md
 - static/studio/gnas-301/unit-01/topic-02/mindmap.en.json
 - static/studio/gnas-301/unit-01/topic-02/mindmap.ur.json
 - static/studio/gnas-301/unit-01/topic-03/mindmap.en.json
 - static/studio/gnas-301/unit-01/topic-03/mindmap.ur.json
 - static/studio/gnas-301/unit-01/topic-04/mindmap.en.json
 - static/studio/gnas-301/unit-01/topic-04/mindmap.ur.json
tests:
 - npm run check:content
 - node scripts/check-studio-manifest.mjs
---

## Prompt

# Crew job gnas-301-u01-studio_media-r3

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gnas-301-u01-studio_media-r3`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Run the Study Studio of GNAS-301 Unit 1 (studio-media skill): audio, video, mind maps and study guides. Read `node scripts/notebook-studio/media-ledger.mjs status GNAS-301 1` and carry every audio and video item that is not blocked from its current state up to `qa3-pass`: generate, download, QG1, encode, QG2 (your own transcript check against the topic text; get the transcript with `node scripts/media/transcribe.mjs <file> --lang ur|en --out <file>.txt`), upload PRIVATE, QG3. Mind maps and study guides take the short path `planned` -> `generated` -> `downloaded` -> `qa2-pass` -> `placed` and are never uploaded: create them with NotebookLM (`nlm mindmap create <notebook> --title "<topic title>"`; `nlm report create <notebook> --format 'Study Guide'` in English, `--format 'Create Your Own' --prompt "<study-guide prompt + Urdu register suffix>"` in Urdu), download them under ~/studio-media/gnas-301/unit-01/, and for QG2 check every node or section against the topic text. For a mind map write `specs/studio/gnas-301/unit-01-topic-NN-mindmap-labels.json` (`en_fix` for corrected labels, `ur` with an Urdu label for every node, `ur_title`). At `qa2-pass` run `node scripts/notebook-studio/place-media.mjs gnas-301 1`, which cleans each study guide of answer and rubric sections, writes the files under `static/studio/`, adds the manifest rows and advances them to `placed`; then run `node scripts/check-studio-manifest.mjs`. Never edit the ledger by hand; every change goes through `node scripts/notebook-studio/media-ledger.mjs advance`. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm.studio`: on `hold`, create nothing more, print `MEDIA-HOLD: quota until <the next allowed time it printed, ISO> - nlm.studio <its reason>` on a line of its own and one CREW-HANDOFF line with the next allowed time, commit nothing, and stop: the crew requeues the job without using an attempt. Right after each successful creation run `node scripts/media/pacing.mjs record nlm.studio`. Before every YouTube upload run `node scripts/media/youtube.mjs upload-intent <item key> --title "<exact upload title>"` (item key: `<course>-<unit>:<item key>` for Study Studio, e.g. `efmp-301-4:t3-en-video`, or the teaser key). It prints `go ...` (upload now), `done <youtube_id>` (this item is already on YouTube: never upload it again, use that ID) or `hold: ...` (exit 4: upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop). Right after a successful upload run `node scripts/media/youtube.mjs upload-done <item key> <youtube_id>`; if `upload_video` failed before anything was uploaded, run `node scripts/media/youtube.mjs upload-failed <item key> "<error>"`. Never wait out a hold or a cap: no sleep, no polling loop, no scheduled wakeups or background timers. Commit what you advanced, print `MEDIA-HOLD: quota until <the next allowed time, ISO> - <channel> <reason>` on a line of its own (the channel that held, e.g. youtube.upload) and the CREW-HANDOFF line, and end your turn at once; the crew relaunches this job after the reset. A hold is normal: commit what you advanced and stop with the CREW-HANDOFF line; the crew resumes in the next media hours. When every audio and video item is at `qa3-pass` (and every mind map and study guide `placed`), run `node scripts/notebook-studio/media-ledger.mjs sheet GNAS-301 1` and print one CREW-HANDOFF line with the private links the owner should watch and "reply `crew approve-studio GNAS-301 1`". If `nlm` reports expired cookies, stop and print one CREW-HANDOFF line asking the owner to run `nlm login`; commit nothing else. Commit `specs/studio/gnas-301/media-unit-01.json`, any placed mind map and study guide files, their labels files and manifest rows, with your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-media/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GNAS-301 Unit 1 Study Studio only: `specs/studio/gnas-301/media-unit-01.json`, the unit's manifest `specs/studio/gnas-301/unit-01.json`, its mind map labels files `specs/studio/gnas-301/unit-01-topic-NN-mindmap-labels.json` and the placed mind map and study guide files under `static/studio/gnas-301/unit-01/`, plus your PHR. Audio and video files live under ~/studio-media and never enter git.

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
- (gnas-301-u01-studio_media-r2, studio_media, claude_crew) next upload slot 2026-12-30T19:00:00Z (00:00 PKT); upload t2-en-audio-p1 first, then create t2-ur-audio-p1, t3/t4 audio, the two unit videos, mind maps t2-t4 and both study guides; nlm.studio resets to 6 creations at the same instant
- (gnas-301-u01-studio_media-r2, studio_media, claude_crew) t1-en-mindmap is placed with an en_fix on the Karachi smog node, so any later check of topic-01 fidelity should compare against the corrected label, not NotebookLM's raw output
- (gnas-301-u01-studio_media-r1, studio_media, claude_crew) next upload slot is 2026-12-30T19:00:00Z (00:00 PKT); `t2-en-audio-p1` is at `qa2-pass` with its encoded mp4 ready, so upload it first, then generate `t2-ur-audio-p1` and the rest of the 14 planned items (nlm.studio has 4 creations left today but uploads are closed).
- (gnas-301-u01-studio_media, studio_media, claude_crew) The unit ledger has 16 planned items; `t1-en-audio-p1` is private at `qa3-pass` (https://youtu.be/h94mupsyDp4) and `t1-ur-audio-p1` waits at `qa2-pass` for the 00:06Z upload slot.
- (gnas-301-u01-studio_media, studio_media, claude_crew) Still to create: 6 audio briefs (topics 2-4 EN/UR), 2 unit videos, 4 mind maps and 2 study guides; `nlm.studio` allows about 2 per hour, so this job needs several relaunches.

## Feedback from the previous attempt
the worker exited without committing any change

## Response snapshot

Resumed GNAS-301 Unit 1 from the r2 handoff. Created and placed the topic 1.2, 1.3 and 1.4 mind maps with
their Urdu mirrors and labels files, created and placed the English and Urdu Unit 1 study guides (the
built-in quiz, answer key and essay prompts stripped before placement), and took the Urdu topic 1.2 audio
brief from planned to qa2-pass (generated, downloaded, QG1 pass, Kaggle encode, encoded QG1 pass, QG2
transcript check). Stopped at two holds: nlm.studio (15-minute gap, until 2026-12-30T07:09:52Z) and
youtube.upload (daily cap, until 2026-12-30T19:00:00Z), so t2-en-audio-p1 and t2-ur-audio-p1 stay at
qa2-pass waiting for the next upload slot.

## Outcome

- Impact: GNAS-301 Unit 1 now has 7 of its 8 text assets placed (4 mind maps EN+UR, 2 study guides) and
  two audio briefs ready to upload; 6 audio/video items remain planned.
- Tests: `npm run check:content` 14/14 PASS; `node scripts/check-studio-manifest.mjs` 6 manifests OK.
- Files: 12 files listed above (ledger, manifest, 3 labels files, 6 placed assets, PHR).
- Next prompts: the crew relaunches studio_media after 2026-12-30T19:00Z to upload t2-en-audio-p1 first,
  then t2-ur-audio-p1, and to create the remaining topic 3 and 4 audio and the two unit videos.
- Reflection: the audio thumbnail hook defaults to the course code when `--hook` is omitted; the ledger
  title must be passed (or the thumbnail rebuilt from `unitThumbSpec` with `item.title`).

## Handoff (for CEO and agents)

- Shipped / changed: placed mind maps topic 1.2, 1.3, 1.4 (EN and UR) with labels files; placed
  `studyguide.en.md` and `studyguide.ur.md` for Unit 1; `t2-ur-audio-p1` advanced to `qa2-pass`.
- Checked (local / CI / live, or "not checked"): local `check:content` and `check-studio-manifest` pass;
  CI not run (no push or PR); live YouTube not checked (uploads blocked by the daily cap).
- Decisions the team must respect: mind maps and study guides are never uploaded and need no owner watch;
  QG2 against the topic text is their gate; G3/G5 stay advisory; nothing here certifies the unit.
- Pending / next owner: crew. Upload `t2-en-audio-p1` then `t2-ur-audio-p1` at the 19:00Z slot; then create
  `t3-en-audio-p1`, `t3-ur-audio-p1`, `t4-en-audio-p1`, `t4-ur-audio-p1`, `t1-en-video`, `t1-ur-video`.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: the previous attempt exited without committing; this run committed. The audio
  thumbnail hook defaulted to the course code until rebuilt with the ledger title.
- Graders run and results (PASS/FAIL): check:content PASS (14 gates); check-studio-manifest PASS.
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none.
