# G3 review summary - EFMP-302 Unit 2, run 3 (fresh submission after the Feature 032 redraw)

Report: `agent-g3-efmp302-u2-run003.json` (validated, `node scripts/review-evidence.mjs validate`
exits 0). Supersedes `agent-g3-efmp302-u2-feat023-r2.json` and the desk report
`20261108T203238Z-g3-desk-7df34fb8.json`. Reviewer `agent:g3-reviewer`, model LongCat-2.5,
author run `commit:22f2498` (the Feature 032 redraw that re-opened this unit), fresh session
that did not author or translate this content. Advisory only: no signing, no registry change,
no tracker tick, no gate completion.

## Disposition: PASS

All seven criteria pass on the current bytes. The unit is a new submission, not a continuation
of the feature-023 cycles: `22f249823` redrew all eight schematics and rebuilt the Urdu twins,
which changed every SVG viewBox and therefore every figure carrier's reserved box.

## What this run verified

1. **Inputs.** The prepared manifest recomputes identically against the working tree (111
   bound paths) via the contract's own `inputManifest()`; no bound input is dirty.
   `skill_digest eccc4074…` and the `D-2026-0001` ruling digest both match. Deployed SHA
   `24220b9f` is byte-identical to HEAD for this unit's English directory and figure assets
   (`git diff --quiet` exits 0), and every served SVG's sha256 equals its committed bytes
   (`servedMismatch=0`), so production is the reviewed input.
2. **The cycle-2 blocking defect is repaired.** fig-U2-5's two failure-branch labels no longer
   collide: `was outweighed` sits at x=493 y=186 and `did not` / `follow` / `through` at
   x=683 y=186/204/222 in a 780x460 viewBox. Zero bbox overlap and zero shared ink in both EN
   variants. `measure-figure-text` exits 0 on all unit-02 SVGs, and again with `--ci-fonts`.
3. **Figure-internal geometry over the whole unit** (the check the G-2026-62 blind spot
   demands): 16 EN variants measured by rendered `getBBox` plus canvas pixel ink-intersection.
   `bboxOverlapPairsTotal 0`, `inkCollisionsTotal 0`, `wmTextOverlapsTotal 0`. A negative
   control over the known-bad `b8f8ffe` bytes, sha256-verified against `git show`, detects
   3/7/9 overlapping pairs with real ink collisions, so the instrument is sensitive.
4. **Rendered pages and print.** A production inspection at desktop 1280x900 and A4 print
   680x960 on all seven pages, with every figure forced eager and scrolled into view:
   0 defects, 0 clipped figures, 0 missing alt text, no skipped heading levels, no bare or
   vague link text. Narrow at 360/390/320px: 0 document overflow on all 21 page-viewport
   pairs, and all 32 scroll containers carry `tabindex=0 role=region` with an aria-label.
5. **Sources.** Every citation resolves; the four D-2026-0001 declarations are complete and
   each point of use carries a matching disclosure; the Rest attribution is bounded to what
   the source supports and the per-stage table is labelled the unit's own gloss; the four-step
   framework and NACTE gaps are declared rather than filled.
6. **Assessment.** All ten MCQs solved blind before reading the key; all ten match (1b, 2c,
   3b, 4b, 5c, 6c, 7a, 8c, 9b, 10b). Blueprint 10/10/5 holds, RRQ mark totals equal their
   required points, ERQ rubrics are consistent and the 10-of-20 cap is operable. U2-12
   Reflective Decision Making now has a direct summative item (ERQ 4), closing the cycle-1/2
   advisory.

## Criteria

| Criterion | Status |
|---|---|
| authority | pass |
| sources | pass |
| coverage | pass |
| assessment | pass |
| accessibility | pass |
| readability | pass |
| pedagogy | pass |

## Unresolved advisories carried forward

- **Platform, not this unit:** all eight EN schematic carriers declare `width`/`height` that
  no longer match the SVG viewBox, because `22f249823` changed every viewBox without touching
  the MDX. Measured effect on production is small (page CLS 0.0388 index / 0.0025 topics,
  inside the 0.1 budget; print and narrow clean), but it is a corpus-wide pattern (78 carrier
  mismatches across 6 courses) and no gate compares a carrier's declared dims with its asset's
  viewBox. Flagged for the owner.
- The social-media dilemma type has no dedicated summative item. Blueprint-compliant: the
  guide marks it as an example.
- `bebeau1999`'s full text is read and honestly bounded in `sources/unit-02.md`, but the bound
  excerpt at `sources/texts/bebeau1999.md` is still the OpenAlex record summary.

## Commands

Real logs under `logs-agent-g3-efmp302-u2-run003/`, all hashed in the evidence manifest:
`validate:content` 0, `check:depth-gate` 0, `check:figures` 0, `check:no-em-dash` 0,
`check:no-answer-keys` 0, `check:docs-sync` 0, `render-review` 0, `render-inspect` 1 (two
lazy-load false positives, see below), `measure-figure-text` 0, `measure-figure-text-ci-fonts`
0, `figure-text-overlap` 0, `page-inspect-narrow` 0, `page-inspect-print` 0,
`page-inspect-cls` 0, `check:content` 0, `build:content-status` 0. Evidence: 74 files.

## Two limitations, recorded honestly

1. `scripts/render-inspect.mjs` exits 1 on this unit for two "visible image did not load"
   defects (fig-U2-2, fig-U2-4). Both are a tool artifact: the images sit below the fold with
   `loading="lazy"`, so at `networkidle` Chromium has not fetched them and `naturalWidth` is
   legitimately 0. The script does not scroll. The assets are served (its own `notServed` check
   reports 0), both load on scroll, and the run's `render-review` command is the eager driver
   that measures the real intrinsic size.
2. This reviewer session cannot view raster images directly. Visual inspection was performed
   by real-browser DOM geometry, canvas pixel ink-intersection and served-byte hashing over the
   production build, and every page and figure render is saved for human verification.
