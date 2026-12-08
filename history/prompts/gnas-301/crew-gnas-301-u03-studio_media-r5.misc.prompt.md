---
id: crew-gnas-301-u03-studio_media-r5
title: crew studio_media GNAS-301 unit 3
stage: misc
date: 2026-12-08
surface: agent
model: claude_crew
feature: gnas-301
branch: crew/gnas-301-u03-studio_media-r5
user: crew
command: crew studio_media
labels: ["crew", "claude_crew", "studio_media"]
links:
  spec: specs/content/gnas-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/gnas-301/crew-gnas-301-u03-studio_media-r5.misc.prompt.md
 - specs/studio/gnas-301/media-unit-03.json
tests:
 - npm run check:content
 - node scripts/check-studio-manifest.mjs
---

## Prompt

# Crew job gnas-301-u03-studio_media-r5

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gnas-301-u03-studio_media-r5`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Run the Study Studio of GNAS-301 Unit 3 (studio-media skill): audio, video, mind maps and study guides. Read `node scripts/notebook-studio/media-ledger.mjs status GNAS-301 3` and carry every audio and video item that is not blocked from its current state up to `qa3-pass`: generate, download, QG1, encode, QG2 (your own transcript check against the topic text; get the transcript with `node scripts/media/transcribe.mjs <file> --lang ur|en --out <file>.txt`), upload PRIVATE, QG3. Mind maps and study guides take the short path `planned` -> `generated` -> `downloaded` -> `qa2-pass` -> `placed` and are never uploaded: create them with NotebookLM (`nlm mindmap create <notebook> --title "<topic title>"`; `nlm report create <notebook> --format 'Study Guide'` in English, `--format 'Create Your Own' --prompt "<study-guide prompt + Urdu register suffix>"` in Urdu), download them under ~/studio-media/gnas-301/unit-03/, and for QG2 check every node or section against the topic text. For a mind map write `specs/studio/gnas-301/unit-03-topic-NN-mindmap-labels.json` (`en_fix` for corrected labels, `ur` with an Urdu label for every node, `ur_title`). At `qa2-pass` run `node scripts/notebook-studio/place-media.mjs gnas-301 3`, which cleans each study guide of answer and rubric sections, writes the files under `static/studio/`, adds the manifest rows and advances them to `placed`; then run `node scripts/check-studio-manifest.mjs`. Never edit the ledger by hand; every change goes through `node scripts/notebook-studio/media-ledger.mjs advance`. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm.studio`: on `hold`, create nothing more, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful creation run `node scripts/media/pacing.mjs record nlm.studio`. Before every YouTube upload run `node scripts/media/pacing.mjs check youtube.upload`: if it prints `hold`, upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful upload run `node scripts/media/pacing.mjs record youtube.upload`. A hold is normal: commit what you advanced and stop with the CREW-HANDOFF line; the crew resumes in the next media hours. When every audio and video item is at `qa3-pass` (and every mind map and study guide `placed`), run `node scripts/notebook-studio/media-ledger.mjs sheet GNAS-301 3` and print one CREW-HANDOFF line with the private links the owner should watch and "reply `crew approve-studio GNAS-301 3`". If `nlm` reports expired cookies, stop and print one CREW-HANDOFF line asking the owner to run `nlm login`; commit nothing else. Commit `specs/studio/gnas-301/media-unit-03.json`, any placed mind map and study guide files, their labels files and manifest rows, with your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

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
- (gnas-301-u03-studio_media-r4, studio_media, claude_crew) `youtube.upload` is 4/4 for the Pacific day, held until 2026-12-08T19:00:00Z, and allows one upload per hour, so `t3-ur-audio-p1`, `t4-en-audio-p1` and `t4-ur-audio-p1` (all `qa2-pass`, encoded mp4 and thumbnail ready under `~/studio-media/gnas-301/unit-03/topic-03` and `topic-04`) need three separate hours: check pacing, upload private, record, then QG3 and advance.
- (gnas-301-u03-studio_media-r4, studio_media, claude_crew) the second account’s GNAS-301 U3 notebook is `fe6bceb5-97f1-472f-9e4b-f4a5786e3287` (all eight sources; topic-3.4 EN source `60d94088-a345-480b-b75b-266384066d66`); the original `a32ca676-…` stays on the first account and the ledger item’s `notebook_id` now points at the second.
- (gnas-301-u03-studio_media-r4, studio_media, claude_crew) `nlm` cookies were expired at 18:07Z and were refreshed from davinci; re-run `node scripts/media/nlm-health.mjs` before the next NotebookLM batch.
- (gnas-301-u03-studio_media-r3, studio_media, claude_crew) Audio `t3-ur`, `t4-en`, `t4-ur` stay at `qa2-pass`; `youtube.upload` is 4/4 today, held until 2026-12-08T19:00:00Z, encoded files and thumbnails ready under `~/studio-media/gnas-301/unit-03/topic-03` and `topic-04`.
- (gnas-301-u03-studio_media-r3, studio_media, claude_crew) `t4-en-mindmap` stays `planned`; `nlm.studio` is 6/6 today, held until 2026-12-08T19:00:00Z; create it with `nlm mindmap create a32ca676-5cc0-4c60-a9b9-73410aa8ec0d --title "Risk assessment and management" --source-ids b6289b28-b256-416e-87d0-e1b3b6fa03af --confirm --json`, then download, QG2, labels, place.


## Response snapshot

Uploaded the topic-3.3 Urdu audio brief private, set its playlist and thumbnail, confirmed it with
`list_videos`, and advanced the ledger item to `qa3-pass`; the remaining two audio items wait on the
`youtube.upload` hourly pacing cap (next slot 2026-12-08T21:03:54Z). Every mind map and study guide
is already `placed` and `check:content` plus `check-studio-manifest` pass.

## Outcome

- Impact: studio_media for GNAS-301 Unit 3 by claude_crew (attempt 5): one private upload, one ledger advance.
- Tests: `npm run check:content` passed (14 gates) and `node scripts/check-studio-manifest.mjs` reported 3 manifests OK.
- Files: 2 file(s), listed above.
- Next prompts: the next media hours upload `t4-en-audio-p1` and `t4-ur-audio-p1` (one per hour), then run the owner sheet.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: `t3-ur-audio-p1` is uploaded private (https://youtu.be/-u5JuJNx7gk), in the UR audio podcast playlist with its custom thumbnail, and advanced to `qa3-pass`; the ledger commit is `507e34775`.
- Decisions the team must respect: every upload stays `privacy_status: private` with `contains_synthetic_media: true`; only the owner's `crew publish` / `crew approve-studio` may change that.
- Pending / next owner: watch the private items and reply `crew approve-studio GNAS-301 3`.
- Notes for the next job on this unit:
  - `t4-en-audio-p1` and `t4-ur-audio-p1` stay at `qa2-pass`; `youtube.upload` is 1/4 for the Pacific day, held until 2026-12-08T21:03:54Z and one upload per hour, so they need two separate hours. Encoded mp4 and thumbnail are ready under `~/studio-media/gnas-301/unit-03/topic-04`.
  - Both metadata payloads are pre-generated and validated: `youtube-meta.mjs` needs a built `static/content-index.json` (git-ignored; run `npm run build:content-index` first). EN playlist `PLLdTwYdZvUFc`, UR playlist `PLH7WvExVOw8U`.
  - All 16 ledger items are now `qa3-pass` or `placed`; `node scripts/notebook-studio/place-media.mjs gnas-301 3` is a no-op (audio/video place only at `public`).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS, check-studio-manifest PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
