---
id: crew-guhq-400-u00-teaser_script
title: crew teaser_script GUHQ-400 unit 0
stage: misc
date: 2026-12-13
surface: agent
model: claude
feature: guhq-400
branch: crew/guhq-400-u00-teaser_script-r1
user: crew
command: crew teaser_script
labels: ["crew", "claude_crew", "teaser_script"]
links:
  spec: specs/content/guhq-400/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/teasers/guhq-400.json
 - specs/studio/teasers/media-teasers.json
tests:
 - node scripts/notebook-studio/teaser.mjs check guhq-400
 - npm run build:content-status
 - npm run check:content
---

## Prompt

# Crew job guhq-400-u00-teaser_script-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-400-u00-teaser_script-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Draft the Urdu course teaser script for GUHQ-400 (studio-teaser skill, steps 1-3) at `specs/studio/teasers/guhq-400.json`, following recipe teaser@4 (`specs/studio/recipes/teaser@4.json`, `"recipe": { "name": "teaser", "version": 4 }`): beats hook → value → value → ... (one hook, then one value line per shot), so about 90% of the Short teaches and about 10% brands (D-2026-0107). Pick the depth the unit earns: 5, 6 or 7 shots (reviewer, 2026-12-02: the Short may run 30 to 60 s, not a hard 30), and each shot is one paid Veo clip, so a dense unit that genuinely has six classroom-usable ideas gets six value lines and a thin one stays at four. Shot 1 poses the question the course answers; every shot after it teaches one thing a teacher can use in class tomorrow - a rule, a distinction, a number, a misconception - never a list of units and never the site, the price or a subscription, which QG0 rejects in a spoken line. An on-screen presenter speaks to the camera in shot 1 and the last shot, an unseen woman narrator speaks over action in between, each with a named camera move (push-in, crane, dolly, tracking, whip-pan...), at most 18 Urdu words a line, no maps, flags, emblems or readable text, Pakistani school settings and modest dress. Take every fact from the course overview, `catalog/courses.json` and the unit topic pages you list in `sources`, and model the shape on an existing script in `specs/studio/teasers/` (ignore their older advert beats). Run `node scripts/notebook-studio/teaser.mjs check guhq-400` until it passes, then `node scripts/notebook-studio/teaser.mjs plan guhq-400 ur` (unless the item exists) and `node scripts/notebook-studio/teaser.mjs advance guhq-400-ur scripted --json '{"script_sha256":"<sha256sum of the file>","gates":{"qg0":{"verdict":"pass","by":"teaser.mjs"}}}'`. Stop at `scripted`: the owner approves with `crew approve-script guhq-400-ur`. Never call gflow, Flow, Veo or any image or video generator in this job, and never record an approval: no credit may be spent before the owner approves the script (FR-012). Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The GUHQ-400 teaser only: `specs/studio/teasers/guhq-400.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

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

Drafted the GUHQ-400 Urdu teaser script on recipe teaser@4 (7 shots: hook then six value lines), QG0 passes, the guhq-400-ur ledger item is at `scripted` with the script hash recorded. No generator was called and no approval recorded.

## Outcome

- Impact: teaser_script for GUHQ-400 Unit 0 by claude_crew (attempt r1).
- Tests: `teaser.mjs check guhq-400` PASS; `npm run build:content-status` then `scripts/heavy.sh npm run check:content` all 14 content gates PASS.
- Files: 2 changed (the new script and the teaser ledger) plus this PHR.
- Next prompts: the owner runs `crew approve-script guhq-400-ur`; then the crew's `teaser_clips` job.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/teasers/guhq-400.json` (teaser@4, 7 shots, hook + six value lines, UR narration 10-18 words a line) and the `guhq-400-ur` item in `specs/studio/teasers/media-teasers.json`, planned and advanced to `scripted` with `gates.qg0` and the script sha256 `e57eb6dc13dca7ae28a278e56c3eb466254ff8e9d8f849be48cb983441fdc7e3`.
- Decisions the team must respect: the `course_summary` is a faithful rendering of the overview paragraph and stays metadata-only; the script stays at `scripted`; no Veo/Flow call and no approval may be recorded until the owner approves with `crew approve-script guhq-400-ur` (FR-012). The value lines teach the present-tense prefix/suffix markers, the prohibition lā with the jussive, the lā of negation with the indicative, the past-tense dual and plural endings and the four themes (Tawhid, Nubuwwah, Akhirah, Adab).
- Pending / next owner: the owner's script approval; then `teaser_clips`.
- Notes for the next job on this unit:
  - The optional Urdu `objectives` are left out on purpose: `parseOverview` reads only a `## Course learning outcomes` heading, and the GUHQ-400 overview uses `## Course outcomes`, so QG0 reports 0 outcomes. Adding them is optional metadata (it does not reopen script approval), but any fix belongs in the parser or the heading, not in this script.
  - At clip review, reject any take showing a book cover, Arabic script or calligraphy; the prompts forbid them, but Veo may still draw one for a Quran-themed scene.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: QG0's teaser@4 `brand_words` list rejects a spoken end-card line ("مفت", "لنک نیچے"), so the last shot teaches a course fact instead of pointing at the address; the brand lives on the end card and the shoutout pills.
- Graders run and results (PASS/FAIL): `teaser.mjs check guhq-400` PASS; `npm run check:content` 14/14 PASS.
- Prompt variant (if applicable): crew brief v1 (teaser@4).
- Next experiment (smallest change to try): none.
