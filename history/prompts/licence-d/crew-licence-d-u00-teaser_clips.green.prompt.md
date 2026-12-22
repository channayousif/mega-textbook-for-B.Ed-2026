---
id: crew-licence-d-u00-teaser_clips
title: LICENCE-D teaser clips, first pass and Flow media-hours hold
stage: green
date: 2026-12-22
surface: agent
model: claude-sonnet-5-6
feature: licence-d
branch: crew/licence-d-u00-teaser_clips
user: crew
command: crew job licence-d-u00-teaser_clips
labels: ["claude", "crew", "teaser"]
links:
  spec: specs/studio/teasers/licence-d.json
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
  - history/prompts/licence-d/crew-licence-d-u00-teaser_clips.green.prompt.md
tests:
  - npm run check:content (all 14 content gates pass)
  - media-qa.mjs --kind clip on every take (pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief it names, verbatim:

# Crew job licence-d-u00-teaser_clips

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/licence-d-u00-teaser_clips`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner approved the licence-d-ur script with `crew approve-script` (via web at 2026-12-21T16:19:30.439Z, script sha256 cce42f083a3a954b8093704a9cee966adb49a6b003b7b59dc584e227560c881b). If the ledger item is still `scripted`, record it first: `node scripts/notebook-studio/teaser.mjs advance licence-d-ur script-approved --json '{"gates":{"script":{"verdict":"approve","by":"owner","date":"2026-12-21","note":"crew approve-script via web"}}}'` (it refuses if the script changed). Then run `node scripts/media/teaser-clips.mjs licence-d`: it makes every missing shot through gflow (recovering a clip Flow finished but did not report, never paying twice), records each take, and prints the QG1 result and the QG2 transcript match with a 3-frame strip. Read every strip image and transcript: fail a take with a drawn camera interface, readable text, a map or flag, wrong dress, or speech that misses the line; record each verdict with `node scripts/notebook-studio/teaser.mjs clipqa licence-d-ur <shot> <take> --json '{"verdict":"pass|pass-with-notes|fail","by":"claude","notes":"..."}'`. Retake a failed shot once with `node scripts/media/teaser-clips.mjs licence-d --shots <n>` (at most two retakes per shot; never retake a shot because gflow timed out, the script recovers it). When every shot has a passing take, advance to `clips-generated` and then `clips-qa` with `{"gates":{"clips":{"verdict":"pass","by":"claude"}}}`. If teaser-clips.mjs exits 3, 4 or 5 (MEDIA-HOLD: quota, no producer, or held for the owner), stop: commit any takes it recorded, print its MEDIA-HOLD line as a CREW-HANDOFF line, and exit. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The LICENCE-D teaser only: `specs/studio/teasers/licence-d.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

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

Recorded the owner's script approval (sha256 cce42f08... matched) and generated all nine shots on
gflow veo_lite, then retook shot 1. Three takes pass (shots 6 and 9 pass, shot 7 pass-with-notes).
Seven takes fail (shot 1 twice; shots 2, 3, 4, 5, 8 once). The retake run stopped with MEDIA-HOLD
(exit 3): gflow.video outside media hours (15:00-09:00 PKT), next at 2026-12-22T10:00:00Z. The item
stays at `script-approved`. Flow balance 970 to 870: ten clips charged, none twice.

## Outcome

- ✅ Impact: all nine shots have at least one reviewed take; three shots are usable.
- 🧪 Tests: check:content passes; QG1 passed on every take.
- 📁 Files: the licence-d-ur item in media-teasers.json and this PHR; media stays in ~/studio-media.
- 🔁 Next prompts: after 15:00 PKT run `node scripts/media/teaser-clips.mjs licence-d --shots 1,2,3,4,5,8`, review each take, then advance to clips-generated and clips-qa.
- 🧠 Reflection: the approved prompt asks for plain sheets and covered hair, and Veo Lite often ignores both, so some shots may reach the retake limit.

## Handoff (for CEO and agents)

- Shipped / changed: script approval recorded and ten takes with verdicts in the teaser ledger. Nothing assembled or uploaded.
- Decisions the team must respect: shot 1 has one retake left; shots 2, 3, 4, 5 and 8 have two each. At the limit, block the item and ask the owner. No script edit without a new owner approval.
- Pending / next owner: crew, rerun the failed shots after 15:00 PKT. The limits file `~/.config/mega-book/media-limits.json` held a 24-hour window at about 11:01 PKT and was absent at 12:51 PKT, so the default hours applied; this job did not touch it. Owner or ops should confirm that was intended.
- Paperclip issues affected: none (crew era).

## Evaluation notes (flywheel)

- Failure modes observed: UiSelectorDriftError on Flow's new-project button (gflow 0.106.0, no charge), worked around by mapping licence-d-ur to the GUHQ-301 Flow project in `~/.cache/mega-book/gflow-projects.json`; one "no signed media URL" reply on shot 6 (not charged, regenerated); uncovered head, lettering on props and drawn viewfinder marks in takes.
- Graders run and results (PASS/FAIL): check:content PASS; QG1 PASS; QG2 3 takes accepted, 7 failed on review.
- Prompt variant (if applicable): teaser@5
- Next experiment (smallest change to try): upgrade gflow-cli on davinci so a new teaser can get its own Flow project.
