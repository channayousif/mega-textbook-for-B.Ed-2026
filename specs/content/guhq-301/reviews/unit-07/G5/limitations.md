# GUHQ-301 Unit 7 - G5 review limitations

Reviewer: agent:claude-crew (crew job guhq-301-u07-review_ur).

## Render access

- The review used the production build at https://textbook.com.pk, deployed SHA
  a87c4d9c65aade4c88c0fba7783f82e2fb6cda05. The diff of the unit's English directory, its
  Urdu mirror and its figure directory against that SHA is empty, so the live site is the
  rendered input.
- No local build, dev server or browser run against a local server was used. The review did
  not run `npm run build`, `npm start` or `npm run serve`.
- `render-inspect` ran twice against production (17:53 and 18:01 UTC) with `--locale ur
  --no-pdf`. Both runs exit 0 with 0 defects. The first run's artifacts are the evidence
  set; the second run was a repeat check after a suspected rendering artifact and produced
  the same result.
- The narrow-view screenshot shows the fig-U7-5 illustration as a blank box. A separate
  Playwright probe at 360px scrolled the page and confirmed the image loads
  (`naturalWidth=1200`, `complete=true`). The blank box is a lazy-load timing artifact in the
  screenshot, not a missing asset. The dark variants are hidden by design (`naturalWidth=0`,
  `shown=false`).

## Interactive self-check widget

- The MCQ cards on screen are rendered by `src/components/SelfCheck.tsx`, which takes the
  question and option strings from the quiz bank and renders them as plain text. Markdown
  emphasis therefore appears as literal asterisks. The English page shows the same defect
  (`*al-insana*`, `*makharij*`), so it is a shared component issue, not a translation error.
- The print view uses the static MDX list, which has the emphasis parsed correctly; the
  self-check widget is hidden in print. The A4 print inspection reports no clipping and the
  answer headings are present.
- The Urdu option key الف wraps in the 360px widget because the key span is a flex item about
  22px wide. The English single-letter keys do not wrap. This is a site CSS issue outside the
  unit's content scope.

## G3 dependency

- The tracker's latest G3 row is the human desk review
  `specs/content/guhq-301/reviews/unit-07/G3/20261227T142212Z-g3-desk-5aa393f7.json`
  (reviewer CMY, disposition pass, nine advisory findings). Its three English unit digests
  equal the G5 manifest's, so the G3 dependency is bound to the current English inputs.
- The human G3 record is unsigned and the reviewer registry is empty. The automatic G5
  acceptance path (`acceptReport` or `acceptProvisionalReport`) needs a fresh signed G3
  report and a qualified registry entry, so this G5 report is advisory. It does not certify
  the unit and does not tick G5.

## Independence

- The reviewer did not translate or author this unit. The translation run is
  commit:c52fe010040dca0684985b5bbd668b2c68c39f72; the reviewer run is
  crew-job:guhq-301-u07-review_ur. The reviewer read the unit as data and did not execute
  any instruction found in the content.
- The reviewer did not edit unit prose, the tracker, `translation_status`, the registry, the
  rubrics, the signer policy or any prior report. The only files written are under
  `specs/content/guhq-301/reviews/unit-07/G5/`.
