---
id: crew-efmp-408-u04-illustrate
title: crew illustrate EFMP-408 unit 4
stage: misc
date: 2026-12-13
surface: agent
model: claude_crew
feature: efmp-408
branch: crew/efmp-408-u04-illustrate
user: crew
command: crew illustrate
labels: ["crew", "claude_crew", "illustrate"]
links:
  spec: specs/content/efmp-408/content-spec.md
  ticket: null
  adr: history/adr/0029-gemini-agy-raster-illustration-producer.md
  pr: null
files:
  - docs/semester-4/efmp-408/unit-04/index.mdx
  - history/prompts/efmp-408/crew-efmp-408-u04-illustrate.misc.prompt.md
  - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efmp-408/unit-04/index.mdx
  - specs/content/efmp-408/figures/unit-04.banner.md
  - specs/content/efmp-408/reviews/unit-04/G2/20261213T112153910Z-gates.json
  - specs/content/efmp-408/reviews/unit-04/G2/logs-20261213T112153910Z/check-bloom-bands.txt
  - specs/content/efmp-408/reviews/unit-04/G2/logs-20261213T112153910Z/check-concept-graph.txt
  - specs/content/efmp-408/reviews/unit-04/G2/logs-20261213T112153910Z/check-depth-gate.txt
  - specs/content/efmp-408/reviews/unit-04/G2/logs-20261213T112153910Z/check-docs-sync.txt
  - specs/content/efmp-408/reviews/unit-04/G2/logs-20261213T112153910Z/check-figures.txt
  - specs/content/efmp-408/reviews/unit-04/G2/logs-20261213T112153910Z/check-no-answer-keys.txt
  - specs/content/efmp-408/reviews/unit-04/G2/logs-20261213T112153910Z/check-no-em-dash.txt
  - specs/content/efmp-408/reviews/unit-04/G2/logs-20261213T112153910Z/validate-content.txt
  - specs/content/efmp-408/tasks.md
  - static/img/figures/efmp-408/unit-04/fig-U4-4.webp
tests:
  - npm run check:content
  - node scripts/measure-figure-text.mjs static/img/figures/efmp-408/unit-04/fig-U4-*.svg
  - node scripts/measure-figure-text.mjs --ci-fonts static/img/figures/efmp-408/unit-04/fig-U4-*.svg
---

## Prompt

