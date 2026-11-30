---
id: crew-efpg-402-u01-slides
title: crew slides EFPG-402 unit 1
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: efpg-402
branch: crew/efpg-402-u01-slides
user: crew
command: crew slides
labels: ["crew", "qwen", "slides"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efpg-402/crew-efpg-402-u01-slides.misc.prompt.md
 - specs/studio/slides/efpg-402/unit-01.json
 - static/studio/slides/efpg-402/unit-01.en.pptx
 - static/studio/slides/efpg-402/unit-01.ur.pptx
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u01-slides

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u01-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for EFPG-402 Unit 1 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/efpg-402/unit-01.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/efpg-402/unit-01.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
EFPG-402 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-01/`.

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
- (efpg-402-u01-review_en, review_en, agy) All content criteria (authority, sources, coverage, assessment, readability, pedagogy) verified pass; render-review was recorded as unavailable because deployed SHA 0cbed86bb differs from HEAD on index.mdx and fig-U1-11.webp.
- (efpg-402-u01-review_en, review_en, agy) Once a production deployment containing fig-U1-11.webp is live, a fresh review pass can run render-review against textbook.com.pk.
- (efpg-402-u01-illustrate, illustrate, agy) Banner illustration fig-U1-11 generated via gflow, verified against cultural guidelines, and placed in both English and Urdu index.mdx files.
- (efpg-402-u01-illustrate, illustrate, agy) Refreshed G2 gate evidence recorded at specs/content/efpg-402/reviews/unit-01/G2/20261127T132403083Z-gates.json with all 14 content gates passing cleanly.
- (efpg-402-u01-illustrate, illustrate, agy) G3 and G5 review stages remain open for independent qualified review; rendered Urdu layout inspection at 360px and A4 print remains pending G5.

## Response snapshot

Added the EFPG-402 Unit 1 bilingual slide deck outline (19 slides: 5 sections, 10 points, 3 placed
core-idea schematics, 1 summary) with its English and Urdu PowerPoint exports and a PHR, committed on
crew/efpg-402-u01-slides with all 14 content gates passing.

## Outcome

- ✅ Impact: slides for EFPG-402 Unit 1 by qwen (attempt 1).
- 🧪 Tests: npm run check:content passed in the job worktree (14/14 gates) before commit.
- 📁 Files: 4 file(s), listed above.
- 🔁 Next prompts: the crew planner derives the unit's next stage from main after merge.
- 🧠 Reflection: the brief's "10 to 16 slides" and its own mandated structure cannot both hold for a
  five-topic unit, because a section slide per topic plus two points slides per topic plus a summary is
  already 16 before any figure slide. Kept the mandated structure and the figure slides, exceeded the
  range by three, and recorded the reason in the outline's `note` field instead of dropping content.

## Handoff (for CEO and agents)

- Shipped / changed: EFPG-402 Unit 1 slide deck outline plus its English and Urdu .pptx exports and this PHR.
- Decisions the team must respect: every point restates the topic's own Summary or Explanation in EN and
  UR, with no new facts, numbers or examples; the deck is Feature 032 Studio output and sits outside every
  review manifest, so no G2 evidence refresh and no tracker row change were needed; G3/G5 stay advisory
  and this commit certifies nothing.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The deck is 19 slides, above the brief's 10-16 range, for the arithmetic reason in the reflection. If
    the owner wants the range honoured, drop the three figure slides or merge two points slides per topic;
    do not solve it by cutting a topic, because the unit has five topics and each needs a section slide.
  - Three of the ten placed schematics are used (fig-U1-1, fig-U1-4, fig-U1-8). The unused core candidates
    are fig-U1-6 (aim, objective, classroom outcome) and fig-U1-10 (immunization timeline); fig-U1-11 is the
    banner webp, not a schematic, and has no .svg twin, so it cannot be a figure slide.
  - Rebuild the studio index AFTER exporting the .pptx files: `readSlides` only attaches the download url
    when the file already exists. Then `git checkout -- static/studio/flashcards/`, because the index run
    dirties 23 unrelated tracked decks under that path (the same churn the flashcards jobs report).
  - The figure PNGs were rendered to `.crew/slides-png/` (worktree scratch, never `/tmp`, per the brief) and
    are not committed; re-run `scripts/heavy.sh node scripts/studio/figure-pngs.mjs` there for a cheap re-export.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none; validateOutline passed on the first attempt and no "skipped slides" line appeared.
- Graders run and results (PASS/FAIL): check:content PASS (14/14 gates), validateOutline PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): give the slides brief a per-unit slide budget that scales with
  the topic count (for example 2 per topic plus sections, summary and figures) so five-topic units stop
  colliding with the fixed 10-16 range.
