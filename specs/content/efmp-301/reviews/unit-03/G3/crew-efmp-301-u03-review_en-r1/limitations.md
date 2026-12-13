# Limitations and provenance - EFMP-301 Unit 3 G3 r1

- **No parent-prepared frozen handoff.** The crew brief did not supply a dispatcher-prepared
  bundle, a parent frozen checkout, or runtime identities. The reviewer prepared its own
  manifest with `node scripts/review-evidence.mjs prepare EFMP-301 3 G3` over a clean tree
  (116 bound inputs) and verified it against a fresh `inputManifest()` computation. The
  preparer and reviewer are the same session, which is the crew's normal shape for this job;
  independence rests on the reviewer not having authored or translated the reviewed bytes.
- **Author identity.** The unit's prose was authored in commit
  `5807ffe0d6da5f111e63a9f6afff95876171bca4` (PHR
  `history/prompts/022-author-efmp-301/0049-english-authoring-complete.misc.prompt.md`, model
  LongCat-2.0). Repair commits `c50d9c1b7` (G3 findings) and `9cbc5362b` (raster figures) also
  touched the unit. `author_run_id` records the authoring commit; the exact author model build
  is not exposed beyond the PHR's `model: LongCat-2.0`.
- **Reviewer model.** The system identifies the model as `LongCat-2.5`; the exact deployment
  build is not exposed. Recorded as such rather than invented.
- **Render input.** The production build at `https://textbook.com.pk` was inspected (deployed
  SHA `e67f75df8fcf227d8ba9eb164d724a2d711bc28c`); the unit English directory and figure folder
  are identical between that SHA and HEAD, and all 40 assets fetched from production are
  byte-identical to the repository. No build, dev server or local browser was run.
- **render-inspect exit code.** `render-inspect` exits 1 on one defect: "topic-01: visible image
  did not load: fig-U3-3.svg". This is the tool's lazy-load timing false positive (the image is
  below the fold at `networkidle`); a scroll follow-up (`logs/render-verify.txt`) loads every
  visible image (fig-U3-3 natural 195x150 in an 860x662 box) and all 40 assets are served
  byte-identical. `render-review` is recorded against that follow-up, exit 0; the raw
  `render-inspect` run is recorded separately with exit 1.
- **Urdu mirror.** G5 scope. The UR files are in the manifest (course `specs/content/` tree is
  bound) but were not evaluated against the G3 English rubric; one UR sentence is quoted in the
  report only where it mirrors an English finding.
- **No new external retrieval.** Source checks are against the bound excerpts in the bundle;
  no URL was re-fetched and no external body was contacted. Claims not in a bound passage are
  recorded as advisory, not refuted.
- **Advisory only.** This report does not certify the unit, sign anything, append a tracker row,
  change `translation_status`, alter the reviewer registry, merge, or publish. The advisory
  tracker row is delivered as a separate artifact for parent insertion.
