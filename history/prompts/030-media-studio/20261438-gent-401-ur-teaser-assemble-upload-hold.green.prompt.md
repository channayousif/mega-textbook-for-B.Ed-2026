---
id: 20261438
title: GENT-401 Urdu teaser assembled, upload held by the upload pacing cap
stage: green
date: 2026-12-13
surface: agent
model: claude-opus-5-5
feature: 030-media-studio
branch: crew/gent-401-u00-media_assemble
user: crew
command: crew media_assemble
labels: ["crew", "claude_crew", "media_assemble"]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/teasers/media-teasers.json
 - history/prompts/030-media-studio/20261438-gent-401-ur-teaser-assemble-upload-hold.green.prompt.md
tests:
 - media-qa.mjs --kind short --stage encoded
 - npm run check:content
---

## Prompt

# Crew job gent-401-u00-media_assemble

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gent-401-u00-media_assemble`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Assemble and upload the gent-401-ur Short PRIVATE (studio-teaser skill, steps 8-10). From the ledger's chosen takes, run `scripts/heavy.sh node scripts/notebook-studio/assemble-teaser.mjs gent-401 ur ~/studio-media/teasers/gent-401/ur/teaser.mp4 <shot1> ... <shotN>` (one path per shot of the script, so 5 to 7 for teaser@4; its speed and length band come from the script's recipe: teaser@2 and teaser@3 fail over 30 s, teaser@4 runs 30 to 60 s), then `scripts/heavy.sh node scripts/notebook-studio/media-qa.mjs <out> --kind short --stage encoded`, look at the end card and thumbnail, and advance to `assembled` and `qa-pass`. Upload with youtube-uploader `upload_video` using `node scripts/notebook-studio/teaser.mjs meta gent-401-ur` (privacy_status private, the AI-content disclosure on), then `update_video` with the playlist and thumbnail, and advance to `uploaded-private`. Before every YouTube upload run `node scripts/media/youtube.mjs upload-intent <item key> --title "<exact upload title>"` (item key: `<course>-<unit>:<item key>` for Study Studio, e.g. `efmp-301-4:t3-en-video`, or the teaser key). It prints `go ...` (upload now), `done <youtube_id>` (this item is already on YouTube: never upload it again, use that ID) or `hold: ...` (exit 4: upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop). Right after a successful upload run `node scripts/media/youtube.mjs upload-done <item key> <youtube_id>`; if `upload_video` failed before anything was uploaded, run `node scripts/media/youtube.mjs upload-failed <item key> "<error>"`. Never wait out a hold or a cap: no sleep, no polling loop, no scheduled wakeups or background timers. Commit what you advanced, print the CREW-HANDOFF line and end your turn at once; the crew relaunches this job after the reset. QG3: `list_videos` shows it private and processed, title and description intact; advance to `qa3-pass`. Continue from whatever state the item is in. The owner watches it and replies `crew publish gent-401-ur` or `crew reject gent-401-ur <note>`. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The GENT-401 teaser only: `specs/studio/teasers/gent-401.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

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
- (gent-401-u00-teaser_clips-r1, teaser_clips, claude_crew) shot 7 is a 55% crop of take 1 (ledger take 2, zero credits); at the owner spot-check look at its tighter framing and the pseudo-text wall charts in shots 2-6.
- (gent-401-u00-teaser_clips-r1, teaser_clips, claude_crew) gent-401-ur still has no `objectives` (overview heading is "## Course outcomes"), so the YouTube description will carry none until reconciled.
- (gent-401-u00-teaser_clips-r1, teaser_clips, claude_crew) the man teacher reads as one person across shots 2-6 (shot 2 has a grey waistcoat, shots 3-6 plain white shalwar kameez).
- (gent-401-u00-teaser_clips, teaser_clips, claude_crew) MEDIA-HOLD: quota until 2026-12-12T02:47:08.128Z - paced: gflow.video: hourly cap of 5 reached; next at 2026-12-12T02:47:08.128Z. Rerun `node scripts/media/teaser-clips.mjs gent-401` after that time for shots 6-7, then `clipqa` them and advance `clips-generated` and `clips-qa`.
- (gent-401-u00-teaser_clips, teaser_clips, claude_crew) Shots 1-5 pass; the shared man teacher reads as the same person across strips (shot 2 adds a grey waistcoat, shots 3-5 plain white shalwar kameez).

## Response snapshot

The ledger was at `clips-qa` with chosen takes 1t1, 2t1, 3t1, 4t1, 5t1, 6t1, 7t2. Assembled the Short from those seven shots (40.5 s, inside the teaser@4 30 to 60 s band), ran encoded QG1 (pass: 1080x1920, -15.9 LUFS, -3 dBTP), checked the end card, the thumbnail at phone size and all seven caption frames, and advanced the item to `assembled` then `qa-pass`. The upload door `youtube.mjs upload-intent gent-401-ur` returned `hold: paced: youtube.upload: hourly cap of 1 reached; next at 2026-12-12T20:22:26.943Z`, so nothing was uploaded and the ledger stays at `qa-pass`.

## Outcome

- ✅ Impact: gent-401-ur is assembled, QA-passed and ready to upload; the upload waits for the pacing reset.
- 🧪 Tests: encoded QG1 pass (40.5 s, 1080x1920, -15.9 LUFS, -3 dBTP); check:content all 14 gates passed.
- 📁 Files: the teaser ledger and this PHR; media stays in ~/studio-media.
- 🔁 Next prompts: rerun `crew media_assemble` for gent-401-ur after 2026-12-12T20:22:26.943Z, then the owner replies `crew publish gent-401-ur` or `crew reject gent-401-ur <note>`.
- 🧠 Reflection: the upload pacing channel is shared and one upload earlier in the day spent the hourly slot; `pacing.mjs status` and `upload-intent` disagreed by 14 minutes (20:08 vs 20:22), so treat the `upload-intent` hold time as the binding one.

## Handoff (for CEO and agents)

- Shipped / changed: gent-401-ur assembled at `~/studio-media/teasers/gent-401/ur/teaser.mp4` (40.5 s) with `teaser.thumb.jpg`; ledger at `qa-pass`.
- Decisions the team must respect: nothing is uploaded yet, so nothing is public, unlisted or scheduled; only the owner's `crew publish` may publish.
- Pending / next owner: rerun the assemble job after 2026-12-12T20:22:26.943Z to upload private, add playlist `PLCJn7gAoYIJs` and thumbnail, then QG3 and the owner spot-check. At the spot-check look at shot 7 take 2's tighter 55% crop framing and the pseudo-text wall charts in shots 2-6, and note the description carries no objectives because the overview heading is "Course outcomes".
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the youtube.upload hourly cap is reached by an earlier upload in the same day, so an assemble job can finish media work and still stop at the door.
- Graders run and results (PASS/FAIL): QG1 PASS, check:content PASS (14/14), upload-intent HOLD.
- Prompt variant (if applicable): crew brief v2 (governed door replaces the pacing check)
- Next experiment (smallest change to try): have `pacing.mjs status` print the same next-allowed instant the governed door computes, so the two never disagree.
