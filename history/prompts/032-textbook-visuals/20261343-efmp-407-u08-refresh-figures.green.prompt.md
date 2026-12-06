---
id: 20261343
title: EFMP-407 Unit 8 figure redraw
stage: green
date: 2026-12-01
surface: agent
model: qwen-code
feature: 032-textbook-visuals
branch: crew/efmp-407-u08-refresh_figures
user: crew
command: crew efmp-407-u08-refresh_figures
labels: [qwen, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/efmp-407/unit-08/fig-U8-{1,2,3,4}{,.ur,.dark,.ur.dark}.svg
  - specs/content/efmp-407/tasks.md
  - specs/content/efmp-407/reviews/unit-08/G2/20261201T043743417Z-gates.json
  - specs/content/efmp-407/reviews/unit-08/G2/logs-20261201T043743417Z/
  - history/prompts/032-textbook-visuals/20261343-efmp-407-u08-refresh-figures.green.prompt.md
  - history/prompts/efmp-407/crew-efmp-407-u08-refresh_figures.misc.prompt.md
tests:
  - scripts/measure-figure-text.mjs (16 SVGs, normal and --ci-fonts, exit 0)
  - npm run check:svg-style
  - npm run figures:variants (8 dark variants written)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-407-u08-refresh_figures

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u08-refresh_figures`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Redraw the placed SVG schematics of EFMP-407 Unit 8 to the improved standard (Feature 032 phase D, D-2026-0097/0098; owner, 2026-11-23: "we can rewrite existing figures and diagrams to improved versions"). Read `.claude/skills/generate-figures/references/svg-authoring.md` (structure layers and ids, connectors, grid, flowchart shapes, the self-check) and `references/bilingual-figures.md`. For every `static/img/figures/efmp-407/unit-08/fig-*.svg` without `id="layer-nodes"`: redraw it as the same figure, keeping its file name, figure id, alt text, manifest row and meaning (a visual redraw, never a content change: no new facts, labels or arrows the text does not support). A complex picture (people, rooms, objects, dense pictograms) is not redrawn as SVG: leave it and say so in your handoff, since D-2026-0098 makes it a raster for the owner to schedule. Rebuild each Urdu twin from the new English drawing with the Urdu labels of the old `.ur.svg`, then `node scripts/mirror-figure-rtl.mjs <file.ur.svg>` (never a whole-drawing transform); number lines, charts and curves keep their left-to-right axes. Run `npm run figures:variants`, `node scripts/measure-figure-text.mjs <every changed svg>` and again with `--ci-fonts` until both exit 0, and `npm run check:svg-style`. Render every changed figure, English beside Urdu, with `scripts/heavy.sh` and read the images: every label visible (no text on a dark shape drawn ink on ink, nothing painted over by a later shape), nothing clipped, Urdu right to left. Commit, then `scripts/heavy.sh node scripts/prepare-gate-evidence.mjs EFMP-407 8` (repoint the G2 row) and `npm run check:content`. If the unit's latest G3 row is ⏳ or carries an agent report, append a ▢ G3 row: "figures redrawn (Feature 032); the review above predates it; needs a fresh G3 run". Do not edit topic MDX, assessments or any other unit.

Follow `.claude/skills/generate-figures/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-407 Unit 8 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-08/`.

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
- (efmp-407-u08-flashcards, flashcards, qwen) Anchor institution and Learner agency were deliberately not carded: the mirror writes them only as the oblique مرکزی (لنگر) ادارے and the split اختیار اور پہل, so they need a G4 wording fix first; validateDeck allows 12 cards per topic, so they slot in as an 11th each.
- (efmp-407-u08-flashcards, flashcards, qwen) If a repair rewords a quoted sentence in Unit 8, mirror it into this deck: the SMC composition clause, the SIP benefits clause, the four reporting purposes, and the "enthusiasm fades within days" monitoring clause.
- (efmp-407-u08-flashcards, flashcards, qwen) Unit 8 G3/G5 stay open and uncertified (untouched by this job); at batch merge expect conflicts on `specs/content/efmp-407/tasks.md` and on `specs/studio/flashcards-needed.json` with the efmp-407/7 deck branch, where keeping both deletions is the fix.
- (efmp-407-u08-repair_en-r1-conflict1, fix, claude_crew) Unit 8 G3/G5 remain open and uncertified; the branch's advisory G3 row leaves G3 unticked.
- (efmp-407-u08-repair_en-r1-conflict1, fix, claude_crew) `specs/content/efmp-407/tasks.md` is the recurring collision point for parallel EFMP-407 unit jobs; expect further conflicts on the next merge.

## Response snapshot

Redrew fig-U8-1 to fig-U8-4 (English) into the four-layer structure (layer-regions, layer-edges, layer-nodes, layer-labels) with named node/edge/region/label ids, source-to-destination connectors, the improved boilerplate tinted-panel classes and 2.5 primary strokes, preserving each figure's file name, figure id, alt text (title/desc), manifest row and meaning. Unlike Unit 5, Unit 8 already had .ur.svg twins (translation_status draft, G4 prepared), so each Urdu twin was rebuilt from the new English drawing carrying the OLD .ur.svg Urdu labels verbatim, then coordinate-mirrored for RTL with scripts/mirror-figure-rtl.mjs (one pass; the cycle is not a horizontal number line). The two tables put the row-label column on the right in Urdu; the fig-U8-1 cycle runs counter-clockwise from the top; the fig-U8-3 partner boxes swap sides. fig-U8-3's hub-to-growers link was one-way in the old English drawing while its own alt text and manifest prompt say two-way for all five partners; the redraw makes all five links two-way (marker-start + marker-end), aligning the drawing with the text it already had. fig-U8-5 (banner) is a placed raster (.webp), left untouched; all four schematics are simple labelled shapes, so none needed to be deferred as a complex raster. Derived 8 dark twins; measured all 16 SVGs in normal and --ci-fonts modes (exit 0); check:svg-style passed with no new baseline entry; rendered every figure EN beside UR (light and dark) and read all images. Refreshed G2 evidence (8 draft gates pass), repointed the G2 row and appended a stale-G3 row.

## Outcome

- ✅ Impact: Unit 8 schematics meet the improved SVG standard (Feature 032 phase D); Urdu twins rebuilt from the carried-over labels with correct RTL reading order.
- 🧪 Tests: measure-figure-text (16 SVGs, both font modes) exit 0; check:svg-style pass; figures:variants wrote 8 dark; prepare-gate-evidence pass (8 draft gates); check:content run.
- 📁 Files: 16 SVGs (4 EN + 4 UR + 8 dark), tracker, G2 evidence JSON and logs, two PHRs.
- 🔁 Next prompts: fresh independent G3 run for Unit 8; G5 to re-review the rebuilt Urdu figure labels.
- 🧠 Reflection: these four files had no svg-style-baseline entries, so the redraws stay violation-free (canvas 780, canonical EN/UR font stacks, in-scale font sizes and stroke widths) without touching the shared baseline. fig-U8-2 uses 13px body for its five dense columns; fig-U8-4 uses 14px with three-line key-content cells and 96px rows so the Urdu Nastaliq wraps to matching line counts. The new Urdu twins use mirror-swapped anchors WITHOUT direction=rtl, superseding the old translation handoff's direction=rtl approach per bilingual-figures.md.

## Handoff (for CEO and agents)

- Shipped / changed: four schematics redrawn, same figure ids, alt text, manifest rows and meaning; Urdu twins rebuilt from the old .ur.svg labels with derived dark twins. fig-U8-5 (banner) is a placed raster left untouched; no complex picture needed to be left as SVG. Redraws authored directly per the generate-figures skill fallback (no Codex invocation).
- Decisions the team must respect: svg-style-baseline.json was NOT edited; the redraws add no baseline entry. The topic MDX, assessments and figures manifest were not changed. fig-U8-3's hub-to-growers connector is now two-way like the other four, matching the alt text and manifest prompt (the old one-way arrow was a defect flagged in the translation handoff). Urdu labels are carried verbatim from the prior .ur.svg, so G5 re-review is still owed.
- Pending / next owner: fresh G3 (the latest Unit 8 G3 row is ⏳ CMY 2026-11-27, predating the redraw; a ▢ stale-G3 row was appended). G4 is ▣ and G5 ▢; the four .ur.svg ARE wired into the UR topics (unlike Unit 5), so no G4 wiring is needed, but G5 must re-check the rebuilt labels and RTL geometry. The earlier repair_en and translation handoffs (browser/print inspection, narrow-view/A4) remain open and out of this job's scope.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the first English measure flagged fig-U8-2 header/body collisions (14px body and full header names too wide for five columns). Fixed by switching that table's body to 13px, using the old short headers (Task/Who/When/Resources/Success indicator) and rebalancing column widths; all 16 SVGs then measured clean in both modes. No Urdu spill: rows and per-cell line counts were sized for Nastaliq from the start.
- Graders run and results (PASS/FAIL): measure-figure-text PASS (both modes, 16 SVGs); check:svg-style PASS; figures:variants PASS; prepare-gate-evidence PASS (8 draft gates); check:content run.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
