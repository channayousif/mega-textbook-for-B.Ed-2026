# GUHQ-301 Unit 4 G3 - Limitations and rendered-input identity

## Rendered input identity

- Deployed SHA (CI-built from main): **a5f8204fa010252f3405d146454625832cd7503d** (read from
  ~/deploy/deployed-sha).
- `git diff --quiet <deployed-sha> HEAD -- docs/semester-3/guhq-301/unit-04/
  static/img/figures/guhq-301/unit-04/` exits 0, so the live site IS this review's input. HEAD at
  review start = f88c370fb (== origin/main).
- Render inspection ran against **https://textbook.com.pk** (production), never a local build or
  dev server, per the job brief. `scripts/render-inspect.mjs GUHQ-301 4 --base
  https://textbook.com.pk --no-pdf` via scripts/heavy.sh. No `npm run build`, no dev server, no
  Playwright e2e suite was run.

## render-review exits 1 on a tool limitation, not a content defect

- `render-inspect.mjs` section D builds geometry probe URLs as `<id>.svg` / `<id>.dark.svg` for
  EVERY placed figure. fig-U4-8/9/10 are placed **.webp** illustrations, so those probes 404 by
  construction -> 6 "variant not served" defects -> exit 1.
- Proof the assets are fine: section A (desktop) fetched every real src and reported
  notServed=0 / visibleBroken=0 on all five pages; direct HTTP HEAD returns **200** for all four
  .webp files and all twelve .svg/.dark.svg variants (logs-20261130T052231Z/asset-http-check.txt).
  The incremental-scroll diagnostic loads every figure at 360px (unloadedAfterScroll=0) and every
  wide table's last column is reachable by swipe (lazy-load-diagnostic.txt).
- This is the same render-inspect limitation recorded for GUHQ-301 Units 1-2 and EFPG-402 Units 5/8.
  The real exit code (1) is recorded honestly in the report; no asset was "repaired" and no false
  exit 0 was recorded. A future clean pass needs the inspector to probe the actual .webp src (and
  scroll before measuring), or an owner ruling.
- All other render checks are clean: no skipped heading levels, no missing alt, no document
  overflow at 1280px or 360px, no A4 print clipping, tables are their own scroll containers with
  tabindex=0 + role + aria-label, and all twelve EN SVG variants pass text geometry in both font
  modes (measure-figure-text exit 0, --ci-fonts exit 0).

## Other limitations

- PDF print emission was skipped (--no-pdf per the brief); A4 print-media measurements were still
  taken (section C) and show no clipping.
- The reviewer is an agent (agent:qwen); this report is advisory. No G3 tick, no reviewer initials,
  no self-signature, no tracker write. Certification requires the protected signing host and
  owner-labelled qualification, which are not provisioned here.
- Exact model deployment version is unavailable; the model field records the crew pin (qwen4-max)
  and that limitation honestly.
