---
id: 20261425
title: EFPC-411 Urdu teaser assembled, QG1 passed, uploaded private and verified (UDvavDi9gio)
stage: green
date: 2026-12-12
surface: agent
model: opus
feature: 029-notebook-studio
branch: crew/efpc-411-u00-media_assemble
user: M Yousif Channa
command: none
labels: [claude_crew, notebook-studio, media-studio, studio-teaser, youtube-shorts]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
  - history/prompts/029-notebook-studio/20261425-efpc-411-ur-teaser-assemble-upload.green.prompt.md
tests:
  - scripts/heavy.sh node scripts/notebook-studio/assemble-teaser.mjs efpc-411 ur (35.13 s)
  - scripts/heavy.sh node scripts/notebook-studio/media-qa.mjs teaser.mp4 --kind short --stage encoded (pass)
  - node scripts/media/youtube.mjs upload-intent efpc-411-ur --title "..." (go)
  - node scripts/notebook-studio/thumbnail.mjs preview teaser.thumb.jpg (hook reads at feed size)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efpc-411-u00-media_assemble

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch
`crew/efpc-411-u00-media_assemble`. Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em
dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev
server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with
`--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your
worktree (for example `.crew/`), never use `/tmp`. Run
`scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI
fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is
git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up
through git, never mark G3/G5 done, never self-sign or use human initials, never edit the style guide,
constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit
file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources,
coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits,
runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*`
directory it writes, and points the unit's G2 en-draft tracker row at the new file before
`npm run check:content`.

## Task

Assemble and upload the efpc-411-ur Short PRIVATE (studio-teaser skill, steps 8-10). From the ledger's
chosen takes, run
`scripts/heavy.sh node scripts/notebook-studio/assemble-teaser.mjs efpc-411 ur ~/studio-media/teasers/efpc-411/ur/teaser.mp4 <shot1> ... <shotN>`
(one path per shot of the script, so 5 to 7 for teaser@4; its speed and length band come from the script's
recipe: teaser@2 and teaser@3 fail over 30 s, teaser@4 runs 30 to 60 s), then
`scripts/heavy.sh node scripts/notebook-studio/media-qa.mjs <out> --kind short --stage encoded`, look at
the end card and thumbnail, and advance to `assembled` and `qa-pass`. Upload with youtube-uploader
`upload_video` using `node scripts/notebook-studio/teaser.mjs meta efpc-411-ur` (privacy_status private,
the AI-content disclosure on), then `update_video` with the playlist and thumbnail, and advance to
`uploaded-private`. Before every YouTube upload run
`node scripts/media/youtube.mjs upload-intent <item key> --title "<exact upload title>"` (item key:
`<course>-<unit>:<item key>` for Study Studio, e.g. `efmp-301-4:t3-en-video`, or the teaser key). It prints
`go ...` (upload now), `done <youtube_id>` (this item is already on YouTube: never upload it again, use
that ID) or `hold: ...` (exit 4: upload nothing more, keep the ledger at the state reached, print one
CREW-HANDOFF line with the next allowed time and stop). Right after a successful upload run
`node scripts/media/youtube.mjs upload-done <item key> <youtube_id>`; if `upload_video` failed before
anything was uploaded, run `node scripts/media/youtube.mjs upload-failed <item key> "<error>"`. QG3:
`list_videos` shows it private and processed, title and description intact; advance to `qa3-pass`.
Continue from whatever state the item is in. The owner watches it and replies
`crew publish efpc-411-ur` or `crew reject efpc-411-ur <note>`. Never make a video public, unlisted or
scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one
job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before
starting.

## Scope

The EFPC-411 teaser only: `specs/studio/teasers/efpc-411.json` and its own item in
`specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under
~/studio-media and never enter git.