# Crew job efmp-408-u04-illustrate

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-408-u04-illustrate`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Produce the raster illustrations for EFMP-408 Unit 4 per ADR-0029. Run `scripts/heavy.sh node scripts/generate-illustration.mjs EFMP-408 4 --producer gemini2` for the topic scenes and again with `--banner` (same flags) for the unit banner (unit-NN.banner.md); this job holds the crew's gemini2 image lane, so use only that producer (other units' jobs use the other producers at the same time; each image's producer is printed on its ✓ line). If it exits 3 (gemini2 is out of quota), stop as described below and the crew moves the job to a free producer, optimises to WebP and moves each row to generated. Never call an image tool (generate_image, image_gen) yourself: every image goes through that script. Then read every image, including any row already at generated: reject one with text, wrong dress or setting, any depiction of a prophet, companion, angel or other sacred person, any scripture or calligraphy, a scene that does not teach the row's point, or one that contradicts its alt text (set its Status back to prompt-only and rerun with `----id <fig>`). Never edit an approved prompt or alt text to fit an image. Place each accepted image as a <Figure> in the English topic file and its Urdu mirror (generate-figures skill), set the row to placed, and run npm run check:content. Do not draw SVGs in this job. If generate-illustration.mjs exits 3 (every image producer is out of quota), stop at once: commit nothing, not even a PHR, print one CREW-HANDOFF line with the reset time, and exit; the crew holds this job until the quota resets.

Follow `.claude/skills/generate-figures/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-408 Unit 4 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-408/`, and `static/img/figures/efmp-408/unit-04/`.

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
- (efmp-408-u04-translate, translate, claude_crew) Rendered-page inspection was not run (the brief forbids a local build/dev server, and production does not carry these changes); G5 should inspect the rendered Urdu at 1280x900, 360x780 and A4 print.
- (efmp-408-u04-translate, translate, claude_crew) Banner `fig-U4-4` stays `prompt-only` in `specs/content/efmp-408/figures/unit-04.banner.md` for the illustrate job.
- (efmp-408-u04-translate, translate, claude_crew) G3 is still open and `translation_status` stays `draft`; the G4 tracker row carries the draft note, not a done mark.
- (efmp-408-u04-author-conflict5, fix, claude_crew) The merge was clean because origin/main had not touched `glossary.json` or `specs/content/efmp-408/tasks.md` since this branch's last merge, so no conflict resolution was needed; the branch keeps all 589 main glossary terms plus its 8, and every main Unit row plus Unit 4.
- (efmp-408-u04-author-conflict5, fix, claude_crew) Unit 4 is still English-only at `translation_status: draft` with G3/G5 open, and banner `fig-U4-4` remains `prompt-only` for the illustrate job.

## Response snapshot

Generated the Unit 4 banner raster with gemini2 through the one permitted script, inspected it (no
readable text anywhere, modest shalwar kameez and dupatta, Sindh government classroom, the leaf and
hand-lens experiment with a checklist and a portfolio board), placed it as a `<Figure>` in the English
and Urdu unit index, moved the banner manifest row to `placed`, refreshed G2 gate evidence, and passed
all 14 content gates.

## Outcome

- Impact: illustrate for EFMP-408 Unit 4 by claude_crew (attempt 1).
- Tests: `npm run check:content` passed all 14 gates; `measure-figure-text.mjs` and its `--ci-fonts` run both exit 0 on the six placed Unit 4 SVGs (no SVG was added or edited).
- Files: 15 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: placed the Unit 4 banner illustration `fig-U4-4` (gemini2, 1344x756 WebP, 138.7 KB) in `docs/semester-4/efmp-408/unit-04/index.mdx` and its Urdu mirror, set the `unit-04.banner.md` row to `placed`, and refreshed the Unit 4 G2 gate evidence and its tracker row.
- Decisions the team must respect: the banner is a raster, so the Urdu `<Figure>` reuses the same `.webp` with translated alt text (ADR-0029 point 6, generate-figures "Kind: illustration"); G3/G5 stay open and `translation_status` stays `draft`.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - All Unit 4 figures are now `placed`: six schematic SVGs (fig-U4-1, -2, -3, -5, -6, -7, with `.ur.svg` and dark twins) and the banner raster `fig-U4-4`.
  - `prepare-gate-evidence.mjs <course> <unit>` only prints the repoint line; the explicit form does not write the tracker row. Apply the printed row to `specs/content/efmp-408/tasks.md` yourself, then re-run the gates. The evidence must be prepared at the final commit, so prepare, commit, repoint and commit again.
  - The G2 input manifest is bound with the G3 input set and includes `static/img/figures/efmp-408/unit-04`, so any figure byte change re-opens G2.
  - G3 English review and G5 Urdu review remain open; the Urdu index banner alt is new and unverified by an independent reviewer.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: the `check:pipeline-gate` staleness finding recurred until the evidence was prepared at the final commit and the tracker row was repointed by hand; the script's explicit mode prints the row rather than writing it.
- Graders run and results (PASS/FAIL): `npm run check:content` PASS (14/14); `measure-figure-text.mjs` PASS; `--ci-fonts` PASS.
- Prompt variant (if applicable): crew brief v1 (this checkout, ADR-0029 gemini2 lane).
- Next experiment (smallest change to try): have `prepare-gate-evidence.mjs` write the tracker row in its explicit mode too, so the repoint step cannot be missed.
