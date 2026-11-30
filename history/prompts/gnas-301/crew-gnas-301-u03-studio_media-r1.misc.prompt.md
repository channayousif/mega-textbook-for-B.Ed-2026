---
id: crew-gnas-301-u03-studio_media-r1
title: crew studio_media GNAS-301 unit 3 (retry r1)
stage: misc
date: 2026-11-30
surface: agent
model: qwen_crew
feature: gnas-301
branch: crew/gnas-301-u03-studio_media-r1
user: crew
command: crew studio_media
labels: ["crew", "qwen_crew", "studio_media"]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/gnas-301/media-unit-03.json
 - specs/studio/gnas-301/unit-03.json
 - specs/studio/gnas-301/unit-03-topic-01-mindmap-labels.json
 - static/studio/gnas-301/unit-03/topic-01/mindmap.en.json
 - static/studio/gnas-301/unit-03/topic-01/mindmap.ur.json
 - history/prompts/gnas-301/crew-gnas-301-u03-studio_media-r1.misc.prompt.md
tests:
 - npm run check:content
 - node scripts/check-studio-manifest.mjs
---

## Prompt

# Crew job gnas-301-u03-studio_media-r1

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gnas-301-u03-studio_media-r1`.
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
- (gnas-301-u03-studio_media, studio_media, claude_crew) Owner should watch the three private links (https://youtu.be/9nkUjk1sPYQ, https://youtu.be/O3gwH8nqS5w, https://youtu.be/l3sREFNZwKA) and reply `crew approve-studio GNAS-301 3`.
- (gnas-301-u03-studio_media, studio_media, claude_crew) Both media lanes hit their daily caps (NotebookLM 6/6, YouTube 4/4), held until 2026-11-28T19:00:00Z; the next run uploads `t1-ur-video` private, then generates the four mind maps and the six topics 2-4 audio briefs.
- (gnas-301-u03-studio_media, studio_media, claude_crew) The Urdu audio and video came back in Devanagari-script Hindi-style speech (Urdu-reader check recommended), the English study guide carries raw LaTeX the Studio renderer will show as text, and the YouTube pacing ledger logged an extra `youtube.upload` event at the upload instant (check for the same double count).
- (gnas-301-u03-review_en, review_en, agy) G3 cycle 2 review passed with all 10 previous findings verified resolved; report is advisory pending qualification and detached signing (ADR-0019).
- (gnas-301-u03-review_en, review_en, agy) Unit 3 has completed Urdu translation at i18n/ur/.../gnas-301/unit-03/ and is ready for independent G5 review once G3 is certified.

## Feedback from the previous attempt
worker exited 124 (timeout):
Permission deny rule (.claude/settings.json): Write(video-studio/episodes/**/approvals.jsonl) is not matched by file permission checks — only Edit(path) rules are. Use Edit(video-studio/episodes/**/approvals.jsonl) instead (Edit rules cover all file-editing tools).
I'll resume automatically when the background pace timer completes.

Standing by for the 20:07:36Z upload window.

The next action is time-gated (YouTube slot opens 20:07:36Z, NotebookLM slot 20:10:12Z). I'll continue when the background timer fires.

Standing by: t3-en audio is generating, the next NotebookLM slot opens 20:27:21Z, and the next YouTube upload window about 21:09Z. I'll pick up automatically when those fire.

Waiting on the local whisper cross-check and the 20:27:21Z NotebookLM slot.

Waiting on the local whisper cross-check for t3-en and the t3-ur download; the YouTube waiter fires about 21:09Z.

Waiting for the 21:09:39Z YouTube window and the 21:10:56Z NotebookLM slot; both are background-timed and will wake me.

Standing by for the 21:09:39Z upload window and the 21:10:56Z NotebookLM slot.

Standing by for the t4-en download, then the 21:27:51Z NotebookLM slot and the 22:10:09Z upload window.

Standing by for the t4-ur download, then the 22:10:09Z upload window.

Standing by for the t4-ur encode, then the 22:10:09Z upload window.

Standing by for the 22:10:09Z upload window; after that the NotebookLM daily cap stops further creation, so I will commit and hand off.

## Response snapshot

Resumed the timed-out run: committed its uncommitted ledger advances, refreshed the default NotebookLM profile via nlm-health, created and placed the topic-01 mind map (EN + UR, three en_fix corrections), and uploaded t2-ur-audio-p1 private (lcMoSPPj95E) through QG3 to qa3-pass. Both media lanes then held; committed and handed off per the brief.

## Outcome

- ✅ Impact: studio_media for GNAS-301 Unit 3 by qwen_crew (retry r1); one mind map placed and one Urdu audio brief at qa3-pass.
- 🧪 Tests: npm run check:content PASS (all 14 gates); node scripts/check-studio-manifest.mjs PASS (3 manifests).
- 📁 Files: 6 file(s), listed above.
- 🔁 Next prompts: the crew resumes the remaining mind maps and audio uploads in the next media hours.
- 🧠 Reflection: the brief's hold-and-stop rule (vs the prior run's background timers) avoids the exit-124 timeout; one mind map and one upload fit a single run before both lanes hold.

## Handoff (for CEO and agents)

- Shipped / changed: recovered and committed the prior run's ledger advances; placed the topic-01 mind map (mindmap.en.json + mindmap.ur.json) with its labels file; advanced t2-ur-audio-p1 to qa3-pass (private https://youtu.be/lcMoSPPj95E).
- Decisions the team must respect: every upload stays private (FR-013); QG2 is the agent's own check, never a human sign-off; G3/G5 unchanged. mindmap en_fix keys must match the trimmed node name (normaliseMindMap trims before lookup), so a leading-space raw name is keyed without the space.
- Pending / next owner: crew resumes in media hours. Remaining audio uploads at qa2-pass: t3-en, t3-ur, t4-en, t4-ur. Remaining mind maps planned: t2-en, t3-en, t4-en. nlm.studio next slot 2026-11-30T00:35:57Z (1/6 used today); youtube.upload next slot 2026-11-30T01:23:59Z (1/4 used today). Once all audio/video are qa3-pass and all mind maps/study guides placed, run the sheet and ask the owner to reply `crew approve-studio GNAS-301 3`.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: prior attempt exited 124 (timeout) waiting on background pace timers; this run stops on hold instead.
- Graders run and results (PASS/FAIL): check:content PASS; check-studio-manifest PASS.
- Prompt variant (if applicable): crew brief v1 (retry r1).
- Next experiment (smallest change to try): none.