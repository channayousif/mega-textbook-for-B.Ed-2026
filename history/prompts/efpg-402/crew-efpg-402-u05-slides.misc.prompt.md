---
id: crew-efpg-402-u05-slides
title: crew slides EFPG-402 unit 5
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efpg-402
branch: crew/efpg-402-u05-slides
user: crew
command: crew slides
labels: ["crew", "qwen", "slides"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efpg-402/crew-efpg-402-u05-slides.misc.prompt.md
 - specs/studio/slides/efpg-402/unit-05.json
 - static/studio/slides/efpg-402/unit-05.en.pptx
 - static/studio/slides/efpg-402/unit-05.ur.pptx
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u05-slides

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u05-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for EFPG-402 Unit 5 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/efpg-402/unit-05.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/efpg-402/unit-05.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
EFPG-402 Unit 5 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-05/`.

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
- (efpg-402-u05-repair_en-r1, repair_en, claude_crew) `scripts/render-inspect.mjs` section D still builds `.svg` geometry URLs for the `.webp` illustrations (fig-U5-12..16); that repo tooling fix is outside this unit's content scope and is the report's only unresolved finding.
- (efpg-402-u05-repair_en-r1, repair_en, claude_crew) the clean-up buffer was standardized on 7 minutes (fig-U5-9 and the Topic 5.5 timetable were the majority value; the activity and ERQ 5 rubric moved from 5), so a fresh review should check that value against the course guide.
- (efpg-402-u05-review_en-r1, review_en, claude_crew) The only blocker to a `pass` is the render tool: `scripts/render-inspect.mjs` section D should derive its geometry URL from the manifest row's real extension instead of hardcoding `.svg`. That is a repo tooling change, outside this unit's content scope.
- (efpg-402-u05-review_en-r1, review_en, claude_crew) The ten render defects are all `fig-U5-12..16`; do not repair content for them.
- (efpg-402-u05-repair_en, repair_en, claude) Not in the G3 report, still open: fig-U5-4 (EN and UR) leaves out the fifth Herbartian step, Application.


## Response snapshot

Added the EFPG-402 Unit 5 bilingual slide deck (23 slides: a section slide, a core-idea figure slide and two points slides per topic, except topic 5.2 with three points slides and topic 5.4 with two figure slides, plus one summary) with its en/ur .pptx exports and this job PHR, committed in two conventional commits with all 14 content gates passing.

## Outcome

- Impact: slides for EFPG-402 Unit 5 by qwen (attempt 1); branch started clean with no earlier-attempt work to build on.
- Tests: npm run check:content passed (14/14 gates, after npm run build:content-status).
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/slides/efpg-402/unit-05.json` (23 slides, validateOutline clean, no long dashes), `static/studio/slides/efpg-402/unit-05.en.pptx` and `unit-05.ur.pptx` (24 slides each with the title slide; six embedded figure PNGs for the six figure slides); `static/studio-index.json` rebuilt after the export so every topic slot carries both .pptx urls (git-ignored file, not committed).
- Decisions the team must respect: figure slides use only the six core-idea schematics (fig-U5-1, 3, 6, 7, 8, 9); fig-U5-4 was deliberately left out as a slide because the open repair note says it omits the fifth Herbartian step (Application), and fig-U5-2, 5, 10 restate points slides (reasons in the outline `note` field). G3/G5 stay advisory; this PR certifies nothing.
- Pending / next owner: crew lead (auto-merge when CI is green). If a repair changes any topic's Summary or Explanation, or fixes fig-U5-4, mirror it into unit-05.json and re-export both .pptx; 7 slides of headroom remain under the 30 cap, so fig-U5-4 can join once repaired.
- Notes for the next job on this unit: the deck restates the draft (translation_status: draft) EN and UR topic text as written; unit 5 is still unreviewed (G3 open, render tooling blocker on fig-U5-12..16 is repo tooling, not content).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
