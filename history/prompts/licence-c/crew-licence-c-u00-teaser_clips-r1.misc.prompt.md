---
id: crew-licence-c-u00-teaser_clips-r1
title: crew teaser_clips LICENCE-C unit 0 attempt r1
stage: misc
date: 2026-12-29
surface: agent
model: claude
feature: licence-c
branch: crew/licence-c-u00-teaser_clips-r1
user: crew
command: crew teaser_clips
labels: ["crew", "claude", "teaser_clips"]
links:
  spec: specs/content/licence-c/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/licence-c/crew-licence-c-u00-teaser_clips-r1.misc.prompt.md
 - specs/studio/teasers/media-teasers.json
tests:
 - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief (.crew/brief.md, job licence-c-u00-teaser_clips-r1), Task section verbatim:

The owner approved the licence-c-ur script with `crew approve-script` (via web at 2026-12-27T18:31:20.482Z, script sha256 b6e072f5e375dfb4d4f68e2a71c19abedf99ff2122d2e1f1096be9ecca711a5b). If the ledger item is still `scripted`, record it first: `node scripts/notebook-studio/teaser.mjs advance licence-c-ur script-approved --json '{"gates":{"script":{"verdict":"approve","by":"owner","date":"2026-12-27","note":"crew approve-script via web"}}}'` (it refuses if the script changed). Then run `node scripts/media/teaser-clips.mjs licence-c`: it makes every missing shot through gflow (recovering a clip Flow finished but did not report, never paying twice), records each take, and prints the QG1 result and the QG2 transcript match with a 3-frame strip. Read every strip image and transcript: fail a take with a drawn camera interface, readable text, a map or flag, wrong dress, or speech that misses the line; record each verdict with `node scripts/notebook-studio/teaser.mjs clipqa licence-c-ur <shot> <take> --json '{"verdict":"pass|pass-with-notes|fail","by":"claude","notes":"..."}'`. Retake a failed shot once with `node scripts/media/teaser-clips.mjs licence-c --shots <n>` (at most two retakes per shot; never retake a shot because gflow timed out, the script recovers it). When every shot has a passing take, advance to `clips-generated` and then `clips-qa` with `{"gates":{"clips":{"verdict":"pass","by":"claude"}}}`. If teaser-clips.mjs exits 3, 4 or 5 (MEDIA-HOLD: quota, no producer, or held for the owner), stop: commit any takes it recorded, print its MEDIA-HOLD line as a CREW-HANDOFF line, and exit. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

## Response snapshot

Made shots 2 to 6 (50 Veo Lite credits), reviewed them and recorded verdicts: 2 to 5 pass-with-notes, 6 fail (a featured girl pupil is bareheaded). The run stopped with exit 3 on the hourly cap before shots 7 and 8.

## Outcome

- Impact: LICENCE-C Urdu teaser has passing takes for shots 1 to 5; shots 6 (retake), 7 and 8 are still needed.
- Tests: npm run check:content run in the job worktree before commit.
- Files: 2 file(s), listed above.
- Next prompts: rerun teaser_clips after the hold.
- Reflection: the approved cast asks for covered hair on girl pupils, and Veo Lite does not hold that reliably.

## Handoff (for CEO and agents)

- Shipped / changed: five new takes and their verdicts in the teaser ledger. Item stays `script-approved`. Nothing assembled, uploaded or published.
- Decisions the team must respect: none new.
- Pending / next owner: crew. Retake shot 6 with `--shots 6` (first retake of two), and make shots 7 and 8 with a plain run.
- Owner spot-check points: shot 2 shows a second bell around seconds 4 to 5; shots 4 and 5 have some girls in the background or line with uncovered braids; "ghanti" in shots 3 and 4 transcribes with ghain.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: girl pupil bareheaded (shot 6), duplicated bell (shot 2), lip movement on voice-over shots (3, 4).
- Graders run and results (PASS/FAIL): QG1 PASS and QG2 PASS on shots 2 to 6; visual review FAIL on shot 6.
- Prompt variant (if applicable): teaser@6 recipe
- Next experiment (smallest change to try): none
