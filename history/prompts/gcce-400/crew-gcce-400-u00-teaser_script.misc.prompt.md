---
id: crew-gcce-400-u00-teaser_script
title: crew teaser_script GCCE-400 unit 0
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: gcce-400
branch: crew/gcce-400-u00-teaser_script
user: crew
command: crew teaser_script
labels: ["crew", "qwen", "teaser_script"]
links:
  spec: specs/content/gcce-400/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/gcce-400/crew-gcce-400-u00-teaser_script.misc.prompt.md
 - specs/studio/teasers/gcce-400.json
 - specs/studio/teasers/media-teasers.json
tests:
 - node scripts/notebook-studio/teaser.mjs check gcce-400
 - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief (`.crew/brief.md`), verbatim:

# Crew job gcce-400-u00-teaser_script

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gcce-400-u00-teaser_script`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Draft the Urdu course teaser script for GCCE-400 (studio-teaser skill, steps 1-3) at `specs/studio/teasers/gcce-400.json`, following recipe teaser@3 (`specs/studio/recipes/teaser@3.json`, `"recipe": { "name": "teaser", "version": 3 }`): an on-screen presenter speaks to the camera in shots 1 and 5, an unseen woman narrator speaks over action in shots 2-4, each with a named camera move (push-in, crane, dolly, tracking, whip-pan...), at most 18 Urdu words a line, no maps, flags, emblems or readable text, Pakistani school settings and modest dress. Take every fact from the course overview and `catalog/courses.json` only, and model the structure on an existing script in `specs/studio/teasers/`. Run `node scripts/notebook-studio/teaser.mjs check gcce-400` until it passes, then `node scripts/notebook-studio/teaser.mjs plan gcce-400 ur` (unless the item exists) and `node scripts/notebook-studio/teaser.mjs advance gcce-400-ur scripted --json '{"script_sha256":"<sha256sum of the file>","gates":{"qg0":{"verdict":"pass","by":"teaser.mjs"}}}'`. Stop at `scripted`: the owner approves with `crew approve-script gcce-400-ur`. Never call gflow, Flow, Veo or any image or video generator in this job, and never record an approval: no credit may be spent before the owner approves the script (FR-012). Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The GCCE-400 teaser only: `specs/studio/teasers/gcce-400.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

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

Drafted the GCCE-400 Urdu teaser script (teaser@3, QG0 pass on the first run), planned gcce-400-ur in the teaser ledger and advanced it to scripted with the script sha256 and the qg0 gate. All 14 content gates passed after `npm run build:content-status`. No generator was called and no approval recorded; the item stops at scripted for the owner.

## Outcome

- ✅ Impact: teaser_script for GCCE-400 Unit 0 by qwen (attempt 1). Five shots (hook, learn, learn, why, cta), presenter in shots 1 and 5, named camera moves (dolly, tracking, crane) in shots 2-4, Urdu narration 14-17 words a line within the 18-word budget.
- 🧪 Tests: `teaser.mjs check gcce-400` QG0 pass; `npm run check:content` all 14 gates PASS in the job worktree.
- 📁 Files: 3 file(s), listed above.
- 🔁 Next prompts: the owner approves with `crew approve-script gcce-400-ur`; the crew planner derives the next stage from main after merge.
- 🧠 Reflection: ur objectives omitted because the overview heading is `## Course outcomes`, which parseOverview counts as 0 outcomes; course_summary kept as the faithful Urdu rendering.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/teasers/gcce-400.json (teaser@3 Urdu script) and the gcce-400-ur ledger item at scripted, plus this PHR, committed on crew/gcce-400-u00-teaser_script.
- Decisions the team must respect: no Flow credit before the owner's script approval (FR-012); no public, unlisted or scheduled upload before the owner's `crew publish` (FR-013); G3/G5 stay advisory, nothing here certifies content.
- Pending / next owner: owner approval via `crew approve-script gcce-400-ur`; then the teaser_clips stage.
- Notes for the next job on this unit:
  - Approved identity sha256 08f9dee2643369ebca0e3e12b89408c798bcf9c5d6410cd4a0cde22e68aafdd2; if the script changes, `teaser.mjs rehash` while still scripted and re-ask the owner.
  - ur objectives omitted because the overview heading is `## Course outcomes` (parseOverview only matches `## Course learning outcomes`, counts 0); course_summary kept, so a heading change would re-trigger the QG0 count check.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): QG0 PASS; check:content PASS (14/14 gates)
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
