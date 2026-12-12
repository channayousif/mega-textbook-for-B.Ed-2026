---
id: crew-geng-300-u01-pack_make-t01-r3
title: GENG-300 U1 T1 pack_make r3: owner Shorts approval recorded, 5 Shorts rendered
stage: misc
date: 2026-12-12
surface: agent
model: claude-opus-5
feature: 038-content-pack-v2
branch: crew/geng-300-u01-pack_make-t01-r3
user: crew
command: crew job geng-300-u01-pack_make-t01-r3
labels: [claude_crew, studio-pack, pack_make]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/ADR-0040
  pr: null
files:
  - history/prompts/general/crew-geng-300-u01-pack_make-t01-r3.misc.prompt.md
  - specs/studio/packs/geng-300/unit-01/topic-01/highlights.json
tests:
  - npm run check:content (14/14 pass)
  - node scripts/media/pack/pack.mjs sync geng-300 1 1 (34 review files)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

# Crew job geng-300-u01-pack_make-t01-r3

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u01-pack_make-t01-r3`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner APPROVED the Shorts short-01, short-02, short-03, short-04, short-05, short-06, short-07, short-08 of this pack (web, 2026-12-12T14:21:11.909Z). First check that the sha256 of `specs/studio/packs/geng-300/unit-01/topic-01/highlights.json` is 505d4878ac8ac1f3cac2d05ebb3f39fbb14a10f503e986ccb452eb8499c1135b; if it is not, the file changed after the owner decided: change nothing for this gate, stop and print one CREW-HANDOFF line saying so. Then record that approval, which is the owner's and not yours: set `"approved": true` on exactly short-01, short-02, short-03, short-04, short-05, short-06, short-07, short-08 in `specs/studio/packs/geng-300/unit-01/topic-01/highlights.json` and nothing else. Then continue as below. Work the content pack for GENG-300 Unit 1 Topic 1 (studio-pack skill), phase pack_make: the NotebookLM pack, the long-form lesson and the Shorts. Start with `node scripts/media/pack/pack.mjs status geng-300 1 1` and do each next step it names, in order, until a stage waits for the owner, the phase ends, or a producer holds. Follow the skill for each step: prompts in `specs/studio/prompts/pack/`, the Gemini skills in `specs/studio/gemini/skills/` through `scripts/media/pack/gemini-task.mjs` (always Neon), images through `scripts/generate-illustration.mjs`, voices and sound effects through `scripts/media/pack/elevenlabs.mjs` (free plan: short lines only, credit line in descriptions). Never approve the script, cut points, Shorts or publication on your own judgement: those are the owner's, and you only record a decision this brief names as the owner's (`pack.mjs approve-script`, `debrand.mjs confirm`, highlights approval, the private spot-check). Every claim must trace to the topic page. Upload only PRIVATE. Before every YouTube upload run `node scripts/media/youtube.mjs upload-intent <item key> --title "<exact upload title>"` (item key: `<course>-<unit>:<item key>` for Study Studio, e.g. `efmp-301-4:t3-en-video`, or the teaser key). It prints `go ...` (upload now), `done <youtube_id>` (this item is already on YouTube: never upload it again, use that ID) or `hold: ...` (exit 4: upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop). Right after a successful upload run `node scripts/media/youtube.mjs upload-done <item key> <youtube_id>`; if `upload_video` failed before anything was uploaded, run `node scripts/media/youtube.mjs upload-failed <item key> "<error>"`. Never wait out a hold or a cap: no sleep, no polling loop, no scheduled wakeups or background timers. Commit what you advanced, print the CREW-HANDOFF line and end your turn at once; the crew relaunches this job after the reset. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm.studio`: on `hold`, create nothing more, print `MEDIA-HOLD: quota until <the next allowed time it printed, ISO> - nlm.studio <its reason>` on a line of its own and one CREW-HANDOFF line with the next allowed time, commit nothing, and stop: the crew requeues the job without using an attempt. Right after each successful creation run `node scripts/media/pacing.mjs record nlm.studio`. A hold is normal: stop with one CREW-HANDOFF line naming the next allowed time. Run every long step (Gemini task, render, `scripts/heavy.sh` jobs) in the foreground and wait for it in this turn: you cannot receive background notifications, and ending your turn while a step runs kills the job (EFMP-301 4.1, 2026-12-09). If a step outlasts one command timeout, rerun its status check until it ends. Reuse renders an earlier attempt left in ~/studio-media/packs/ for this topic instead of making them again. Finish with `node scripts/media/pack/pack.mjs sync geng-300 1 1` and print one CREW-HANDOFF line with what now waits for the owner. Commit the pack's text files and your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-pack/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GENG-300 Unit 1 Topic 1 content pack only: `specs/studio/packs/geng-300/unit-01/topic-01/`, its static assets under `static/studio/geng-300/unit-01/topic-01/`, its rows in `specs/studio/geng-300/unit-01.json`, plus your PHR. Video, audio and images in progress live under ~/studio-media/packs and never enter git.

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
- (geng-300-u01-pack_make-t01-r2) owner gate next: approve the 8 Short candidates, then cut/render the approved Shorts; static assets and metadata are pack_finish.
- (geng-300-u01-pack_make-t01-r2) the Gemini Task chat is https://gemini.google.com/app/7e16be1c37a9c21c (answered the two Task questions there; a future job should pre-answer them in the prompt so the run never stalls).
- (geng-300-u01-pack_make-t01-r2) the NotebookLM transcript inverts the collocation pair ("commit a mistake" is the error, "make a mistake" is the correction). The committed `highlights.json` and the assembled lesson use the corrected text; do not rebuild the lesson from the raw transcript.
- (geng-300-u01-pack_make-t03-r1) the Gemini task chat is https://gemini.google.com/app/2b358793c06c92e0 (the runner was killed at the 10-minute background limit, so the finished video was recovered from that chat; run future tasks with a long background timeout).

