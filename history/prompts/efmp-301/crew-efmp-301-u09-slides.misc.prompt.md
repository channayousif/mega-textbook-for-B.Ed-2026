---
id: crew-efmp-301-u09-slides
title: crew slides EFMP-301 unit 9
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-301
branch: crew/efmp-301-u09-slides
user: crew
command: crew slides
labels: ["crew", "qwen", "slides"]
links:
  spec: specs/content/efmp-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efmp-301/crew-efmp-301-u09-slides.misc.prompt.md
 - specs/studio/slides/efmp-301/unit-09.json
 - static/studio/slides/efmp-301/unit-09.en.pptx
 - static/studio/slides/efmp-301/unit-09.ur.pptx
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-301-u09-slides

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-301-u09-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for EFMP-301 Unit 9 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/efmp-301/unit-09.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/efmp-301/unit-09.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
EFMP-301 Unit 9 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-301/`, and `static/img/figures/efmp-301/unit-09/`.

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
- (efmp-301-u09-flashcards, flashcards, claude) Urdu card terms follow terminology.csv (Assessment = تشخیص, Summative assessment = مجموعی جائزہ), but the Unit 9 Urdu topics mostly write جانچ and مجموعی تشخیص; the card definitions use جانچ.
- (efmp-301-u09-flashcards, flashcards, claude) The Reliability card uses the CSV spelling اعتماديت (Arabic yeh), while the topic writes اعتمادیت; terminology.csv is frozen, so it was not changed.
- (efmp-301-u09-refresh_figures, refresh_figures, claude) Unit 9 G3 still needs a fresh independent run that covers the redrawn figures (tasks.md line 179 already asks for one).
- (efmp-301-u09-refresh_figures, refresh_figures, claude) In fig-U9-5 Urdu, the label under the dashed arrow sits just clear of the curve; a reviewer may want to check it at mobile width.
- (efmp-301-u09-illustrate, illustrate, agy) Unit 9 G3 stays unticked; owner must arrange current mobile/A4 rendering and authenticated independent review provenance.

## Response snapshot

Added the EFMP-301 Unit 9 bilingual slide deck (13-slide outline plus the en/ur .pptx exports and a misc PHR), verified against validateOutline, the MDX alt text and the studio index, with all 14 content gates passing.

## Outcome

- Impact: slides for EFMP-301 Unit 9 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the EFMP-301 Unit 9 bilingual slide deck (13-slide outline plus the en/ur .pptx exports and a misc PHR), verified against validateOutline, the MDX alt text and the studio index, with all 14 content gates passing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything. One core-idea schematic per topic (fig-U9-1, fig-U9-4, fig-U9-5); fig-U9-2, fig-U9-3 and fig-U9-6 were rejected as comparison tables whose rows the points slides already restate, and fig-U9-7 to fig-U9-10 are webp-only illustrations with no SVG twin.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The Urdu captions inherit the published Urdu alts verbatim, including two wording slips that a content or refresh_figures job owns, not a slides job: fig-U9-4's Urdu alt calls reliability معتبر and validity درست instead of the اعتمادیت/صداقت pair that topic 9.2 and the figure's own caption line use, and fig-U9-5's Urdu alt calls the dashed return arrow بکھری where the English says dashed.
  - Carried over from the refresh_figures job: the Urdu label under fig-U9-5's dashed arrow sits just clear of the curve and should be checked at mobile width.
  - fig-U9-7 (the unit index illustration) is referenced by both index.mdx files but has no row in specs/content/efmp-301/figures/unit-09.md; that manifest gap belongs to an illustrate or refresh_figures job.
  - Unit 9 G3 is still unticked and needs a fresh independent run covering the redrawn figures (tasks.md line 179).
  - Changing any of fig-U9-1, fig-U9-4 or fig-U9-5 means re-rendering the PNGs, re-exporting BOTH unit-09.{en,ur}.pptx, then re-running build-studio-index.mjs last, or the download url drops out of the index.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
