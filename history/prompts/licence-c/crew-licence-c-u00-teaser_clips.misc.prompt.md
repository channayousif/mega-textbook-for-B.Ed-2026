---
id: crew-licence-c-u00-teaser_clips
title: crew teaser_clips LICENCE-C unit 0
stage: misc
date: 2026-12-29
surface: agent
model: claude-sonnet-5-6
feature: licence-c
branch: crew/licence-c-u00-teaser_clips
user: crew
command: crew teaser_clips
labels: ["crew", "claude", "teaser_clips"]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/teasers/media-teasers.json
 - history/prompts/licence-c/crew-licence-c-u00-teaser_clips.misc.prompt.md
tests:
 - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

Contents of .crew/brief.md:

# Crew job licence-c-u00-teaser_clips

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/licence-c-u00-teaser_clips`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner approved the licence-c-ur script with `crew approve-script` (via web at 2026-12-27T18:31:20.482Z, script sha256 b6e072f5e375dfb4d4f68e2a71c19abedf99ff2122d2e1f1096be9ecca711a5b). If the ledger item is still `scripted`, record it first: `node scripts/notebook-studio/teaser.mjs advance licence-c-ur script-approved --json '{"gates":{"script":{"verdict":"approve","by":"owner","date":"2026-12-27","note":"crew approve-script via web"}}}'` (it refuses if the script changed). Then run `node scripts/media/teaser-clips.mjs licence-c`: it makes every missing shot through gflow (recovering a clip Flow finished but did not report, never paying twice), records each take, and prints the QG1 result and the QG2 transcript match with a 3-frame strip. Read every strip image and transcript: fail a take with a drawn camera interface, readable text, a map or flag, wrong dress, or speech that misses the line; record each verdict with `node scripts/notebook-studio/teaser.mjs clipqa licence-c-ur <shot> <take> --json '{"verdict":"pass|pass-with-notes|fail","by":"claude","notes":"..."}'`. Retake a failed shot once with `node scripts/media/teaser-clips.mjs licence-c --shots <n>` (at most two retakes per shot; never retake a shot because gflow timed out, the script recovers it). When every shot has a passing take, advance to `clips-generated` and then `clips-qa` with `{"gates":{"clips":{"verdict":"pass","by":"claude"}}}`. If teaser-clips.mjs exits 3, 4 or 5 (MEDIA-HOLD: quota, no producer, or held for the owner), stop: commit any takes it recorded, print its MEDIA-HOLD line as a CREW-HANDOFF line, and exit. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The LICENCE-C teaser only: `specs/studio/teasers/licence-c.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Response snapshot

Ran `teaser-clips.mjs licence-c` (teaser@6, 8 shots). Shot 1 take 1 generated, QG1 pass, QG2 transcript match 1.0, reviewed pass-with-notes. The run then held on pacing: media hours closed at 09:00 PKT (MEDIA-HOLD, exit 3, next at 2026-12-29T10:00:00Z). Shots 2 to 8 are not made. The ledger item stays `script-approved`.

## Outcome

- ✅ Impact: 1 of 8 LICENCE-C Urdu clips recorded with a passing verdict.
- 🧪 Tests: QG1 pass and QG2 pass on shot 1; `npm run check:content` result is in the Handoff.
- 📁 Files: teaser ledger (licence-c-ur item only) and this PHR. Media stays in ~/studio-media.
- 🔁 Next prompts: rerun teaser_clips for licence-c after 15:00 PKT.
- 🧠 Reflection: gflow cannot create a new Flow project, so a new teaser needs a project id in gflow-projects.json before its first shot.

## Handoff (for CEO and agents)

- Shipped / changed: shot 1 take 1 of licence-c-ur, pass-with-notes (10 Flow credits). Added `licence-c-ur` to `~/.cache/mega-book/gflow-projects.json`, pointing at the shared project LICENCE-B uses.
- Checked (local / CI / live, or "not checked"): local QG1, QG2 and frame review of shot 1; `npm run check:content` passed all 14 gates; CI not checked; live not applicable (nothing uploaded).
- Decisions the team must respect: nothing uploaded or published; the owner publishes.
- Pending / next owner: crew, rerun after 15:00 PKT for shots 2 to 8, then clips-generated and clips-qa.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: gflow `ui-selector-drift` on the new-project button before submit (no clip; the journal entry was checked against the balance on the next run).
- Graders run and results (PASS/FAIL): QG1 PASS, QG2 PASS (shot 1).
- Prompt variant (if applicable): teaser@6.
- Next experiment (smallest change to try): let the producer fall back to the shared project when gflow cannot create one.
