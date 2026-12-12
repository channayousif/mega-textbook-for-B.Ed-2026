---
id: crew-geng-300-u01-pack_make-t02-r2b
title: GENG-300 U1 T2 pack_make r2b - owner cut approval, Gemini long-form, Shorts for approval
stage: misc
date: 2026-12-13
surface: agent
model: LongCat-2.5
feature: 038-content-pack-v2
branch: crew/geng-300-u01-pack_make-t02-r2
user: crew
command: crew job geng-300-u01-pack_make-t02-r2
labels: [claude_crew, studio-pack, pack_make]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: null
files:
  - specs/studio/packs/geng-300/unit-01/topic-02/cuts.json
  - specs/studio/packs/geng-300/unit-01/topic-02/highlights.json
  - history/prompts/geng-300/crew-geng-300-u01-pack_make-t02-r2b.misc.prompt.md
tests:
  - npm run check:content (14/14 PASS)
  - node scripts/media/pack/pack.mjs status geng-300 1 2 (longform done, shorts waiting-owner, 4 candidates)
  - node scripts/media/pack/pack.mjs sync geng-300 1 2 (27 review files)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

# Crew job geng-300-u01-pack_make-t02-r2

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u01-pack_make-t02-r2`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner APPROVED the cut points of this pack (web, 2026-12-11T23:22:02.019Z). First check that the sha256 of `specs/studio/packs/geng-300/unit-01/topic-02/cuts.json` is 93d4717b2f8eb78a76099037e7eabf88c6b7664944660456bcd99ddb24e4dc41; if it is not, the file changed after the owner decided: change nothing for this gate, stop and print one CREW-HANDOFF line saying so. Then record that approval, which is the owner's and not yours: `node scripts/media/pack/debrand.mjs confirm specs/studio/packs/geng-300/unit-01/topic-02/cuts.json --by "curriculum owner (web 2026-12-11)"`. Then continue as below. Work the content pack for GENG-300 Unit 1 Topic 2 (studio-pack skill), phase pack_make: the NotebookLM pack, the long-form lesson and the Shorts. Start with `node scripts/media/pack/pack.mjs status geng-300 1 2` and do each next step it names, in order, until a stage waits for the owner, the phase ends, or a producer holds. Follow the skill for each step: prompts in `specs/studio/prompts/pack/`, the Gemini skills in `specs/studio/gemini/skills/` through `scripts/media/pack/gemini-task.mjs` (always Neon), images through `scripts/generate-illustration.mjs`, voices and sound effects through `scripts/media/pack/elevenlabs.mjs` (free plan: short lines only, credit line in descriptions). Never approve the script, cut points, Shorts or publication on your own judgement: those are the owner's, and you only record a decision this brief names as the owner's (`pack.mjs approve-script`, `debrand.mjs confirm`, highlights approval, the private spot-check). Every claim must trace to the topic page. Upload only PRIVATE. Before every YouTube upload run `node scripts/media/youtube.mjs upload-intent <item key> --title "<exact upload title>"` (item key: `<course>-<unit>:<item key>` for Study Studio, e.g. `efmp-301-4:t3-en-video`, or the teaser key). It prints `go ...` (upload now), `done <youtube_id>` (this item is already on YouTube: never upload it again, use that ID) or `hold: ...` (exit 4: upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop). Right after a successful upload run `node scripts/media/youtube.mjs upload-done <item key> <youtube_id>`; if `upload_video` failed before anything was uploaded, run `node scripts/media/youtube.mjs upload-failed <item key> "<error>"`. Never wait out a hold or a cap: no sleep, no polling loop, no scheduled wakeups or background timers. Commit what you advanced, print the CREW-HANDOFF line and end your turn at once; the crew relaunches this job after the reset. Before every NotebookLM `studio_create` run `node scripts/media/pacing.mjs check nlm.studio`: on `hold`, create nothing more, print `MEDIA-HOLD: quota until <the next allowed time it printed, ISO> - nlm.studio <its reason>` on a line of its own and one CREW-HANDOFF line with the next allowed time, commit nothing, and stop: the crew requeues the job without using an attempt. Right after each successful creation run `node scripts/media/pacing.mjs record nlm.studio`. A hold is normal: stop with one CREW-HANDOFF line naming the next allowed time. Run every long step (Gemini task, render, `scripts/heavy.sh` jobs) in the foreground and wait for it in this turn: you cannot receive background notifications, and ending your turn while a step runs kills the job (EFMP-301 4.1, 2026-12-09). If a step outlasts one command timeout, rerun its status check until it ends. Reuse renders an earlier attempt left in ~/studio-media/packs/ for this topic instead of making them again. Finish with `node scripts/media/pack/pack.mjs sync geng-300 1 2` and print one CREW-HANDOFF line with what now waits for the owner. Commit the pack's text files and your PHR. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-pack/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GENG-300 Unit 1 Topic 2 content pack only: `specs/studio/packs/geng-300/unit-01/topic-02/`, its static assets under `static/studio/geng-300/unit-01/topic-02/`, its rows in `specs/studio/geng-300/unit-01.json`, plus your PHR. Video, audio and images in progress live under ~/studio-media/packs and never enter git.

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
- (geng-300-u01-pack_make-t01-r4, pack_make, claude_crew) Collocation discrepancy to settle before publication: `docs/semester-1/geng-300/unit-01/topic-01.mdx:52` says "we commit a mistake (not make a mistake)", and the placed `deck.en.pdf` (page 4) and `infographic.en.webp` (panel 2) inherit it, while the long-form video and `highlights.json` teach the corrected "make a mistake". I placed the assets as they trace to the topic page; the owner should decide whether to regenerate them.
- (geng-300-u01-pack_make-t01-r4, pack_make, claude_crew) Static files are placed but not yet in `specs/studio/geng-300/unit-01.json`; the site embed (`embed.mjs --links links.json --place`) is the pack_finish step after the owner's QA and private spot-check. Subtitle drafts (ur/hi/es) live in `~/studio-media/packs/geng-300/unit-01/topic-01/` and are marked draft; the owner has not picked the languages.
- (geng-300-u01-pack_make-t01-r4, pack_make, claude_crew) The English SRT carries ASR errors ("The first people writes" for pupil, "Not supernatural" for natural, "The pupil's reads", spaced hyphens); the translations render the intended meaning. `metadata.mjs draft` leaves a chapter untimed when the script block opens with a `[SHORT-CANDIDATE]` or `[ON-SCREEN]` tag, so I timed those seven by hand from `longform.en.words.json`.

## Response snapshot

Checked the owner-approved `cuts.json` sha256 first: `93d4717b2f8eb78a76099037e7eabf88c6b7664944660456bcd99ddb24e4dc41` matched, so I recorded the
owner's decision with `debrand.mjs confirm ... --by "curriculum owner (web 2026-12-11)"`. Rendered the
trimmed narration from the confirmed cuts (`narration.mp4`, 464.371 s) and transcribed it with
`captions.mjs` (Workers AI). Fixed the ASR errors against the approved script (the garbled
back-formation and complex-sentence spans, "core ilea", "shun/li/full", "televised", "peoples",
"left the rim", "mr treek") and wrote the exact narration text into the `pack-lesson` prompt.

Ran the Gemini Task (Neon) with the narration and the Noor and Sami front-view references. The first
run generated 16 scenes and a 73-beat storyboard, then stopped at a confirmation prompt ("Reply
'continue render'") and returned no video. I sent the follow-up in the same task chat and downloaded
the final 1920x1080 30 fps MP4 (`longform.gemini.mp4`, 464.376 s, 60 MB). Framed it with `frame.mjs`
(logo bug and closer, -14 LUFS, encoded on Kaggle) into `longform.mp4` (467.4 s). Captioned the long
form (126 cues) and wrote `highlights.json` with the four script Short hooks placed by hand at 45.5,
134.7, 269.0 and 388.2 s. Ran `npm run check:content` (14/14) and `pack.mjs sync` (27 review files).
Stopped at the owner's Shorts approval gate.

## Outcome

- ✅ Impact: GENG-300 U1 T2 reaches a framed long-form lesson and four owner-ready Short candidates; the pack waits only on the owner's Shorts approval.
- 🧪 Tests: `npm run check:content` 14/14 PASS (no new finding against origin/main); `pack.mjs status` longform done, shorts waiting-owner (4 candidates, none approved); `pack.mjs sync` uploaded 27 review files to the console.
- 📁 Files: `specs/studio/packs/geng-300/unit-01/topic-02/cuts.json` (owner confirmation recorded), `specs/studio/packs/geng-300/unit-01/topic-02/highlights.json` (new, 4 unapproved candidates), this PHR. Media stays under `~/studio-media/packs/geng-300/unit-01/topic-02/`.
- 🔁 Next prompts: the owner approves Shorts on `/app/admin/content-packs` (or sets `"approved": true`), then a pack_make job cuts and renders the approved Shorts; static assets and metadata are pack_finish.
- 🧠 Reflection: the Gemini Task stops at a confirmation prompt after the contact sheet and `gemini-task.mjs` has no follow-up path, so the job sent "continue render" in the same chat with a scratch script and downloaded the MP4. The long-form transcript from 360 s to 467 s has no sentence punctuation, so `highlights.mjs` could not place the hooks and the four candidates were placed by hand.

## Handoff (for CEO and agents)

- Shipped / changed: recorded the owner's cut-point approval on `cuts.json`; rendered and framed the long-form lesson (`longform.mp4`, 1920x1080, 30 fps, 467.4 s, -14 LUFS, logo bug and closer, encoded on Kaggle); wrote `highlights.json` with four unapproved Short candidates at 45.5, 134.7, 269.0 and 388.2 s; synced 27 review files to the console.
- Decisions the team must respect: the lesson uses Noor and Sami only (the `pack-lesson` skill's cast); the Gemini task chat is `https://gemini.google.com/app/082185b6195ec207`. The long-form narration is the NotebookLM explainer, not the script's skits. The deck, mind map and infographic keep the NotebookLM corner mark (owner ruling 2026-11-28). Every upload stays private until the owner publishes.
- Pending / next owner: approve the four Short candidates on `/app/admin/content-packs` (or set `"approved": true` in `highlights.json`). Then cut and render the approved Shorts (pack-short skill or `reframe.mjs`), then pack_finish places the static assets and metadata.
- Notes for the next job on this unit:
  - The Gemini Task's first run stops at "Reply 'continue render'" and returns no video. A scratch script (`.crew/continue-render.mjs`, git-ignored) sent the follow-up and downloaded the MP4. Consider adding a resume/follow-up path to `gemini-task.mjs`.
  - The long-form transcript from 360 s to 467 s has no sentence punctuation (Whisper merged the complex-sentence and misconception spans), so `highlights.mjs` placed nothing; the four candidates were placed by hand from the section timings.
  - The English transcript carries ASR errors ("core ilea", "shun", "televised", "peoples", "left the rim", "mr treek"); the video's on-screen text uses the corrected narration text, and the owner may want to check the spoken wording.
  - Static assets and metadata are pack_finish, not this phase.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the Gemini Task stopped at a confirmation prompt and returned no video, so the final MP4 had to be recovered from the task chat; the follow-up render took about 18 min; the transcript's last 107 s is unpunctuated, so the Short hooks needed a hand pass.
- Graders run and results (PASS/FAIL): `npm run check:content` PASS 14/14; `pack.mjs status` longform done, shorts waiting-owner; `pack.mjs sync` 27 files uploaded.
- Prompt variant (if applicable): crew brief v1, pack_make.
- Next experiment (smallest change to try): give `gemini-task.mjs` a follow-up/resume path (send a short text in the same task chat and keep polling) so a task that stops at a confirmation can be continued without a scratch script.
