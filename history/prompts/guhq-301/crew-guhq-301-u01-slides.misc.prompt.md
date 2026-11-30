---
id: crew-guhq-301-u01-slides
title: crew slides GUHQ-301 unit 1
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u01-slides
user: crew
command: crew slides
labels: ["crew", "qwen", "slides"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/slides/guhq-301/unit-01.json
 - static/studio/slides/guhq-301/unit-01.en.pptx
 - static/studio/slides/guhq-301/unit-01.ur.pptx
 - history/prompts/guhq-301/crew-guhq-301-u01-slides.misc.prompt.md
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-301-u01-slides

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u01-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for GUHQ-301 Unit 1 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/guhq-301/unit-01.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/guhq-301/unit-01.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
GUHQ-301 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-301/`, and `static/img/figures/guhq-301/unit-01/`.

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
- (guhq-301-u01-review_en, review_en, claude_crew) `scripts/render-inspect.mjs` needs a scroll pass before the desktop `naturalWidth` read (or the owner accepts `notServed=0` plus served-byte identity); until then no GUHQ-301 unit with a below-fold second figure can reach a pass.
- (guhq-301-u01-review_en, review_en, claude_crew) Author advisories A1-A4 are in the report; A2 (convert the letter-merger declaration to a `no-external-source` row) is the only one a future author job should action.
- (guhq-301-u01-illustrate, illustrate, agy) Unit banner fig-U1-5 is placed; Unit 1 G3 review and G5 review remain open for independent evaluation.
- (guhq-301-u01-illustrate, illustrate, agy) G5 must check the rendered Urdu verses (Saheeh International meaning), the religious-content note and the seven authored concept labels.
- (guhq-301-u01-illustrate, illustrate, agy) The claim that everyday Urdu pronounces groups of Arabic letters alike (Topic 1.2 table) has no open-access source and is flagged for the G3 reviewer along with general-knowledge material.

## Response snapshot

Added the GUHQ-301 Unit 1 bilingual slide deck: the outline at
`specs/studio/slides/guhq-301/unit-01.json` (13 slides: 2 section, 6 points, 4 figure, 1 summary)
plus the English and Urdu PowerPoint exports. Every point restates Topic 1.1 or 1.2 in plain words
with no new facts, numbers or examples; the four placed schematics (fig-U1-1 table, fig-U1-2
concept map, fig-U1-3 root-family diagram, fig-U1-4 flowchart) each get a figure slide with a
caption drawn from its manifest alt text. Committed locally, not pushed.

## Outcome

- ✅ Impact: slides for GUHQ-301 Unit 1 by qwen (attempt 1). The unit has only two topics, so the
  four figure slides carry the deck into the 10-to-16 range the brief asks for.
- 🧪 Tests: `node scripts/build-studio-index.mjs` printed no "skipped slides" line; the outline
  passes `validateOutline` with zero errors and zero length violations (titles <= 70, points <= 110,
  equal en/ur counts) and contains no U+2014/2015/2E3A/2E3B. `npm run check:content` passed all 14
  content gates in this worktree.
- 📁 Files: 4 file(s), listed above. `static/studio/slides/guhq-301/unit-01.<lang>.html` is
  git-ignored (rebuilt by prestart/prebuild); the .pptx beside it is the committed artifact.
- 🔁 Next prompts: the crew planner derives the unit's next stage from main after merge.
- 🧠 Reflection: The brief gave `/tmp/slides-png` for the scratch directory while its own header
  says never use `/tmp` and keep scratch in the worktree. Followed the stricter header rule and used
  `.crew/slides-png`; `figure-pngs.mjs` and `slides-pptx.py` both take the directory as an argument,
  so nothing else had to change. `figure-pngs.mjs` launches Chromium, so it ran through
  `scripts/heavy.sh`.

## Handoff (for CEO and agents)

- Shipped / changed: the Unit 1 outline and both .pptx decks; nothing under `docs/`, `i18n/`,
  `specs/content/` or `static/img/` was touched.
- Decisions the team must respect: the deck is Feature 032 Studio output and stays outside every
  review manifest, so Unit 1's G3 and G5 reviews remain open and uncertified by this job. Points
  were kept to the topic prose: verse references and letter counts appear nowhere on a point slide,
  only inside figure captions and the source pages.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected
  path). Scratch PNGs were left in the ignored `.crew/` for re-export: rerun
  `scripts/heavy.sh node scripts/studio/figure-pngs.mjs specs/studio/slides/guhq-301/unit-01.json .crew/slides-png`
  then the two `uv run --with python-pptx python scripts/studio/slides-pptx.py` calls.
- Notes for the next job on this unit:
  - `node scripts/build-studio-index.mjs` rewrites 23 tracked files under
    `static/studio/flashcards/` for unrelated courses (card re-ordering only). Restore them with
    `git checkout -- static/studio/flashcards/` before committing; run the index build *before* the
    .pptx exist is fine, but rerun it after so `studio-index.json` carries the download links.
  - Each deck entry needs the .pptx already on disk when `build-studio-index.mjs` runs, or the
    Studio panel lists the web deck with no `url`.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none. One tooling slip: an `md5sum` piped through `grep " $hash"` can never
  match because `md5sum` puts the hash at line start, so the en/ur figure-variant check first printed
  "NO MATCH" for all eight images. Redone with an associative array, which confirmed the English deck
  embeds the plain SVGs and the Urdu deck the `.ur` ones.
- Graders run and results (PASS/FAIL): validateOutline PASS (0 errors); build-studio-index PASS (no
  skipped slides); figure-pngs PASS (8 PNGs); slides-pptx PASS (14 slides each, 4 media each);
  check:content PASS (14/14 gates)
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
