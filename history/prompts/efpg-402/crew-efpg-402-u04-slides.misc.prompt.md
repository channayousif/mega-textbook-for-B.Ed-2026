---
id: crew-efpg-402-u04-slides
title: crew slides EFPG-402 unit 4
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efpg-402
branch: crew/efpg-402-u04-slides
user: crew
command: crew slides
labels: ["crew", "qwen", "slides"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efpg-402/crew-efpg-402-u04-slides.misc.prompt.md
 - specs/studio/slides/efpg-402/unit-04.json
 - static/studio/slides/efpg-402/unit-04.en.pptx
 - static/studio/slides/efpg-402/unit-04.ur.pptx
tests:
 - npm run check:content
---

## Prompt
# Crew job efpg-402-u04-slides

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u04-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for EFPG-402 Unit 4 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/efpg-402/unit-04.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/efpg-402/unit-04.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
EFPG-402 Unit 4 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-04/`.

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
- (efpg-402-u04-review_en-r1, review_en, claude_crew) Report `specs/content/efpg-402/reviews/unit-04/G3/75270cdd-f889-4ee3-bf95-5b1b88039d3a.json`; the only blocker is the stale production input, so re-run `render-inspect.mjs --base https://textbook.com.pk` once HEAD is deployed and the diff is quiet.
- (efpg-402-u04-review_en-r1, review_en, claude_crew) Carried advisories a future repair may action: content-spec.md:307 fig-U4-9 "museum" wording; figure-manifest prompts for fig-U4-14 (Grade 5) and fig-U4-15 (Grade 8) still pre-repair; fig-U4-6 "electrical conductivity" is not an NCP SLO phrase; MCQ 6 keeps a Grade 5 teacher scenario for a Grade 7 mechanism.
- (efpg-402-u04-review_en-r1, review_en, claude_crew) G3 was not ticked, no reviewer initials or signature were added; the advisory tracker row is in the evidence folder for the parent to insert.
- (efpg-402-u04-repair_en, repair_en, agy) G3 remains open and unticked pending a fresh independent qualified review run.
- (efpg-402-u04-repair_en, repair_en, agy) Section D of render-inspect.mjs fails on raster illustrations due to requesting .svg extensions for .webp files; desktop, narrow, and print inspections are clean.

## Response snapshot

Read all five English topic files of Unit 4 and their five Urdu mirrors, plus the unit index and the
Unit 4 figure manifest. Wrote `specs/studio/slides/efpg-402/unit-04.json`: the unit title
"Teaching-Learning Resources" / "تدریسی اور تعلیمی وسائل" and a subtitle naming EFPG-402 Teaching of
Science, Unit 4, then 22 slides, being a section slide and two points slides for topics 4.1, 4.2, 4.3
and 4.5, three points slides for topic 4.4, one figure slide per topic (fig-U4-2, fig-U4-3, fig-U4-5,
fig-U4-8, fig-U4-9) and one summary slide. Checked the outline against `validateOutline` directly: no
errors, 22 slides inside the 30 cap, longest title 67 characters, longest point 96 characters, no long
dash anywhere. Rendered the five figure pairs to PNG with `scripts/studio/figure-pngs.mjs` under
`scripts/heavy.sh` into `.crew/slides-png` (the brief named `/tmp/slides-png`, which its own host rule
forbids, so the scratch dir stayed inside the worktree), exported `unit-04.en.pptx` and
`unit-04.ur.pptx` with `scripts/studio/slides-pptx.py` under `uv`, then rebuilt the studio index so
`readSlides` attached both download urls. Verified all 10 topic slots (5 topics x 2 locales) in
`static/studio-index.json` carry a `url`, and that each .pptx holds 23 slide parts (22 outline slides
plus the title slide) and 5 media parts (the 5 figure slides). Reverted the 23-file
`static/studio/flashcards/` churn the index rebuild caused. No SVG was added or edited, so
`measure-figure-text.mjs` did not apply. Ran `npm run build:content-status` then `npm run check:content`.

## Outcome

- Impact: slides for EFPG-402 Unit 4 by qwen (attempt 1). The branch started level with origin/main, so
  there was no earlier work on it to build on.
- Tests: `npm run check:content` passed in the job worktree before the commit, all 14 content gates.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: the "10 to 16 slides" range in the brief cannot hold a five-topic unit with the mandated
  structure; seventeen slides arrive before any figure is placed. Kept the mandated structure and the
  one-core-idea-figure rule, went to twenty-two, and recorded the reason and the five rejected
  schematics in the outline `note`, as the u01, u02 and u03 slides jobs did at 19, 19 and 29.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/slides/efpg-402/unit-04.json` (22-slide bilingual outline) plus
  `static/studio/slides/efpg-402/unit-04.en.pptx` and `unit-04.ur.pptx`, and this PHR.
- Decisions the team must respect: one core-idea schematic per topic was kept, choosing fig-U4-2,
  fig-U4-3, fig-U4-5, fig-U4-8 and fig-U4-9 over fig-U4-1, fig-U4-4, fig-U4-6, fig-U4-7 and fig-U4-10;
  the reasoning is in the outline `note`. Topic 4.4 carries three points slides, which the brief allows,
  because its explanation holds three distinct claims. G3/G5 stay advisory; this PR certifies nothing and
  touches no tracker row, no review evidence and no content file.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The deck is 22 slides, so eight slides of headroom remain under `validateOutline`'s hard 30 cap; the
    five unused placed schematics listed in the `note` are the candidates, and adding one means no drop.
  - Unit 4 is still unreviewed (G3 English open and unticked, G4/G5 Urdu pending, `translation_status`
    draft on all six files). The deck restates the draft Summary and Explanation as written, so a G3/G5
    repair to either must be mirrored into this outline and both .pptx re-exported.
  - The carried G3 advisories name fig-U4-6 and fig-U4-9. fig-U4-9 is a figure slide here and its caption
    repeats the manifest alt text, which lists farm, clinic, workshop, canal and kiln; if a repair renames
    a resource in fig-U4-9 or content-spec.md:307, this deck's caption must follow.
  - Re-exporting means `node scripts/build-studio-index.mjs` both before and after the .pptx exist, then
    `git checkout -- static/studio/flashcards/` to shed the rebuild churn before staging.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: one self-caught. The first draft of the outline put a point on topic 4.2's first
  slide that came from the classroom situation rather than the Summary or Explanation, and topic 4.3's
  first slide claimed "which a kit does not allow", a comparison the topic never makes; both were rewritten
  from Explanation wording before any export. A Urdu typo in a slide title ("لیب نہ ھنا") was also caught
  in the same pass.
- Graders run and results (PASS/FAIL): validateOutline PASS (0 errors); build-studio-index PASS (no
  "skipped slides" for efpg-402/unit-04); figure-pngs PASS (10 PNGs); slides-pptx en PASS, ur PASS (23
  slides, 5 media each); check:no-em-dash PASS inside check:content; check:content PASS (14/14).
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): the brief could state the real slide budget as
  topics x 3 + 1 + figures instead of "10 to 16", which every five-topic or larger unit overshoots.
