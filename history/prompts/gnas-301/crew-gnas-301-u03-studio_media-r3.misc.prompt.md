---
id: crew-gnas-301-u03-studio_media-r3
title: crew studio_media GNAS-301 unit 3
stage: misc
date: 2026-12-08
surface: agent
model: claude_crew
feature: gnas-301
branch: crew/gnas-301-u03-studio_media-r3
user: crew
command: crew studio_media
labels: ["crew", "claude_crew", "studio_media"]
links:
  spec: specs/content/gnas-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/gnas-301/crew-gnas-301-u03-studio_media-r3.misc.prompt.md
 - specs/studio/gnas-301/media-unit-03.json
 - specs/studio/gnas-301/unit-03-topic-03-mindmap-labels.json
 - specs/studio/gnas-301/unit-03.json
 - static/studio/gnas-301/unit-03/topic-03/mindmap.en.json
 - static/studio/gnas-301/unit-03/topic-03/mindmap.ur.json
tests:
 - npm run check:content
---

## Prompt

# Crew job gnas-301-u03-studio_media-r3

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gnas-301-u03-studio_media-r3`.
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
- (gnas-301-u03-studio_media-r2, studio_media, claude_crew) Audio still at qa2-pass: t3-ur, t4-en, t4-ur; youtube.upload is 4/4 today, held until 2026-12-08T19:00:00Z (00:00 PKT).
- (gnas-301-u03-studio_media-r2, studio_media, claude_crew) Mind maps still planned: t3-en, t4-en; nlm.studio is 5/6 today with one slot left, next allowed 2026-12-08T10:26:52Z, so create t3-en first and leave t4-en for the next media day.
- (gnas-301-u03-studio_media-r2, studio_media, claude_crew) nlm's default profile was expired at the start; `node scripts/media/nlm-health.mjs` refreshed it, so run that before asking the owner to log in. t3-en-audio-p1 is private at qa3-pass (https://youtu.be/8MOTMtgWdbw).
- (gnas-301-u03-studio_media-r1, studio_media, qwen) Remaining audio uploads at qa2-pass: t3-en, t3-ur, t4-en, t4-ur (youtube.upload next slot 2026-11-30T01:23:59Z, 1/4 used today); remaining mind maps planned: t2-en, t3-en, t4-en (nlm.studio next slot 2026-11-30T00:35:57Z, 1/6 used today).
- (gnas-301-u03-studio_media-r1, studio_media, qwen) t1-en-mindmap is placed (EN+UR) and t2-ur-audio-p1 is private at qa3-pass (https://youtu.be/lcMoSPPj95E); once all audio/video reach qa3-pass and all mind maps/study guides are placed, run the sheet and ask the owner to reply `crew approve-studio GNAS-301 3`.

## Response snapshot

Created, content-checked and placed the topic-03 mind map (EN+UR) from NotebookLM, with its labels file and manifest rows; the three remaining audio uploads and the topic-04 mind map stop at the daily pacing holds.

## Outcome

- ✅ Impact: studio_media for GNAS-301 Unit 3 by claude_crew (attempt 3).
- 🧪 Tests: npm run check:content passed (14/14 content gates).
- 📁 Files: 6 file(s), listed above.
- 🔁 Next prompts: the crew planner derives the unit's next stage from main after merge.
- 🧠 Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Created the topic-03 mind map with NotebookLM (artifact 53d76d3e-ad92-4ad3-a7ee-98bcd227e4cb), checked every node against topic-03, corrected three labels in en_fix, wrote Urdu labels for all 46 nodes, placed mindmap.en.json and mindmap.ur.json under static/studio/gnas-301/unit-03/topic-03/, added the EN+UR manifest rows, and advanced the ledger t3-en-mindmap planned -> placed.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything. Every upload stays private; only the owner's crew publish may make a video public.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Audio still at qa2-pass: t3-ur, t4-en, t4-ur; youtube.upload is 4/4 today, held until 2026-12-08T19:00:00Z (00:00 PKT). Their encoded files and thumbnails are ready under ~/studio-media/gnas-301/unit-03/topic-03 and topic-04.
  - Mind map still planned: t4-en; nlm.studio is 6/6 today, held until 2026-12-08T19:00:00Z. Create it with `nlm mindmap create a32ca676-5cc0-4c60-a9b9-73410aa8ec0d --title "Risk assessment and management" --source-ids b6289b28-b256-416e-87d0-e1b3b6fa03af --confirm --json`, then download, QG2, labels, place.
  - The mind map prompt is source-scoped: pass `--source-ids <the topic's English source id>` (topic-03 used 1cfa6e43-8a63-414e-993c-5a648fb634c2; topic-04 is b6289b28-b256-416e-87d0-e1b3b6fa03af). The brief's `nlm mindmap create <notebook> --title ...` omits it, but without it NotebookLM maps the whole unit.
  - nlm cookies were healthy (`node scripts/media/nlm-health.mjs` refreshed both profiles); no owner login needed.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
