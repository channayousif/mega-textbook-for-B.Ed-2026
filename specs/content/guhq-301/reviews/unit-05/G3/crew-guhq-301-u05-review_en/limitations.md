# GUHQ-301 Unit 5 G3 - Limitations and rendered-input identity

## Rendered input identity

- Deployed SHA (CI-built from main): **f761c87b6ce5d410cdff54e9e3a245afcb19e60d** (read from
  ~/deploy/deployed-sha).
- `git diff --quiet <deployed-sha> HEAD -- docs/semester-3/guhq-301/unit-05/
  static/img/figures/guhq-301/unit-05/` exits 0, so the live site IS this review's input. HEAD at
  review start = f761c87b6 (== origin/main); the branch had no prior commits.
- Render inspection ran against **https://textbook.com.pk** (production), never a local build or
  dev server, per the job brief. `scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-301 5
  --base https://textbook.com.pk --no-pdf`. No `npm run build`, no dev server, no Playwright e2e
  suite was run.

## render-review exits 1 on a tool limitation, not a content defect

- `render-inspect.mjs` section D builds geometry probe URLs as `<id>.svg` / `<id>.dark.svg` for
  every placed figure in the unit manifest. fig-U5-6 and fig-U5-7 are placed **.webp**
  illustrations, so those four probes 404 by construction -> 4 "variant not served" defects ->
  exit 1. (fig-U5-5 is the banner, tracked in the sidecar, not probed by section D.)
- Proof the assets are fine: section A (desktop) fetched every real src and reported
  notServed=0 / visibleBroken=0 on all four pages; direct HTTP returns **200** for all three .webp
  files and all eight .svg/.dark.svg variants (logs-20261130T092211Z/asset-http-check.txt). The
  incremental-scroll diagnostic loads every light figure at 360px (unloadedAfterScroll=0) and every
  wide table's last column is reachable by swipe with tabindex=0 + role=region + aria-label
  (lazy-load-diagnostic.txt).
- Same render-inspect limitation recorded for GUHQ-301 Units 1-4 and EFPG-402 Units 5/8. The real
  exit code (1) is recorded honestly; no asset was "repaired" and no false exit 0 was recorded. A
  future clean pass needs the inspector to probe the actual .webp src, or an owner ruling.
- All other render checks are clean: no skipped heading levels, no missing alt, no document
  overflow at 1280px or 360px, no A4 print clipping, tables are their own scroll containers, and all
  eight EN SVG variants pass text geometry in both font modes (measure-figure-text exit 0,
  --ci-fonts exit 0).

## Other limitations

- PDF print emission was skipped (--no-pdf per the brief); A4 print-media measurements were still
  taken (section C) and show no clipping.
- The reviewer is an agent (agent:qwen); this report is advisory. No G3 tick, no reviewer initials,
  no self-signature. Certification requires the protected signing host and owner-labelled
  qualification, which are not provisioned here.
- Exact model deployment version is unavailable; the model field records the crew pin and that
  limitation honestly.
- The supplied MCQ key sits in the same bounded section as the questions; independent derivations
  are recorded in assessment-solutions.md and matched 10/10.