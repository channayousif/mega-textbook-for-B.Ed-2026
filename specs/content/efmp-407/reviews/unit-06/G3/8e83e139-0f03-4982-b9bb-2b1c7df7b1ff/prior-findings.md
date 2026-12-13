# EFMP-407 Unit 6 - prior G3 findings re-checked

Prior report: `reviews/unit-06/G3/ebbc1750-23d0-4383-b305-07c7fb09db2a.json`
(disposition escalate, reviewer `agent:agy`, four findings F1-F4). This is the
second and last ADR-0019 cycle. The unit's topic, assessment and teacher-note
bytes are unchanged from that report's inputs; only `index.mdx` gained the
placed banner `fig-U6-7` and the figure sidecars changed. Each finding:

## F1 - incomplete excerpt binding (carried, advisory)

Re-checked `scripts/lib/review-evidence.mjs` `citedKeysFor` and the fresh
manifest. The two regexes still stop at the four-digit year, so
`al-nuaimi-2022-consumption` is derived as `al-nuaimi-2022` and never matches
the file name. The manifest still binds only `delmas-burbano-2011.md` and
`pakistan-halal-act-2016.md`; 18 Unit 6 excerpts (unep-green-economy,
emf-circular-economy, ilo-2018-greening, arabnews-2025-solar,
al-nuaimi-2022-consumption, un-sdg12, baloch-2019-plastic, mahmood-2019-labeling,
zulfiqar-2019-csr, secp-2009-csr, fafen-2026-csr, app-2026-senate,
ecchr-2020-rina, rina-statement, szmigin-2009-conscious, neeca-fan-label,
psqca-compulsory-list, fairtrade-minimum-price) are unbound. Unresolved: a
later edit to one of those excerpts would not invalidate this report. It is a
tooling gap for the orchestrator, not a content defect; the excerpts were read
from disk and the claims checked (see `source-verification.md`). Advisory.

## F2 - no rendered-page or print inspection (resolved)

Resolved. `git diff 7e160cd0dd2c63b32bb8f2b8e430e7be6ebd0f46 HEAD --` the unit
English dir and `static/img/figures/efmp-407/unit-06/` is empty, so the deployed
site is the reviewed input. Ran
`scripts/heavy.sh node scripts/render-inspect.mjs EFMP-407 6 --base https://textbook.com.pk --no-pdf`
plus a scroll-confirmation pass (`render-review.mjs`, `render-scroll-check.mjs`
in this folder). Desktop 1280x900: no heading jumps, no missing alt, no
unserved asset, no horizontal overflow. Narrow 360x780: no document overflow;
the three content tables are their own `tabindex=0` scroll regions with an
aria-label. A4 print: `clippedElems=0` on every page and the answers section
renders. SVG geometry: all six schematics clean. The single render-inspect flag
(`topic-01 fig-U6-2.svg natural=0x0`) is a lazy-load measurement artifact: the
asset is served HTTP 200 and byte-identical to the committed SVG, and the scroll
pass reports `visibleBroken=0` on all six pages.

## F3 - author/reviewer provenance (partly resolved)

The exact author conversation ID is still not recorded anywhere in the repo;
the authoring record names the job `efmp-407-u06-author` (author `claude`,
2026-11-07), which is the identity recorded here. This review's own identity is
`agent:claude`, run id `8e83e139-0f03-4982-b9bb-2b1c7df7b1ff`, model
`LongCat-2.5`. The prepared manifest was reproduced exactly from the committed
index (`logs/input-verification.txt`).

## F4 - independent blind solve (resolved)

Resolved in substance. Every MCQ, RRQ and ERQ was solved from the candidate
questions before reading `## Answers and marking guidance`; derived answers
matched the key on all 25 items (see `assessment-solutions.md`). A separate
host-run blind process remains a host choice, not a content defect.
