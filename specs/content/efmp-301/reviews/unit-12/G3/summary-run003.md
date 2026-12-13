# EFMP-301 Unit 12 - G3 English review, run003 (second and final cycle)

Reviewer: `agent:claude-crew` (fresh session, model LongCat-2.5).
Report: `specs/content/efmp-301/reviews/unit-12/G3/agent-g3-efmp301-u12-run003.json`.
Disposition: **pass**, advisory only. All seven criteria pass; no unresolved blocking
or uncertain finding. Four carried advisories remain (three advisory, one recorded
provenance limitation).

## Rendered input identity

Reviewed commit `029228026` (this branch's HEAD at review time, now
`414c338ad`). Deployed SHA `24220b9f712e2afbe4452d1318596ae047cd16a2`.
`git diff --quiet 24220b9f HEAD -- docs/semester-1/efmp-301/unit-12/
static/img/figures/efmp-301/unit-12/` exits 0, so the live site is exactly this input.
Inspection ran `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-301 12 --base
https://textbook.com.pk --no-pdf` (Chromium 149, viewports 1280x900, 360x780 and A4
794 print; 12 page screenshots, 0 defects, 0 clipped elements). Two carried figure
findings were additionally checked with per-figure close-ups
(`figure-repair-shots.mjs`) and a glyph-level overprint audit
(`figure-overprint-audit.mjs`, default and `--ci-fonts`).

## Verdict on the carried findings

All 14 run001 findings and all 7 run002 findings were rechecked against the current
bytes; the full mapping is in `logs-claude-crew-run003/repair-recheck.md`. The two
findings that earlier cycles could not close are now closed:

- **run001 finding 3 / fig-U12-3 fifth-row overprint - resolved and visually
  verified.** The production render is clean; measured glyph boxes give 92.5px
  clearance between the column-2 and column-3 text in the fifth row, zero
  text-on-text overprints in the file, and the row text ends at y=405.2 against the
  panel's bottom edge at y=424.
- **run002-F1 / render inspection unavailable - resolved.** This run inspected the
  production build directly, so `accessibility` is no longer unverified.

`assessment` was independently re-derived: all 25 items solved blind before the key
was read, MCQ key `b,a,b,d,c,a,b,d,c,c` (a=2, b=3, c=3, d=2), topic spreads MCQ 4/3/3
and RRQ 3/4/3 matching content-spec.md:1405-1406, RRQ2 at Analyze, and every ERQ rubric
summing to 20 with an Analyze-or-higher row and no unstated word limit
(`logs-claude-crew-run003/blind-derivation.md`).

## Carried advisories (do not block a pass)

1. **fig-U12-1** - the dashed guidance-counseling link still ends at (270,360) without
   visibly joining the counseling box, and its label sits isolated at the lower-left
   rather than beside the link. The figure is legible and the meaning is recoverable
   from the caption and prose.
2. **Bare-URL Further Reading** link text (WHO, ERIC, UNESCO) on all three topics.
3. **Stale source label** - `sources/texts/seifert2009.md:132-133` still carries the
   pre-repair "device is not a model" wording; the support itself is correctly bound.
4. **Provenance limitation** (recorded, not open against this report) - the repair
   record states that no exact repair-session run ID was supplied; every content
   finding was verified against current bytes, so no criterion depends on it.

## Deterministic evidence

`npm run check:content` passes all 14 gates (`logs-claude-crew-run003/final-check-content.log`),
matching origin/main's clean baseline. The six mandatory commands, `check:concept-graph`,
`check:bloom-bands`, `check:source-floor`, `figures:variants:check`,
`measure-figure-text` (default and `--ci-fonts`), the overprint audits and
`render-review` all exit 0 with saved logs. Fresh G2 gate evidence was prepared and
the tracker's G2 row repointed. The report validates structurally; validation is not
academic certification.

G3 is not ticked, no reviewer initials were used, nothing was signed, and no unit
prose, Urdu file, figure, registry or publication state was changed. This report is
advisory under ADR-0019.
