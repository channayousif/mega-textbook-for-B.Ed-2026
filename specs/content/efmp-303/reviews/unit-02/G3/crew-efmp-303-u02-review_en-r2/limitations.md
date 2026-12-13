# Limitations - EFMP-303 Unit 2 G3 cycle 2

- This is the second and last ADR-0019 repair/review cycle for this submission. F1 and F2 are
  unresolved blocking content defects, so the report escalates; any further repair cycle needs the
  owner's authorisation recorded in `specs/decisions/log.md`. The report is advisory.
- No parent-prepared frozen handoff or runtime provenance was supplied. The input manifest was
  prepared locally over a clean tree (`logs/prepare.txt`) and re-verified against a fresh
  `inputManifest()` computation: 105 inputs, 0 missing, 0 extra, 0 changed, 0 dirty
  (`logs/input-verification.txt`).
- The rendered input is the production site at deployed SHA
  `24220b9f712e2afbe4452d1318596ae047cd16a2`. `git diff --quiet <deployed-sha> HEAD -- docs/semester-2/efmp-303/unit-02/ static/img/figures/efmp-303/unit-02/`
  exits 0, so the deployed build matches the reviewed bytes for this unit. Changed images can be
  cached for up to 30 days; no missing or mismatched asset was observed, and the render inspection
  fetched every figure URL successfully.
- The early-policy narrative (topic-01) rests on Khan (2018), a reading-list title with no bound
  text, and on `gem-report2020`, whose text was not retrieved. Those claims remain unverified, as
  the unit's own `## Unverifiable sources` declaration states, and are not counted as failures.
- The Urdu mirror, the `.ur.svg` variants and the `key_terms` block are G5 scope. The English prose
  and the English figure carriers were reviewed; the Urdu mirror was not read.
- `specs/gaps.md` and `specs/decisions/log.md` are not cited by this report, so it carries no
  `rulings` block. D-2026-0001 was read as background to the sources rule.
- The two retrieved policy PDFs are scratch files under `.crew/scratch/` (git-ignored) and are not
  committed; their SHA-256 hashes are recorded in `source-verification.md`.