## Response snapshot

The highlights.json sha256 matched `505d4878ac8ac1f3cac2d05ebb3f39fbb14a10f503e986ccb452eb8499c1135b`, so the owner's approval was recorded: `"approved": true` on exactly short-01..short-08, nothing else (committed as `50da965e2`).

Cut all 8 narration slices from `longform.gemini.mp4`. The four hand-placed candidate windows in highlights.json start 2-4 s before their spoken text, so each cut was aligned to the first and last spoken word of the candidate text (e.g. short-01 58.22-98.88, short-02 158.684-181.664). Obvious whisper artifacts were corrected against the topic page ("The first pupil writes", "not natural", "a Class 9 pupil", "direct translations", "Copying", "The pupils reads", "context-aware", "real-world").

Rendered short-01..short-05 with Gemini Task (Neon, `pack-short` skill, the four cast reference PNGs, the cast questions pre-answered: Noor explains, Sami makes the mistake, Lena does myth/fact, Zara is the pupil). short-03's task ended before it attached the file ("no video returned"); the finished MP4 was recovered by sending "retry" in the chat and harvesting the video element. Each render was framed with `frame.mjs` (logo bug, -14 LUFS). `frame.mjs`'s default closer line overflows a 1080 px 9:16 frame, so the shorts use `--closer "Free notes and slides: textbook.com.pk"` (957 px, fits).

5/8 Shorts are made. The `gemini.task` hourly cap (3/hour) stopped the run; next allowed 2026-12-12T17:36:56Z. `gemini2` cannot run Tasks: profile 2's Gemini page has no Chat/Task switch.

## Outcome

- ✅ Impact: owner Shorts approval recorded; 5 of 8 approved Shorts rendered and framed.
- 🧪 Tests: `npm run check:content` 14/14 pass; `pack.mjs sync` uploaded 34 review files (shorts in-progress 5/8).
- 📁 Files: `highlights.json` (approved flags), this PHR. Media under `~/studio-media/packs/geng-300/unit-01/topic-01/shorts/`.
- 🔁 Next prompts: render short-06, short-07, short-08 after 2026-12-12T17:36:56Z, then static and metadata (pack_finish).
- 🧠 Reflection: a Task that ends "Complete" with no video element still holds the file; a "retry" reply makes Gemini re-deliver it.

## Handoff (for CEO and agents)

- Shipped / changed: owner approval recorded on short-01..08; short-01..short-05 rendered, framed and playable at `~/studio-media/packs/geng-300/unit-01/topic-01/shorts/short-NN.mp4`.
- Decisions the team must respect: the collocation teaching point is "make a mistake" (correct) against "commit a mistake" (the Urdu transfer error). Do not flip it. Shorts cut from `longform.gemini.mp4` (no logo bug), not `longform.mp4`.
- Pending / next owner: render short-06, short-07, short-08. Next allowed Gemini task 2026-12-12T17:36:56Z (22:36:56 PKT). Use `--account gemini` (profile 1); gemini2 has no Task mode. Then static assets and metadata (pack_finish), then the owner's private spot-check before publication.
- Notes for the next job on this unit:
  - The cut plan and prompts are in `.crew/` (`make-shorts.mjs`, `make-prompts.mjs`, `shorts-plan.json`, `prompts/short-NN.prompt.txt`); the narration slices are `shorts/work/short-NN.narration.mp4`. Reuse them; do not re-cut.
  - `frame.mjs`'s default closer overflows 9:16; pass `--closer "Free notes and slides: textbook.com.pk"`.
  - Gemini chats: short-01 `4510783eee83b503`, short-02 `b9e2af2ef6f5b200`, short-03 `2eb5afd8d343f672`, short-04 `1158e55aefaad1b7`, short-05 `7deece49060e1e92`.
  - Gemini ASR hears "not super natural" where the topic page says "not natural"; the captions may carry that. Spot-check.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: `gemini2` Task mode never switches on (profile 2 has no Chat/Task switch); a Task can end "Complete" with no video element (recover with a "retry" reply and a DOM harvest); `frame.mjs`'s default closer text overflows a 9:16 frame; the `gemini.task` hourly cap of 3 throttles a multi-Small batch.
- Graders run and results (PASS/FAIL): check:content PASS (14/14); pack.mjs sync ok.
- Prompt variant (if applicable): crew brief v1, pack-short with pre-answered cast questions.
- Next experiment (smallest change to try): fix `frame.mjs` `closerSvg` to fit the text width (for example `textLength`) so the default closer works on 9:16.