## Continue, do not restart

Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status`
and build on it.

## Done when

1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a
   PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit
   needs (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Notes from earlier jobs on this unit

- efpc-411-ur is at clips-qa; chosen takes are s1t2, s2t1, s3t1, s4t1, s5t1, s6t3 (media_assemble should
  use these).
- shot 6 used both allowed retakes (readable dupatta text); shot 1 used one (blackboard text). A further
  re-render needs the owner, not another retake.
- shot 2 has no `precheck` block because its QG2 was run by hand; harmless, the recorded `qa` verdict is
  the gate.
- MEDIA-HOLD: quota until 2026-12-11T17:02:33.103Z - paced: gflow.video: hourly cap of 5 reached.
- The next job should rerun `node scripts/media/teaser-clips.mjs efpc-411` for shot 6 as a background
  process, then read all six strips, record `clipqa` verdicts and advance to `clips-generated` and
  `clips-qa`.

## Response snapshot

Live state matched the brief on the two things that mattered: the item was at `clips-qa` with the six
passing takes the notes named, and the media window was open (00:16 PKT, inside 15:00-09:00).

Chosen takes resolved exactly as the notes said (`teaser.mjs chosenTakes`, the latest passing take per
shot): 1-t2, 2-t1, 3-t1, 4-t1, 5-t1, 6-t3. No hand-picking was needed and no take was retried again, which
matters because shots 1 and 6 had already spent one and two of their two allowed retakes.

Assembly took the recipe's own pace (teaser@4, 1.4x, 30 to 60 s band) and produced 35.13 s, which is
inside the band with room on both sides: the floor warning did not fire and the hard 60 s cap was never
approached. QG1 passed first run with no findings (1080x1920 h264 30 fps, -15.7 LUFS integrated,
-3 dBTP, 0 silences, 0 black runs).

The visual check found nothing to fail. Eleven frames were read across the cut plus one frame at each
edge of every pill window, so the shoutout pill was seen fading in, steady and fading out rather than
only at its midpoint. Captions are the approved narration verbatim and fully inside the lower third;
Urdu reads RTL with the English terms (teacher, lesson, feedback, specific feedback, wait time, seconds,
next step) as inline LTR runs, so `bidiUr` did its job. The end card shows
`textbook.com.pk` and `/ur/semester-4/efpc-411/course-overview/`, which is the exact UR address. The
thumbnail hook reads at phone size on the `thumbnail.mjs preview` grid.

Upload went through the governed door (`upload-intent` printed `go`, not `hold`), then `upload_video`
with `privacy_status: private` and `contains_synthetic_media: true`, then `upload-done`, then
`update_video` for the playlist and thumbnail. `list_videos` and a direct Data API read both confirm
private, `uploadStatus: processed`, title and description intact (4,481 bytes), `madeForKids: false`,
and membership of playlist `PLCJn7gAoYIJs`.

One real defect surfaced and was fixed: the first `update_video` returned `thumbnail_status: success`
while the API still served only the auto-generated landscape crops. A second call did not help on its own,
and the cause was not the call but propagation: once the API exposed a `shortsAspectRatio` thumbnail the
`i9.ytimg.com` Shorts URL served the custom 1080x1920 art. Reported as a propagation delay, not as a
broken uploader.

## Outcome

- ✅ Impact: the EFPC-411 Urdu teaser is finished end to end and sitting private on the channel as
  `UDvavDi9gio`, so the owner's spot-check is the only thing between it and `crew publish`. It is the
  second course to run the value-first recipe at the reviewer's 30 to 60 s band rather than the old hard
  30 s cap, and the first to carry six value beats in one Short.
- 🧪 Tests: `media-qa.mjs --kind short --stage encoded` PASS (35.13 s, 1080x1920, -15.7 LUFS, -3 dBTP,
  0 silences, 0 black runs); `upload-intent` PASS (`go`); `list_videos` and the Data API PASS (private,
  processed, title and description intact); `thumbnail.mjs preview` PASS (hook legible at feed size).
- 📁 Files: `specs/studio/teasers/media-teasers.json` (state, two gates, four history rows, four output
  fields) and this PHR. `specs/studio/teasers/efpc-411.json` was not touched, so its approved hash still
  matches. Media stayed in `~/studio-media`, out of git.
- 🔁 Next prompts: the owner watches `https://youtube.com/shorts/UDvavDi9gio` and replies
  `crew publish efpc-411-ur` or `crew reject efpc-411-ur <note>`. Publishing is the only remaining step
  and it is the owner's alone (FR-013); after it, `teaser-stats.mjs` and the cross-post variants are due.
- 🧠 Reflection: the notes from the earlier job were accurate and load-bearing. They named the exact
  passing take per shot, which let assembly start with no re-derivation, and they carried the warning that
  shots 1 and 6 were at their retake limit, which stopped a tempting third retake on shot 6. The only
  surprise was the thumbnail: a `success` from the uploader is not proof the art is live, so QG3 should
  read the API's `thumbnails` map rather than trusting the return value.

