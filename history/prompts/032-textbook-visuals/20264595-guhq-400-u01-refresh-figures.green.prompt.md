---
id: 20264595
title: GUHQ-400 Unit 1 figure redraw
stage: green
date: 2026-12-28
surface: agent
model: claude_crew
feature: 032-textbook-visuals
branch: crew/guhq-400-u01-refresh_figures
user: crew
command: crew guhq-400-u01-refresh_figures
labels: [claude_crew, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/guhq-400/unit-01/fig-U1-{1,3,5,8,9,11}{,.ur,.dark,.ur.dark}.svg
  - specs/content/guhq-400/tasks.md
  - specs/content/guhq-400/reviews/unit-01/G2/20261228T002338223Z-gates.json
  - specs/content/guhq-400/reviews/unit-01/G2/logs-20261228T002338223Z/
  - history/prompts/032-textbook-visuals/20264595-guhq-400-u01-refresh-figures.green.prompt.md
tests:
  - scripts/measure-figure-text.mjs (24 SVGs, normal and --ci-fonts, exit 0)
  - npm run check:svg-style
  - npm run figures:variants (12 dark variants written)
  - scripts/prepare-gate-evidence.mjs GUHQ-400 1 (8 draft gates pass)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job guhq-400-u01-refresh_figures

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-400-u01-refresh_figures`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Redraw the placed SVG schematics of GUHQ-400 Unit 1 to the improved standard (Feature 032 phase D, D-2026-0097/0098; owner, 2026-11-23: "we can rewrite existing figures and diagrams to improved versions"). Read `.claude/skills/generate-figures/references/svg-authoring.md` (structure layers and ids, connectors, grid, flowchart shapes, the self-check) and `references/bilingual-figures.md`. For every `static/img/figures/guhq-400/unit-01/fig-*.svg` without `id="layer-nodes"`: redraw it as the same figure, keeping its file name, figure id, alt text, manifest row and meaning (a visual redraw, never a content change: no new facts, labels or arrows the text does not support). A complex picture (people, rooms, objects, dense pictograms) is not redrawn as SVG: leave it and say so in your handoff, since D-2026-0098 makes it a raster for the owner to schedule. Rebuild each Urdu twin from the new English drawing with the Urdu labels of the old `.ur.svg`, then `node scripts/mirror-figure-rtl.mjs <file.ur.svg>` (never a whole-drawing transform); number lines, charts and curves keep their left-to-right axes. Run `npm run figures:variants`, `node scripts/measure-figure-text.mjs <every changed svg>` and again with `--ci-fonts` until both exit 0, and `npm run check:svg-style`. Render every changed figure, English beside Urdu, with `scripts/heavy.sh` and read the images: every label visible (no text on a dark shape drawn ink on ink, nothing painted over by a later shape), nothing clipped, Urdu right to left. Commit, then `scripts/heavy.sh node scripts/prepare-gate-evidence.mjs GUHQ-400 1` (repoint the G2 row) and `npm run check:content`. If the unit's latest G3 row is ⏳ or carries an agent report, append a ▢ G3 row: "figures redrawn (Feature 032); the review above predates it; needs a fresh G3 run". Do not edit topic MDX, assessments or any other unit.

Follow `.claude/skills/generate-figures/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-400 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-400/`, and `static/img/figures/guhq-400/unit-01/`.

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
- (guhq-400-u01-illustrate, illustrate, claude_crew) The Urdu mirror carried no illustration markers, so the six Urdu `<Figure>` elements were inserted after each classroom-situation paragraph with translated alt text; G4/G5 should not expect marker parity for `fig-U1-14` to `fig-U1-19`.
- (guhq-400-u01-illustrate, illustrate, claude_crew) `fig-U1-18`'s right-hand wall poster shows three decorative ruled lines, not readable text; it was accepted on inspection, so do not treat it as a text violation.
- (guhq-400-u01-illustrate, illustrate, claude_crew) The unit is still `translation_status: draft`; G3 and G5 were not touched.
- (guhq-400-u01-plan_illustrations, plan_illustrations, claude) The meaning of fig-U1-14 to fig-U1-19 depends on exact props: three cream blocks plus one blue at the right-hand end, two identical yellow cards, two short orange and two long white strips, and matching green cards. Check counts and colours before marking them `placed`, and reject any take with writing on a board, card or book.
- (guhq-400-u01-plan_illustrations, plan_illustrations, claude) Existing English prose has two oddities for G3, left unedited here: in Topic 1.1 a pupil calls the trainee Rashid "Miss", and in Topic 1.2 a boy sits in a class at a government girls' high school. The fig-U1-15 scene keeps the boy but its prompt says only "government high school".

## Response snapshot

Redrew the six GUHQ-400 Unit 1 table schematics that lacked `id="layer-nodes"` (fig-U1-1, fig-U1-3, fig-U1-5, fig-U1-8, fig-U1-9, fig-U1-11) into the improved standard: the published `:root` token block, the four layer groups (regions, edges, nodes, labels), every cell a named `node-*` group holding its own shape and text, `label-title`/`label-caption`/`label-wordmark` ids, 20px-grid geometry and the improved tinted-panel classes, with each figure's file name, figure id, `<desc>`/alt text, manifest row and meaning unchanged. Rebuilt each Urdu twin from the new English drawing, reusing the old `.ur.svg` Urdu labels verbatim (paired by index, since the new drawing keeps the old label order), then coordinate-mirrored it with `scripts/mirror-figure-rtl.mjs` (row-label column right, wordmark bottom-left) and ran `scripts/fix-urdu-label-direction.mjs`. Derived the dark twins with `npm run figures:variants`, measured all 24 SVGs in both font modes, ran `check:svg-style`, rendered every figure English beside Urdu in light and dark and read the images, then refreshed the G2 evidence and repointed the Unit 1 G2 row. The six non-table schematics (fig-U1-2, -4, -6, -7, -10, -12) already carry `id="layer-nodes"` and were left untouched per the brief's filter; the six raster illustrations (fig-U1-13 to fig-U1-19) are `.webp` and out of scope.

## Outcome

- ✅ Impact: the six Unit 1 table schematics meet the improved SVG standard (Feature 032 phase D); their Urdu twins are rebuilt and RTL-mirrored; G2 evidence refreshed.
- 🧪 Tests: measure-figure-text (24 SVGs, both font modes) exit 0; check:svg-style pass; figures:variants wrote 12 dark; prepare-gate-evidence 8 draft gates pass; check:content run.
- 📁 Files: 24 SVGs (6 EN + 6 UR + 12 dark), the Unit 1 G2 tracker row, the G2 evidence JSON and logs, this PHR.
- 🔁 Next prompts: fresh independent G3 run for Unit 1 (the G3 row is still ▢); G4/G5 to reconcile the Urdu figure labels.
- 🧠 Reflection: the brief's `id="layer-nodes"` filter selected exactly the six table figures, whose cells were drawn as region rects with the text in `layer-labels`; the other six schematics already carried the group. Reusing the old Urdu labels by index kept the translation work faithful and avoided inventing new Urdu.

## Handoff (for CEO and agents)

- Shipped / changed: six table schematics redrawn to the four-layer standard with named node groups; six Urdu twins rebuilt from the new English and coordinate-mirrored; twelve dark twins derived. No topic MDX, assessment, manifest row, alt text or meaning changed. The six non-table schematics and the six raster illustrations were left untouched.
- Checked (local / CI / live, or "not checked"): local only. measure-figure-text exit 0 in both font modes on all 24 SVGs; check:svg-style pass; figures:variants wrote 12 dark; prepare-gate-evidence wrote a clean 8-gate G2 run; check:content run. CI not run (no push, no PR). Live site not checked.
- Decisions the team must respect: `specs/content/svg-style-baseline.json` was NOT edited; the redraws add no baseline entry. The Urdu labels are the old `.ur.svg` labels carried over verbatim, including the pre-existing quirks (fig-U1-8's Urdu title still reads "ایک _source کے طور پر فعل + أَنْ کا جدول"; fig-U1-9's "Mood of the verb" still translates as "فعل کی وجہ"), which are G4/G5 matters, not this job's.
- Pending / next owner: fresh G3 for Unit 1 (the latest G3 row is ▢, not ⏳ and carries no agent report, so no stale-G3 row was appended). G4/G5 should reconcile the carried-over Urdu figure labels.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the first render pass showed a 3px cosmetic collision between the mirrored fig-U1-9 wordmark (bottom-left in Urdu) and the last row's panel; fixed by growing the viewBox height and moving the wordmark down, then re-deriving the dark twins and re-measuring.
- Graders run and results (PASS/FAIL): measure-figure-text PASS (both modes, 24 SVGs); check:svg-style PASS; figures:variants PASS; prepare-gate-evidence PASS (8 draft gates); check:content run.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
