# Limitations and tool failures - GUHQ-301 Unit 2 G3

## render-review exit 1 is a tool limitation, not a content defect

`scripts/render-inspect.mjs GUHQ-301 2 --base https://textbook.com.pk --no-pdf` exited 1
with 9 defects. All nine are inspector limitations, verified against the live site:

1. Eight "variant light/.dark not served" defects for fig-U2-10..13. These four figures are
   placed `.webp` illustrations, but the inspector's SVG-geometry pass probes
   `<id>.svg` / `<id>.dark.svg` URLs, which 404 by construction. Direct HTTP checks return
   200 for all four `.webp` files (and the banner fig-U2-9.webp), and the desktop pass loaded
   every one at natural=1376x768, shown=true, notServed=0. See
   `logs-20261130T042153Z/render-review.txt` and the asset HTTP checks in source-checks.md.
2. One "visible image did not load" for fig-U2-6.svg on topic-03. The desktop pass reads
   naturalWidth without scrolling; fig-U2-6 sits at offsetTop ~4845px, below Chromium's
   lazy-load threshold. `logs-20261130T042153Z/lazy-load-diagnostic.txt` shows it loads after
   a scroll pass (natural=254x150, complete=true), and HTTP returns 200 for the SVG and its
   dark twin. notServed=0.

This matches the known render-inspect WebP/lazy-load limitation recorded for EFPG-402 Units 5
and 8. The rendered evidence is otherwise clean: no skipped heading levels, no missing alt,
no document horizontal overflow at 360px, no print clipping at A4 794px, all figures fit in
print, and the answer section appears only on unit-assessment. The wide content tables are
their own scroll containers (tabindex=0, role=region, aria-label "Scrollable table..."); the
diagnostic set table.scrollLeft=scrollWidth on the widest topic-04 table and the last column
came into view (left=220, right=343 within the 360px viewport), so the content is reachable
by swipe and keyboard-focusable.

Consequence: the contract requires a successful render-review for a `pass`. Because the
inspector exits 1 on these false positives, a future pass would need the inspector to scroll
before reading naturalWidth and to probe the actual `.webp` src (or an owner ruling). This
review's disposition is `revise` on real content defects, so the tool limitation does not
change the outcome; it is recorded as an advisory finding, not a content failure.

## Rendered input identity

Deployed SHA `b7f4be206e89dd55e184269e9b670e2c4be15876` (from `~/deploy/deployed-sha`) is an
ancestor of HEAD `a5f8204fa010252f3405d146454625832cd7503d`, and
`git diff --quiet <deployed> HEAD -- docs/semester-3/guhq-301/unit-02/ static/img/figures/guhq-301/unit-02/`
exits 0. The production build is therefore a valid rendered input for this unit's English
pages and figures. Changed images can be served stale for up to 30 days; any missing or
mismatched asset was treated as unverified, not as a content defect (none occurred here).

## Qualified-scholar / religious-content check

Content-spec drafting note 7 scopes the qualified-scholar review to interpretation Units 5-6.
Unit 2 is grammar. `sources/unit-02.md` asks the G3 reviewer to confirm the standard grammar
tables "including the religious-content check in content-spec drafting note 7". This agent
reviewer confirmed the grammar against the bound Corpus labels and verified every Qur'anic
quotation against the Quran.com API, and inspected the illustrations for the D-2026-0081
limits (classroom scenes only; blank boards; no prophet, companion, angel or other sacred
figure; no scripture or calligraphy in frame). The reviewer is not a qualified scholar and is
not in the protected registry; this confirmation is advisory. Any qualified-scholar sign-off
the owner requires remains with the owner/G3 desk, not this report.

## Independence and identity

This qwen crew session did not author or translate Unit 2. The English draft was authored by
the `guhq-301-u02-author` job (opencode), commit `89cd2b0e345a598dd91025f0d025e450ee89a306`
(2026-11-22); the Urdu mirror is a separate draft (G4) not reviewed here. Author and reviewer
run identities differ. The report is advisory until protected qualification and acceptance;
it certifies nothing, signs nothing, and ticks no gate.

## Assessment reading order

The reviewer read the whole assessment page (a bound input) including its final answers
section, then derived each answer independently from the unit's teaching and the bound
sources before comparing. The derivations and reasoning are recorded in
assessment-solutions.md so they can be checked without trusting the comparison.
