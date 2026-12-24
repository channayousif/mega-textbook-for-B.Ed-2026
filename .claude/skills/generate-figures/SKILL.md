---
name: generate-figures
description: >-
  Render a unit's Spec 008 figure prompt-markers into committed, accessible, lazy-loaded images
  that show on the page in both locales (Spec 009). For each `{/* FIGURE[...] */}` marker:
  classify it as a schematic (self-contained SVG) or an illustration (a complete prompt-only row
  for the crew's `illustrate` job, ADR-0029/ADR-0036). For schematics, Codex is the PRIMARY SVG author and Claude is
  the secondary fallback (invoked only when Codex is unavailable). Optimise and place each SVG
  figure, replace its marker with a `<Figure>` element, mirror it into the Urdu topic file with a
  translated-label `.ur.svg`, and move its manifest row through `prompt-only → generated →
  placed`. Leave each raster marker and row ready for the `illustrate` job, and run the gate set. Use when asked
  to "generate figures", "render the figure markers", "create the images for <course> unit N",
  "turn the figure prompts into images", or to bring a unit's figures up to the Spec 009 rendered
  state.
---

# generate-figures

Raster producers, quotas and the gflow route are shared with the other media kinds: see the
**media-studio** skill. This skill keeps the figure steps.

Process one unit's `{/* FIGURE[fig-U<n>-<seq>]: <prompt>; alt: <alt> */}` comment markers - planned
by `author-unit` (Spec 008) and tracked in `specs/content/<course>/figures/unit-NN.md` at
`Status: prompt-only` - into rendered SVG schematics or complete raster briefs for the `illustrate` job:

- For a schematic: a committed SVG under `static/img/figures/<course-lowercase>/unit-NN/`, the
  marker replaced by `<Figure>`, the translated Urdu SVG and a `Status: placed` manifest row.
  **Codex authors the SVG first; Claude falls back to direct authoring only when Codex is
  unavailable** (see `references/svg-codex-handoff.md`).
- For an illustration: a complete brief (prompt, alt, aspect, target path) while the marker and
  `Status: prompt-only` row remain unchanged; `scripts/generate-illustration.mjs` produces it in the
  `illustrate` job (agy, then gflow, then Codex; see Step 3 and the media-studio skill).

**One skill, no sub-agent for authoring.** The classify → prepare handoff → invoke Codex
(fallback: Claude authors directly) → place SVG → mirror SVG → flip SVG status → run-gates loop
stays in the main session. Raster generation is the separate `illustrate` job (ADR-0029/ADR-0036),
not a Claude sub-agent task.

**Boundary.** `author-unit` writes the markers + a `prompt-only` manifest and stops there. This
skill renders them. This is the "later, out-of-scope image pass" the Spec 008
`figures-manifest.md` Lifecycle note reserved. Do **not** author or restructure unit prose here.

**Inputs you need before starting**

- `course_code` and `unit_no` (e.g. EFMP-302, Unit 1).
- The unit's `docs/semester-N/<course>/unit-NN/topic-*.mdx` with `{/* FIGURE[...] */}` markers,
  and its manifest `specs/content/<course-lowercase>/figures/unit-NN.md` (all rows `prompt-only`,
  or a mix if rendering incrementally).
- References: `references/svg-authoring.md` (the diagram archetypes + the SVG boilerplate),
  `references/svg-codex-handoff.md` (Codex-primary schematic authoring + Claude fallback),
  `references/raster-codex-handoff.md` (Codex as one raster producer, used through generate-illustration.mjs),
  `references/placement.md` (marker → `<Figure>` + the manifest v2 row + the Status lifecycle),
  `references/bilingual-figures.md` (`.ur.svg` + the UR mirror + draft-vs-reviewed gate posture).
- Contracts: `specs/009-figure-rendering/contracts/figure-manifest-v2.md` and
  `specs/009-figure-rendering/contracts/figure-component.md`.

**Out of scope**: changing unit prose, headings, activities or assessment items; adding new
figure markers (that is `author-unit`); `srcset`/`<picture>`/a lightbox/an image CDN; rendering
figures for a unit that has no per-topic markers yet.

---

## Step 1 - Read the markers, classify each figure

1. List every `{/* FIGURE[...] */}` marker across the unit's `topic-*.mdx`. For each, record:
   `id`, the carrier `topic-NN.mdx` and its `topic_label`, the `prompt` (verbatim,
   whitespace-normalised), the `alt` (verbatim, whitespace-normalised).
2. Cross-check against `specs/content/<course-lowercase>/figures/unit-NN.md` - the marker-id set
   and the manifest-id set MUST already match both ways. If they don't, stop: the manifest is an
   `author-unit` artefact; fixing it is a G1/Spec 008 action, not this skill's job.
3. **Classify the `Kind` archetype for each figure**:

<!-- BEGIN GENERATED figure-kinds -->
`table`, `concept-map`, `flowchart`, `timeline`, `diagram`, `illustration`
<!-- END GENERATED figure-kinds -->

   (Spec 012;
   `references/svg-authoring.md` §"Diagram or illustration"). The content-spec `**Figure plan**`
   usually already names it - carry that through unless it is plainly wrong.
   **Simple or complex (owner ruling D-2026-0098, 2026-11-23).** Simple diagrams are SVG: boxes,
   arrows, tables, timelines, cycles, axes and charts, where every mark is a labelled shape. A
   *complex* diagram is a raster `illustration` with a proper description: a scene or picture
   (people, rooms, objects, a spotlight on a pupil), dense pictograms, or anything whose Urdu
   version would need its drawing, not just its labels, re-laid out (EFMP-301 fig-U4-1 is the
   reference case: its stick figures and beams broke when mirrored). The raster carries no
   readable text, so one `.webp` serves both locales; the meaning goes into the alt text and the
   caption in each language, which must name every element and relation a reader needs. When
   unsure, ask: "would a hand-drawn version of this need an artist?" If yes, it is complex.
   - **Schematics** (hand-authored SVG): `table` (comparison / matrix), `concept-map`
     (node-and-arrow web of related ideas), `flowchart` (decision / process flow), `timeline`
     (ordered sequence along time), `diagram` (any other schematic - triangle / Venn / cycle /
     quadrant / annotated cross-section / a two-panel contrast). Anything whose meaning is
     **shape + label**.
   - `illustration` - a scene that needs pictorial depth: people, a classroom, a place, a
     photograph-like image. Rare in a textbook figure set.
   - **A map of a real country or region is never drawn or generated (ADR-0033).** Build it from
     Natural Earth (Pakistan point-of-view layers) with a committed script under
     `ops/figure-sources/<course>/`. Check it against the Survey of Pakistan map, put a `Source:`
     note in the row's Prompt cell, and open the PR as a draft for owner sign-off. A photo or
     document of a real place or person may be reused from PD, CC0 or CC BY sources, with
     author, licence and URL in the row. `npm run check:map-sources` rejects an unsourced map row.
   - A prompt that says "clean flat vector" is a schematic, even if it depicts a scene
     (e.g. a two-panel "industrial vs inquiry" classroom drawn as flat labelled panels →
     `diagram`).
   - Spec 012 / Constitution III.10: the unit needs **≥ 1 `concept-map` / `flowchart` /
     `timeline`**. If the plan has none, that is an `author-unit` gap - stop and flag it.
4. Read `specs/content/<course-lowercase>/figures/unit-NN.brief.md` if it exists - it lists
   illustration figures whose rasters the owner was asked to drop into `figures/.staging/`.

## Step 2 - Schematics: Codex authors the SVG, Claude falls back

Per `references/svg-codex-handoff.md`: **Codex is the primary author** of every schematic figure
(`Kind` ∈ `{table, concept-map, flowchart, timeline, diagram}`); **Claude is the secondary
fallback** and authors directly only when Codex is unavailable. The post-authoring (optimise,
place, mirror, gates) is identical either way.

### 2a - Primary: invoke Codex

For each schematic figure, build a self-contained prompt (see
`references/svg-codex-handoff.md` §"Claude's responsibility (handoff preparation)") and run:

```
codex exec "<prompt>" 2>&1
```

The prompt gives Codex the figure identity, the marker prompt + alt, the hard rules, and the
instruction to read `references/svg-authoring.md` first and write the SVG to the exact target
path `static/img/figures/<course-lowercase>/unit-NN/<figId>.svg`.

Codex reports the file size on success. Leave the marker in place, `Src` blank and
`Status: prompt-only` for now.

### 2b - Fallback: Claude authors directly

When Codex is unavailable, author the SVG yourself. Detect unavailability when: `codex` is not on
PATH, `codex exec` exits non-zero, or the call times out. Log "Codex unavailable, falling back
to direct authoring" and proceed.

Per `references/svg-authoring.md`, for each schematic figure:

1. Pick the closest archetype; lay out the shapes and labels to match the marker `prompt`, on
   the 20px grid, in the four layer groups with named nodes (`node-*`) and connectors
   (`edge-<from>-<to>`, drawn source to destination) - see "Structure" and "Connectors" in
   `references/svg-authoring.md`.
2. Use the boilerplate: `viewBox`, `role="img"`, `<title>` = the alt's first clause, `<desc>` =
   the full alt, an inline `<style>` opening with the published `:root` token block pasted
   verbatim, then `var(--token)` everywhere, a system-font `font-family` stack, and one
   `aria-hidden` wordmark. Write the **light** file only - the dark twin is derived by
   `npm run figures:variants`, never authored. **No** external font, **no** external image,
   **no** raster `<image>`. Meaning via shape + label, never colour alone.
3. Write it to `static/img/figures/<course-lowercase>/unit-NN/<figId>.svg`.

### 2c - Post-authoring (shared)

After the SVG exists at the target path (Codex or Claude), for each figure:

1. Optimise + budget-check:
   ```
   npm run optimize:figure -- --svg static/img/figures/<course>/unit-NN/<figId>.svg \
     static/img/figures/<course>/unit-NN/<figId>.svg
   ```
   It strips comments/whitespace and **hard-fails if the result is > 20 KB**. If it fails,
   simplify the SVG (fewer nodes, shorter labels) - do not raise the budget.
2. Measure the text geometry (mandatory; see `references/svg-authoring.md` §"Fit and spacing"):
   ```
   flock /tmp/mega-book-heavy.lock node scripts/measure-figure-text.mjs static/img/figures/<course>/unit-NN/<figId>.svg
   ```
   It must exit 0: no text over other text, out of its panel, past the viewBox or over the
   wordmark. On failure re-wrap the label or grow the row, never shrink below 12px, and measure
   again. Do the same for the `.ur.svg` after Step 5. The dark twin shares the geometry, so
   `npm run figures:variants` comes after a clean measure.
3. Self-check: every label legible on both themes; the `<title>` present; no colour-only
   distinction (a relationship the figure encodes MUST also be carried by shape, label or dash
   pattern - Constitution Art. III.8); labels in the unit's plain register; no em dash in
   `<text>`.

## Step 3 - Illustrations: hand them to the `illustrate` job

In a schematic (`figures`) run, for each `Kind: illustration` figure:

1. Do not generate, edit or place the raster in this run. Since ADR-0029 the crew's separate
   `illustrate` job produces it (Gemini via `scripts/generate-illustration.mjs`, Codex as the
   alternative producer under `references/raster-codex-handoff.md`). The planner queues that job
   from any `prompt-only` illustration row, including the unit banner in `unit-NN.banner.md`.
2. Verify that the marker and manifest contain the exact figure ID, topic, complete generation
   prompt and accessible alt text, plus an aspect hint and the target `.webp` path.
3. Leave the marker in the topic file and keep `Status: prompt-only`.

In an `illustrate` run: run `scripts/heavy.sh node scripts/generate-illustration.mjs <course> <unit>`
(and `--banner` for the banner sidecar). It picks the producer itself (D-2026-0085, as amended by D-2026-0094 and
D-2026-0105): the Gemini app first, then the other registered producers in the order the media-studio
skill lists, recording any producer whose quota runs out
(`~/.cache/mega-book/image-quota.json`) and exiting 3 only when none is left. Never call an image
tool directly. It generates, optimises to WebP and moves each row to `generated`. Then read every image yourself and regenerate (`--id <fig>`) any that shows text,
wrong dress or setting, or does not teach the row's point. Place each accepted image with Step 4's
`<Figure>` pattern in the English topic file and its Urdu mirror, and set the row to `placed`.

## Step 4 - Place schematics: marker → `<Figure>`, manifest row → v2

Per `references/placement.md`, for each schematic asset authored in this Claude run:

1. In the EN `topic-NN.mdx`, **replace** the whole `{/* FIGURE[id]: … */}` comment, at the same
   position, with a single line:
   ```mdx
   <Figure id="<id>" src="/img/figures/<course-lowercase>/unit-NN/<figId>.<ext>" alt="<the marker's alt, verbatim, whitespace-normalised>" />
   ```
   The comment is **not** kept. `<Figure>` is registered globally - no import line needed.
2. Rewrite the manifest to the v2/v3 columns if it is still v1:
   `| Figure ID | Topic | Kind | Prompt | Alt text | Src | Status |`. For this figure's row set
   `Kind` (one of `table` \| `concept-map` \| `flowchart` \| `timeline` \| `diagram`), `Src`
   (`/img/figures/…`), and `Status: placed`. `Prompt` and
   `Alt text` stay verbatim from the marker. A figure whose asset does not yet exist stays
   `prompt-only` (`Src` blank; `Kind` blank or its planned archetype).
3. Update the manifest's header prose to point at
   `specs/009-figure-rendering/contracts/figure-manifest-v2.md`.

## Step 5 - Mirror into Urdu

Per `references/bilingual-figures.md`:

- **Any schematic `Kind`** (`table` / `concept-map` / `flowchart` / `timeline` / `diagram`) -
  copy `<figId>.svg` → `<figId>.ur.svg`; translate every **visible** label to Urdu; set
  `text-anchor` / `direction: rtl` for the Urdu text; use the Nastaliq-first font stack.
  Optimise it (`--svg`, ≤ 20 KB). In the UR `topic-NN.mdx`, replace the marker with
  `<Figure id="<id>" src="/img/figures/<course>/unit-NN/<figId>.ur.svg" alt="<Urdu alt>" />`.
- `Kind: illustration` - the `illustrate` job reuses the one `<figId>.webp` and places the Urdu
  `<Figure>` with translated alt text. A schematic run leaves its marker untouched.
- **Gate posture**: if the EN `index.mdx` is `translation_status: reviewed`, the `.ur.svg` and the
  UR `<Figure>` are gate-enforced. If it is `draft` (a skeleton-stub UR mirror), author and wire
  them anyway - it is not gate-blocked, matching Spec 008's UR marker-ID parity posture.

## Step 6 - Run the gates, then build

Run, and fix every finding before reporting done:

<!-- BEGIN GENERATED gate-commands -->
```bash
# after every edit (fast)
npm run check:content

# before opening a PR (adds check:add-course, tests and a full build)
npm run check:all
```

`check:content` runs, in order: `validate:content` -> `check:pipeline-gate` -> `check:depth-gate` -> `check:figures` -> `check:svg-style` -> `check:no-em-dash` -> `check:no-answer-keys` -> `check:concept-graph` -> `check:bloom-bands` -> `check:source-floor` -> `check:licence` -> `licence:map:check` -> `check:content-status` -> `check:docs-sync`.
<!-- END GENERATED gate-commands -->

Then a full build to confirm the pages render:

```
npm run build
```

`check:figures` for a unit still entirely at `prompt-only` takes the exact Spec 008 code path -
a regression there means the placement/manifest edit is wrong, not the gate. A green
`check:figures` is **structural** (carrier present, asset exists, `Kind` in enum, ids consistent);
whether the diagram actually communicates the concept and whether the Urdu labels read well is
the human Content gate.

## Incremental rendering

A unit may hold a mix of statuses - render `fig-U1-1` and `fig-U1-3` now, leave `fig-U1-2` at
`prompt-only` until its raster arrives. The gate accepts the mix. A row must never silently
regress from `placed`.
