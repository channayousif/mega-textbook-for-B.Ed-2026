---
id: 20261337
title: EFMP-407 Unit 7 figure redraw
stage: green
date: 2026-12-01
surface: agent
model: qwen-code
feature: 032-textbook-visuals
branch: crew/efmp-407-u07-refresh_figures
user: crew
command: crew efmp-407-u07-refresh_figures
labels: [qwen, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/efmp-407/unit-07/fig-U7-{1,2,3,4}{,.ur,.dark,.ur.dark}.svg
  - specs/content/efmp-407/tasks.md
  - specs/content/efmp-407/reviews/unit-07/G2/20261201T005432491Z-gates.json
  - specs/content/efmp-407/reviews/unit-07/G2/logs-20261201T005432491Z/
  - history/prompts/032-textbook-visuals/20261337-efmp-407-u07-refresh-figures.green.prompt.md
  - history/prompts/efmp-407/crew-efmp-407-u07-refresh_figures.misc.prompt.md
tests:
  - scripts/measure-figure-text.mjs (16 SVGs, normal and --ci-fonts, exit 0)
  - npm run check:svg-style
  - npm run figures:variants (8 dark variants written)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-407-u07-refresh_figures

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u07-refresh_figures`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Redraw the placed SVG schematics of EFMP-407 Unit 7 to the improved standard (Feature 032 phase D, D-2026-0097/0098; owner, 2026-11-23: "we can rewrite existing figures and diagrams to improved versions"). Read `.claude/skills/generate-figures/references/svg-authoring.md` (structure layers and ids, connectors, grid, flowchart shapes, the self-check) and `references/bilingual-figures.md`. For every `static/img/figures/efmp-407/unit-07/fig-*.svg` without `id="layer-nodes"`: redraw it as the same figure, keeping its file name, figure id, alt text, manifest row and meaning (a visual redraw, never a content change: no new facts, labels or arrows the text does not support). A complex picture (people, rooms, objects, dense pictograms) is not redrawn as SVG: leave it and say so in your handoff, since D-2026-0098 makes it a raster for the owner to schedule. Rebuild each Urdu twin from the new English drawing with the Urdu labels of the old `.ur.svg`, then `node scripts/mirror-figure-rtl.mjs <file.ur.svg>` (never a whole-drawing transform); number lines, charts and curves keep their left-to-right axes. Run `npm run figures:variants`, `node scripts/measure-figure-text.mjs <every changed svg>` and again with `--ci-fonts` until both exit 0, and `npm run check:svg-style`. Render every changed figure, English beside Urdu, with `scripts/heavy.sh` and read the images: every label visible (no text on a dark shape drawn ink on ink, nothing painted over by a later shape), nothing clipped, Urdu right to left. Commit, then `scripts/heavy.sh node scripts/prepare-gate-evidence.mjs EFMP-407 7` (repoint the G2 row) and `npm run check:content`. If the unit's latest G3 row is ⏳ or carries an agent report, append a ▢ G3 row: "figures redrawn (Feature 032); the review above predates it; needs a fresh G3 run". Do not edit topic MDX, assessments or any other unit.

Follow `.claude/skills/generate-figures/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-407 Unit 7 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-07/`.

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
- (efmp-407-u07-repair_en-r1-conflict1, fix, agy) Unit 7 G3 needs a fresh independent review: report f45bf9fe repeats the r1 findings that b02ba6e6e and a9c118a0a had already fixed.
- (efmp-407-u07-repair_en-r1-conflict1, fix, agy) The Urdu side has only index.mdx; the translate job must carry the "section 6.2 (Curriculum Reform), policy action 5" locator into the Urdu topic-01.
- (efmp-407-u07-repair_en-r1, repair_en, claude) Unit 7 G3 needs a fresh independent review: report f45bf9fe repeats the r1 findings that b02ba6e6e and a9c118a0a had already fixed.
- (efmp-407-u07-repair_en-r1, repair_en, claude) The Urdu side has only `index.mdx`; the translate job must carry the "section 6.2 (Curriculum Reform), policy action 5" locator into the Urdu topic-01.
- (efmp-407-u07-repair_en, repair_en, claude) G3 needs a fresh independent review of commits b02ba6e6e and a9c118a0a; the r1 report is now stale.

## Response snapshot

Redrew fig-U7-1 to fig-U7-4 (English) into the four-layer structure (layer-regions, layer-edges, layer-nodes, layer-labels) with named node/edge/label ids, source-to-destination connectors, the improved boilerplate tinted-panel classes and thicker strokes, preserving each figure's file name, figure id, alt text, manifest row and meaning. Unit 7 had NO prior `.ur.svg` twins (the Urdu mirror is only `index.mdx`), so all four Urdu twins were newly authored from the unit's Urdu register (UR index, `concepts/unit-07.md` Label UR, and sibling EFMP-407 Urdu units), then coordinate-mirrored for RTL. The vertical milestone timeline (fig-U7-1) keeps its top-to-bottom order in Urdu; the mirror moves the year column to the right (a vertical timeline has no left-to-right axis, so the brief's number-line clause does not apply). The two tables put the row-label column on the right in Urdu; the feedback diagram (fig-U7-3) flips its dashed return loop to the left. Derived the dark twins; rendered EN beside UR (light and dark) and read all images; refreshed G2 evidence and recorded a stale-G3 row.

## Outcome

- ✅ Impact: Unit 7 schematics meet the improved SVG standard (Feature 032 phase D); four Urdu twins now exist where none did before.
- 🧪 Tests: measure-figure-text (16 SVGs, both font modes) exit 0; check:svg-style pass; figures:variants wrote 8 dark; G2 evidence refreshed (8 draft gates pass); check:content run.
- 📁 Files: 16 SVGs (4 EN + 4 UR + 8 dark), tracker, G2 evidence JSON and logs, two PHRs.
- 🔁 Next prompts: fresh independent G3 run for Unit 7; G4/G5 to reconcile the newly authored Urdu figure labels.
- 🧠 Reflection: these four files had no svg-style-baseline entries, so the redraws stay violation-free (canvas 780, canonical EN/UR font stacks, in-scale font sizes and stroke widths) without touching the shared baseline. Because no old Urdu twins existed, the Urdu labels are authored proposals pending G5, not carried-over reviewed text.

## Handoff (for CEO and agents)

- Shipped / changed: four schematics redrawn, same figure ids, alt text, manifest rows and meaning; four Urdu twins newly authored (none existed before) with derived dark twins. fig-U7-5 (banner) is a placed raster (.webp), left untouched; no complex picture needed to be left as SVG. Redraws authored directly per the generate-figures skill fallback (no Codex invocation).
- Decisions the team must respect: svg-style-baseline.json was NOT edited; the redraws add no baseline entry. The topic MDX, assessments and figures manifest were not changed. fig-U7-1 is a vertical timeline, so its Urdu twin mirrors once (year column right, time still top to bottom), unlike a horizontal number line which stays LTR. Table row-label columns sit right in Urdu; fig-U7-3's dashed feedback loop flips left.
- Pending / next owner: fresh G3 (the latest Unit 7 G3 row is ⏳ CMY 2026-11-27 and predates the redraw; a ▢ stale-G3 row was appended). The four Urdu twins are newly authored from the unit's Urdu register and need G4/G5 reconciliation; "Jumani and Abbasi" is rendered جمانی اور عباسی and "B.Ed" بی ایڈ as proposals. The earlier repair_en handoffs (carry the NEP 2009 section 6.2 locator into Urdu topic-01; browser/print inspection) remain open and out of this job's scope.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the first composite renderer embedded four SVGs inline in one HTML document, so their `:root` token blocks collided (all resolve to the HTML root) and every quadrant rendered dark; fixed by rendering each SVG in its own document and compositing the raster PNGs as base64. The committed figures were always correct, since measure and the site load each SVG standalone.
- Graders run and results (PASS/FAIL): measure-figure-text PASS (both modes, 16 SVGs); check:svg-style PASS; figures:variants PASS; prepare-gate-evidence PASS (8 draft gates); check:content run.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
