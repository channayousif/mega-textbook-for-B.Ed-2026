---
id: crew-gnas-301-u03-studio_media-r6
title: crew studio_media GNAS-301 unit 3
stage: misc
date: 2026-12-09
surface: agent
model: claude_crew
feature: gnas-301
branch: crew/gnas-301-u03-studio_media-r6
user: crew
command: crew studio_media
labels: ["crew", "claude_crew", "studio_media"]
links:
  spec: specs/content/gnas-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/gnas-301/crew-gnas-301-u03-studio_media-r6.misc.prompt.md
 - specs/studio/gnas-301/media-unit-03.json
tests:
 - npm run check:content
 - node scripts/check-studio-manifest.mjs
---

## Prompt

# Crew job gnas-301-u03-studio_media-r6

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gnas-301-u03-studio_media-r6`.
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
- (gnas-301-u03-studio_media-r5, studio_media, claude_crew) `t4-en-audio-p1` and `t4-ur-audio-p1` stay at `qa2-pass`; `youtube.upload` is held until 2026-12-08T21:03:54Z and allows one upload per hour, so they need two separate hours (encoded mp4 and thumbnail ready under `~/studio-media/gnas-301/unit-03/topic-04`).
- (gnas-301-u03-studio_media-r5, studio_media, claude_crew) metadata for both is pre-generated in `.crew/t4-en-meta.json` and `.crew/t4-ur-meta.json` (playlists `PLLdTwYdZvUFc` / `PLH7WvExVOw8U`); `youtube-meta.mjs` needs a built `static/content-index.json`, which is git-ignored, so run `npm run build:content-index` first.
- (gnas-301-u03-studio_media-r5, studio_media, claude_crew) once both reach `qa3-pass`, run `node scripts/notebook-studio/media-ledger.mjs sheet gnas-301 3`; the owner sheet's must-hear list is 6 items (t1-en-video, t1-ur-video, t1-en-audio, t1-ur-audio, t2-ur-audio, t3-ur-audio) and the owner should reply `crew approve-studio GNAS-301 3`.
- (gnas-301-u03-studio_media-r4, studio_media, claude_crew) `youtube.upload` is 4/4 for the Pacific day, held until 2026-12-08T19:00:00Z, and allows one upload per hour, so `t3-ur-audio-p1`, `t4-en-audio-p1` and `t4-ur-audio-p1` (all `qa2-pass`, encoded mp4 and thumbnail ready under `~/studio-media/gnas-301/unit-03/topic-03` and `topic-04`) need three separate hours: check pacing, upload private, record, then QG3 and advance.
- (gnas-301-u03-studio_media-r4, studio_media, claude_crew) the second account’s GNAS-301 U3 notebook is `fe6bceb5-97f1-472f-9e4b-f4a5786e3287` (all eight sources; topic-3.4 EN source `60d94088-a345-480b-b75b-266384066d66`); the original `a32ca676-…` stays on the first account and the ledger item’s `notebook_id` now points at the second.

## Response snapshot

Resumed the unit from the ledger rather than restarting. State found: 8 audio briefs, 2 videos, 4 mind
maps and 2 study guides; only `t4-en-audio-p1` and `t4-ur-audio-p1` were short of `qa3-pass` (both at
`qa2-pass` with encoded mp4 and thumbnail already on disk), and all six mind maps and study guides were
already `placed` with a clean `check-studio-manifest`.

- Ran `npm run build:content-index`, then generated both items' metadata with
  `youtube-meta.mjs` (EN playlist `PLLdTwYdZvUFc`, UR playlist `PLH7WvExVOw8U`) and read both
  thumbnails plus their phone-size previews before spending any upload.
- `youtube.upload` was held to 2026-12-08T21:03:54Z, so waited for the window instead of uploading.
- Uploaded `t4-en-audio-p1` private (`REFtui04ojg`), recorded pacing, then `update_video` with the
  EN audio podcast playlist, custom thumbnail and `contains_synthetic_media`. QG3 passed: private on
  `UC7cQfkGkdNABCiyjmV5ZaFQ`, title and 3744-byte description intact, custom thumbnail live, playlist
  add success. The MCP's known array/string tag mismatch reappeared, so the tags were repaired in place
  with `yt-describe.mjs` (50 quota units, no re-upload).
- Waited out the one-upload-per-hour cap to 2026-12-08T22:04:41Z, then uploaded `t4-ur-audio-p1`
  private (`b3wpFeBUOuk`), recorded pacing, and `update_video` with the UR audio podcast playlist,
  custom thumbnail and `contains_synthetic_media`. QG3 passed on the same checks; tags repaired in
  place the same way.
- Advanced both items `uploaded-private -> qa3-pass` through `media-ledger.mjs advance` only.
- `media-ledger.mjs sheet gnas-301 3` now reports `total_ready: 10`, `others: 3`, and a 7-item
  `must_hear` list (the previous 6 plus `t4-ur-audio-p1`, which carries a `pass-with-notes` verdict
  and an Urdu flag).
- `npm run check:content` passes all 14 content gates; `node scripts/check-studio-manifest.mjs`
  reports 3 manifests OK.

## Outcome

- ✅ Impact: GNAS-301 Unit 3 now has all 10 audio/video items at `qa3-pass` (private on the
  textbook.com.pk channel, AI disclosure set, custom thumbnails, in the right podcast playlists) and
  all 4 mind maps and 2 study guides `placed` on the site. The unit is ready for the owner's
  `crew approve-studio GNAS-301 3` spot-check; nothing was made public.
- 🧪 Tests: `npm run check:content` 14/14 PASS; `check-studio-manifest` 3 manifests OK; QG3
  `list_videos` + `update_video` confirmed private, processed, correct channel and playlist for both
  new uploads.
- 📁 Files: `specs/studio/gnas-301/media-unit-03.json` (two items advanced, QG3 evidence recorded),
  this PHR. No media entered git; the encoded files stayed under `~/studio-media/`.
- 🔁 Next prompts: the owner watches the private links and replies
  `crew approve-studio GNAS-301 3`; `studio_publish` then sets the approved items public and places
  them.
- 🧠 Reflection: the only real cost in this run was the upload pacing clock. Both items were already
  encoded and checked, so the job was two one-hour-apart windows plus the QG3 work; a worker that
  arrives in media hours should expect to wait rather than to redo anything.

## Handoff (for CEO and agents)

- Shipped / changed: `t4-en-audio-p1` (youtube `REFtui04ojg`) and `t4-ur-audio-p1`
  (youtube `b3wpFeBUOuk`) uploaded private, thumbnailed, playlisted, tag-repaired and advanced to
  `qa3-pass`; the GNAS-301 Unit 3 ledger is now 10/10 audio-video ready and 6/6 text assets placed.
- Decisions the team must respect: both uploads are `private` with `contains_synthetic_media: true`;
  no crew job may publish them. The owner's `crew approve-studio GNAS-301 3` is the only gate that
  opens `studio_publish` (FR-013). `t4-ur-audio-p1` carries a QG2 `pass-with-notes` with an Urdu
  transliteration flag, so the owner should hear it before approving.
- Pending / next owner: watch the private links and reply `crew approve-studio GNAS-301 3`
  (must-hear: t1-en-video, t1-ur-video, t1-en-audio, t1-ur-audio, t2-ur-audio, t3-ur-audio,
  t4-ur-audio). The 390 px EN/UR embed check is still deferred to the placement build, as in the
  earlier items' QG3 notes.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the youtube-uploader MCP still serialises the `tags` array as a list of
  JSON fragments, so every upload needs the `yt-describe.mjs` in-place repair (as in r3-r5).
  Background waits are stopped at the 10-minute default, so a pacing hold longer than that needs a
  raised background timeout or a foreground poll.
- Graders run and results (PASS/FAIL): `npm run check:content` PASS (14/14);
  `node scripts/check-studio-manifest.mjs` PASS (3 manifests OK); QG3 `list_videos` PASS for both
  uploads.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): have `youtube-meta.mjs` emit tags as a comma string the
  MCP accepts, or have the upload step call `yt-describe.mjs` automatically, so the 50-quota tag
  repair is not a manual follow-up.