## Handoff (for CEO and agents)

- Shipped / changed: `efpc-411-ur` is at `qa3-pass` in `specs/studio/teasers/media-teasers.json` with
  `gates.qg0 pass`, `gates.script approve/owner`, `gates.clips pass`, `gates.qa1 pass`,
  `gates.qa3 pass`, six clip takes, `encoded_file` and `thumbnail_file` under `~/studio-media`, and
  `youtube_id UDvavDi9gio`. On the channel it is private, `uploadStatus: processed`, in playlist
  `PLCJn7gAoYIJs`, with `contains_synthetic_media: true` and a custom 1080x1920 thumbnail. Pacing after
  the upload: `youtube.upload` 1/4 today, `youtube.update` used by the playlist and thumbnail calls.
- Decisions the team must respect:
  - `upload-intent` must be run before the upload and `upload-done` immediately after. This upload printed
    `go` on the first try, but skipping the door would have bypassed the stop switch and the pacing
    ledger, and `upload-done` is what makes a later `upload-intent` print `done` instead of uploading a
    second copy.
  - Do not re-run `teaser-clips.mjs efpc-411` for shots 1 or 6. Both are at the two-retake limit and both
    have a passing take on record; a third retake would need the owner, not another attempt.
  - The item's `gates.clips` note from the earlier job is `pass`, not `pass-with-notes`, so the must-watch
    sheet shows `total_ready` without listing this key. That is the ledger behaving as written, not a
    missing verdict.
  - Only `qa3-pass` items appear on the must-watch sheet. After the owner's publish, run
    `teaser-stats.mjs` and commit `specs/studio/teaser-stats.json` in the same PR as the publish.
- Pending / next owner: watch the private Short and decide publish or reject. The owner's spot-check is
  the gate; nothing about the Short's playback was verified by the crew beyond metadata, because
  `list_videos` carries no playback stats and the crew does not watch on the owner's account.
- Paperclip issues affected: none. No tracker row was appended, no evidence was signed and no gate was
  self-certified; the owner stop point held throughout.

## Evaluation notes (flywheel)

- Failure modes observed:
  - The first `update_video` reported `thumbnail_status: success` while the Data API still served only
    auto-generated landscape crops. Reading the API's `thumbnails` map, not the tool's return value, is
    what showed it. Cause is propagation: the custom art appeared together with a new
    `shortsAspectRatio` entry, several minutes after upload.
  - `curl` on a bare `i.ytimg.com/<id>/sardefault.jpg` returns a 120x90 placeholder. The full URL with
    its `sqp`/`rs` query parameters returns the real 1080x1920 file, so a thumbnail check must use the
    URL exactly as the API prints it.
  - The assembly and QA commands write their caption, end-card and cta PNGs next to the output file
    (`teaser.mp4.cap1.png` and friends). They are scratch, live under `~/studio-media`, and must not be
    committed.
  - `git log origin/main..HEAD` was empty on this worktree, so "continue, do not restart" had to be
    resolved from the ledger rather than from branch commits. The ledger was the more reliable signal.
- Graders run and results (PASS/FAIL): `free -m` before the heavy job PASS (6,049 MB available, no other
  heavy process); `assemble-teaser` under `scripts/heavy.sh` PASS; `media-qa --kind short --stage encoded`
  PASS; `upload-intent` PASS (`go`, exit 0); `upload_video` PASS (`UDvavDi9gio`); `upload-done` PASS;
  `update_video` playlist PASS and thumbnail PASS after the propagation delay; `list_videos` PASS (private,
  processed, title and description intact); Data API playlist read PASS (25 items, this key present);
  `thumbnail.mjs preview` PASS; ledger adjacency accepted all four transitions with 0 hand-edits to
  `media-teasers.json`; `npm run check:content` PASS with no finding that origin/main does not also
  report.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try):
  1. Have `update_video` (or the skill's checklist) verify the thumbnail by reading the Data API's
     `snippet.thumbnails` after the call and reporting `pending` when only auto crops are present. A
     `success` return plus a stale thumbnail is the exact confusion this job hit.
  2. Print the assembled segment list and duration from `assemble-teaser` before the QG1 run, so a Short
     near the 30 s floor can be caught before upload rather than after.
