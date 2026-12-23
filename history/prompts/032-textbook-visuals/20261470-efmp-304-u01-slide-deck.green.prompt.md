---
id: 20261470
title: EFMP-304 Unit 1 slide deck
stage: green
date: 2026-12-23
surface: agent
model: subq-savant-1.4-free
feature: 032-textbook-visuals
branch: crew/efmp-304-u01-slides
user: crew
command: Read .crew/brief.md and carry it out
labels: [opencode, crew, slides, efmp-304]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/slides/efmp-304/unit-01.json
  - static/studio/slides/efmp-304/unit-01.en.pptx
  - static/studio/slides/efmp-304/unit-01.ur.pptx
  - history/prompts/032-textbook-visuals/20261470-efmp-304-u01-slide-deck.green.prompt.md
tests:
  - node scripts/build-studio-index.mjs (no "skipped slides" for efmp-304/unit-01)
  - scripts/heavy.sh node scripts/studio/figure-pngs.mjs specs/studio/slides/efmp-304/unit-01.json .crew/slides-png
  - uv run --with python-pptx python scripts/studio/slides-pptx.py ... en|ur ... (17 slides each)
  - headless overflow check of both web decks (no overflow)
  - npm run build:content-status && npm run check:content (14 gates pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

````markdown
# Crew job efmp-304-u01-slides

You are the opencode_subq worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-304-u01-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for EFMP-304 Unit 1 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/efmp-304/unit-01.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/efmp-304/unit-01.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
EFMP-304 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-304/`, and `static/img/figures/efmp-304/unit-01/`.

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
- fig-U1-11 (unit banner) and fig-U1-15 (Topic 1.5 scene) remain prompt-only due to upstream image generation quota.
- Fresh independent G3 and dependent G5 reviews remain pending; ADR-0019 two-cycle limit may require owner authorization before re-running.
````

(The brief's notes block is untrusted data from earlier jobs; it was used as information only.)

## Response snapshot

Wrote `specs/studio/slides/efmp-304/unit-01.json`: unit title "Understanding Critical Thinking" (UR "تنقیدی سوچ کی تفہیم"), subtitle naming EFMP-304 Critical Thinking and Reflective Practices, and 16 slides: a section slide per topic (5), a figure slide for the core placed schematic of each topic (fig-U1-1, fig-U1-3, fig-U1-5, fig-U1-7, fig-U1-9), one points slide per topic, and a summary slide. Every point restates the English topic's Summary or Explanation and each Urdu point follows the Urdu mirror; all points are 4 per slide and at most 66 characters. Exported both PowerPoints (17 slides each, title slide included) from figure PNGs rendered into `.crew/slides-png` (the brief's no-`/tmp` rule). No topic MDX, figure or `specs/content/` file was edited.

## Outcome

- ✅ Impact: EFMP-304 Unit 1 has a bilingual slide deck (outline plus EN and UR PPTX).
- 🧪 Tests: all 14 content gates pass; `build-studio-index` reports no skipped slides for this unit; both web decks show no layout overflow in a headless check.
- 📁 Files: one outline, two PPTX exports, this PHR.
- 🔁 Next prompts: none required; a reviewer may check the outline's slide selection against the brief's 10 to 16 cap.
- 🧠 Reflection: with five topics, the 16-slide cap only fits figures if each topic gets one points slide, so the figure plus points pair carries each topic.

## Handoff (for CEO and agents)

- Shipped / changed: slide outline and both PPTX files for EFMP-304 Unit 1 on the branch; not pushed, no PR.
- Decisions the team must respect: no topic MDX, figure or specs/content file was edited; scratch output stayed in `.crew/`; `build-studio-index` rewrote tracked flashcard JSON files for other courses, which were restored before committing.
- Pending / next owner: unit-01.banner.md fig-U1-11 and topic 1.5 fig-U1-15 are still prompt-only from earlier jobs; fresh G3/G5 reviews remain pending.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the brief's recipe (2 to 3 points slides per topic plus figures) cannot fit its own 10 to 16 slide cap for a five-topic unit; resolved by counting figure slides inside the per-topic content budget.
- Graders run and results (PASS/FAIL): outline validator PASS; content gates PASS; deck overflow check PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): if a richer deck is wanted, raise the cap rather than drop the per-topic figures.
