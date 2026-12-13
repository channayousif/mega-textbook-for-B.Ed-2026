# GICP-400 Unit 6 - prior G3 findings re-checked

Prior report: `reviews/unit-06/G3/fcfc9788-9bcf-40ed-8d5e-73e82260e6d1.json`
(disposition escalate, reviewer `agent:agy`, four findings). This is the second
and last ADR-0019 cycle. The unit's prose is unchanged from that report's
inputs; only `index.mdx` gained the placed banner `fig-U6-5` and the figure
sidecars changed. Each finding:

## F1 - no narrow-screen or A4 render inspection (resolved)

Resolved. `git diff --quiet 74233ba533ac6e68d5d5240a7cb154158864d294 HEAD --`
the unit English directory and `static/img/figures/gicp-400/unit-06/` exits 0,
so the deployed site is the reviewed input. Ran
`scripts/heavy.sh node scripts/render-inspect.mjs GICP-400 6 --base https://textbook.com.pk --no-pdf`
plus two supplementary probes (`render-probe.mjs`, `render-probe-360.mjs` in
this folder). Desktop 1280x900: no heading jumps, no missing alt, no unserved
asset, no horizontal overflow. Narrow 360x780: no document overflow; every
content table and the banner figure is its own `tabindex=0`, `role=region`
scroll container with an aria-label. A4 print: `clippedElems=0` on every page
and the answers heading renders. SVG geometry: all eight EN schematics clean.
The single render-inspect flag (`topic-01 fig-U6-2.svg natural=0x0`) is a
lazy-load timing artifact: the image sits at 5594px against a 900px viewport,
and after scrolling it reports `complete=true` with natural width 268. The
production bytes of all nine figure assets are SHA-256 identical to the
committed files.

## F2 - sources unverified from the bundle (resolved in substance)

Resolved in substance. The primary texts were retrieved and read directly (see
`source-verification.md`): the Constitution chapters, the Eighteenth and
Nineteenth Amendment Acts, the Twenty-fifth Amendment Bill as passed by the
Senate, Hussain and Kokab (2012), the LUMS case note and the FAFEN factsheet.
Every taught claim checked matches the retrieved text. Hamid Khan is declared
under `## Unverifiable sources` and no taught claim rests on it. The official
Twenty-fifth Amendment Act PDF remains unretrieved; its substantive content is
verified from the Senate bill, and the unit discloses that the Act number and
date come from the transcription's notes. Carried as an advisory, not an
unresolved uncertainty.

## F3 - author run identity reconstructed (resolved for this run)

Resolved for this run. The authoring job is `crew/gicp-400-u06-author` (commit
`c1ab4c6ab235990e4a44e21251e261d96234b161`), recorded here as
`crew-job:gicp-400-u06-author`. This review's own identity is
`agent:claude-crew`, run `crew-gicp-400-u06-review_en-r1`, model `LongCat-2.5`.
The manifest was prepared locally over a clean tree and recomputed with no
missing, extra or changed file (`logs/input-verification.txt`, 97 inputs). The
identity is reconstructed from the committed job, not independently attested.

## F4 - bind sources and use an authorised browser host (partly resolved)

Render evidence now exists (F1). The source-binding tooling gap remains:
`citedKeysFor` truncates hyphenated keys at the year, so the
`hussain-kokab-2012-18th`, `sahsol-nadeem-ahmed` and `fafen-2018-kp-fata` notes
are outside the prepared manifest. The notes were read from the course tree and
the underlying texts were retrieved directly, so a later edit to those notes
alone would not invalidate this report. Carried as an advisory for the
orchestrator.
