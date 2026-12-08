---
id: crew-gnas-301-u03-studio_media-r4
title: crew studio_media GNAS-301 unit 3
stage: misc
date: 2026-12-08
surface: agent
model: claude_crew
feature: gnas-301
branch: crew/gnas-301-u03-studio_media-r4
user: crew
command: crew studio_media
labels: ["crew", "claude_crew", "studio_media"]
links:
  spec: specs/content/gnas-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/gnas-301/crew-gnas-301-u03-studio_media-r4.misc.prompt.md
tests:
 - npm run check:content
 - node scripts/check-studio-manifest.mjs
 - node scripts/notebook-studio/media-ledger.mjs status GNAS-301 3
 - node scripts/media/pacing.mjs check youtube.upload
 - node scripts/media/pacing.mjs check nlm2.studio
 - node scripts/media/nlm-health.mjs --no-refresh --json
---

## Prompt

# Crew job gnas-301-u03-studio_media-r4

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gnas-301-u03-studio_media-r4`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Run the Study Studio of GNAS-301 Unit 3 (studio-media skill): audio, video, mind maps and study guides. This job holds the SECOND NotebookLM account (lane notebook2): pass `--profile second` to every `nlm` command, and if you use the NotebookLM MCP tools, first call `profile` with action `switch` and name `second` (never `make_default`). Create the notebook in that account; never use the default profile in this job. Read `node scripts/notebook-studio/media-ledger.mjs status GNAS-301 3` and carry every audio and video item that is not blocked from its current state up to `qa3-pass`: generate, download, QG1, encode, QG2 (your own transcript check against the topic text; get the transcript with `node scripts/media/transcribe.mjs <file> --lang ur|en --out <file>.txt`), upload PRIVATE, QG3. Mind maps and study guides take the short path `planned` -> `generated` -> `downloaded` -> `qa2-pass` -> `placed` and are never uploaded: create them with NotebookLM (`nlm mindmap create <notebook> --title "<topic title>"`; `nlm report create <notebook> --format 'Study Guide'` in English, `--format 'Create Your Own' --prompt "<study-guide prompt + Urdu register suffix>"` in Urdu), download them under ~/studio-media/gnas-301/unit-03/, and for QG2 check every node or section against the topic text. For a mind map write `specs/studio/gnas-301/unit-03-topic-NN-mindmap-labels.json` (`en_fix` for corrected labels, `ur` with an Urdu label for every node, `ur_title`). At `qa2-pass` run `node scripts/notebook-studio/place-media.mjs gnas-301 3`, which cleans each study guide of answer and rubric sections, writes the files under `static/studio/`, adds the manifest rows and advances them to `placed`; then run `node scripts/check-studio-manifest.mjs`. Never edit the ledger by hand; every change goes through `node scripts/notebook-studio/media-ledger.mjs advance`. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm2.studio`: on `hold`, create nothing more, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful creation run `node scripts/media/pacing.mjs record nlm2.studio`. Before every YouTube upload run `node scripts/media/pacing.mjs check youtube.upload`: if it prints `hold`, upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop. Right after each successful upload run `node scripts/media/pacing.mjs record youtube.upload`. A hold is normal: commit what you advanced and stop with the CREW-HANDOFF line; the crew resumes in the next media hours. When every audio and video item is at `qa3-pass` (and every mind map and study guide `placed`), run `node scripts/notebook-studio/media-ledger.mjs sheet GNAS-301 3` and print one CREW-HANDOFF line with the private links the owner should watch and "reply `crew approve-studio GNAS-301 3`". If `nlm` reports expired cookies, stop and print one CREW-HANDOFF line asking the owner to run `nlm login --profile second`; commit nothing else. Commit `specs/studio/gnas-301/media-unit-03.json`, any placed mind map and study guide files, their labels files and manifest rows, with your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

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
- (gnas-301-u03-studio_media-r3, studio_media, claude_crew) Audio `t3-ur`, `t4-en`, `t4-ur` stay at `qa2-pass`; `youtube.upload` is 4/4 today, held until 2026-12-08T19:00:00Z, encoded files and thumbnails ready under `~/studio-media/gnas-301/unit-03/topic-03` and `topic-04`.
- (gnas-301-u03-studio_media-r3, studio_media, claude_crew) `t4-en-mindmap` stays `planned`; `nlm.studio` is 6/6 today, held until 2026-12-08T19:00:00Z; create it with `nlm mindmap create a32ca676-5cc0-4c60-a9b9-73410aa8ec0d --title "Risk assessment and management" --source-ids b6289b28-b256-416e-87d0-e1b3b6fa03af --confirm --json`, then download, QG2, labels, place.
- (gnas-301-u03-studio_media-r3, studio_media, claude_crew) Mind maps are source-scoped: pass `--source-ids <the topic's English source id>`; without it NotebookLM maps the whole unit (the brief's command omits it).
- (gnas-301-u03-studio_media-r2, studio_media, claude_crew) Audio still at qa2-pass: t3-ur, t4-en, t4-ur; youtube.upload is 4/4 today, held until 2026-12-08T19:00:00Z (00:00 PKT).
- (gnas-301-u03-studio_media-r2, studio_media, claude_crew) Mind maps still planned: t3-en, t4-en; nlm.studio is 5/6 today with one slot left, next allowed 2026-12-08T10:26:52Z, so create t3-en first and leave t4-en for the next media day.

## Response snapshot

Verified the unit's Study Studio state and every remaining step's gate, then stopped at the pacing holds and recorded the handoff; the only commit is this PHR.

## Outcome

- Impact: studio_media for GNAS-301 Unit 3 by claude_crew (attempt 4). No media artifact was advanced this run.
- Tests: `npm run check:content` PASS (14/14 gates, same as origin/main); `node scripts/check-studio-manifest.mjs` PASS (3 manifests); `media-ledger status` shows 10 audio/video items, 7 at `qa3-pass`; `pacing check youtube.upload` returns `hold` (4/4, next 2026-12-08T19:00:00.000Z); `pacing check nlm2.studio` returns `go` (0/6 today); `nlm-health --no-refresh` reports both profiles `ok`.
- Files: 1 file, this PHR. The ledger, the manifest and the placed studio assets are unchanged from origin/main.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: nothing but this PHR. All 14 content gates pass; the Study Studio ledger, manifest and placed files are untouched from `origin/main`.
- Decisions the team must respect: this PR certifies nothing and uploads nothing. G3/G5 stay advisory until a qualified sign-off (ADR-0019). Every YouTube item stays private until the owner replies `crew approve-studio GNAS-301 3`.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path). No owner action is required for this PHR itself.
- Notes for the next job on this unit:
  - The three remaining audio uploads (`t3-ur-audio-p1`, `t4-en-audio-p1`, `t4-ur-audio-p1`) are all at `qa2-pass` with encoded mp4 and thumbnail ready under `~/studio-media/gnas-301/unit-03/topic-03` and `topic-04`. The only blocker is `youtube.upload`, 4/4 today, next allowed 2026-12-08T19:00:00.000Z. Upload private, then QG3, then `advance … uploaded-private` and `… qa3-pass`.
  - `t4-en-mindmap` is `planned` and `nlm2.studio` is free (0/6 today), but the brief's instruction to "create the notebook in that account" cannot be followed as written: the item's `notebook_id` is `a32ca676-5cc0-4c60-a9b9-73410aa8ec0d`, which belongs to the `default` (first) Google account (`a2ahs.alpha@gmail.com`), and the `second` account (`annayousif208@gmail.com`) gets `PERMISSION_DENIED` on it. The GNAS-301 notebook also has no second-account collaborator, and `t4-en-mindmap` already exists in the ledger so `plan` would refuse a duplicate. The next job must either create the notebook in the second account and `advance … generated` with a new `notebook_id` (the ledger's `advance` does not carry `notebook_id`, so it needs a direct fix or an owner ruling), or run this item on the first account with `nlm.studio` (held until 2026-12-08T19:00:00Z, 6/6 today). Ask the owner before inventing a route.
  - `nlm` cookies were live for both profiles at 2026-12-08T17:57Z, so no `nlm login` is needed.
  - `place-media.mjs` places mind maps/study guides only at `qa2-pass`; the three placed mind maps and two placed study guides are already in the manifest, so only `t4-en-mindmap` remains.
  - The `t3-ur` and `t4-ur` audio items carry `urdu_flag` notes from their QG2 (transliteration slips). They stay in the owner's spot-check sheet once uploaded.

## Evaluation notes (flywheel)

- Failure modes observed: a pacing hold on `youtube.upload` (expected, normal) and an impossible brief instruction for `t4-en-mindmap` (the ledger's notebook belongs to the first account, so the second account cannot reach it; the brief says to create the notebook in the second account and never use the default profile, which would orphan the existing item). Also: running `node scripts/build-studio-index.mjs` regenerates `static/studio/flashcards/*.json` with a different glossary term ranking and dirties 30 unrelated files; restore them with `git checkout -- static/studio/flashcards/` before committing.
- Graders run and results (PASS/FAIL): check:content PASS; check-studio-manifest PASS; pacing checks as recorded above.
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): give the crew `studio_media` brief an explicit `notebook_id` for the lane's account (or a `--notebook` flag) so a lane-2 job never has to reuse a lane-1 notebook id.
