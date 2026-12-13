# Limitations - GQUR-300 Unit 2 G3 cycle 2

- This is the second and last ADR-0019 repair/review cycle for this submission. The report is
  advisory; it does not certify the unit, tick G3, edit the tracker or change
  `translation_status`. Acceptance requires the protected signing host and a qualified reviewer
  registry under ADR-0019.
- No parent-prepared frozen handoff was supplied. The input manifest was prepared locally over a
  clean tree (`logs/prepare.txt`) and re-verified against a fresh `inputManifest()` computation:
  103 inputs, 0 missing, 0 extra, 0 changed, 0 dirty (`logs/input-verification.txt`).
- The rendered input is the production site at deployed SHA
  `74233ba533ac6e68d5d5240a7cb154158864d294`, which equals this review's HEAD.
  `git diff --quiet <deployed-sha> HEAD -- docs/semester-1/gqur-300/unit-02/
  static/img/figures/gqur-300/unit-02/` exits 0, so the deployed build matches the reviewed bytes
  for this unit. Changed images can be cached for up to 30 days; no missing or mismatched asset
  was observed and the render inspection fetched every figure URL successfully.
- The reviewer run id is the real Claude Code session id and the model is recorded. The author
  input is a commit (`commit:c3e3f3d83`); host-attested author-session provenance and exact
  deployment build remain owner/host matters and are not claimed here.
- `sources/texts/ncm.md` and `sources/texts/openstax-prealgebra.md` are committed and were read,
  but the prepared manifest binds only `sources/texts/gula2025.md` because `citedKeysFor` binds a
  source excerpt only when its key contains a four-digit year. Recorded as advisory A-2.
- The publisher full text of Gula and Lovric (2025) is subscription-only and was not read; the
  ERIC record page was retrieved and read at passage level on 2026-12-13
  (source-verification.md). `sources/unit-02.md` discloses the limit.
- The Urdu mirror, the `.ur.svg` variants and the `key_terms` block are G5 scope. The English
  prose and the English figure carriers were reviewed; the Urdu mirror was not read, except that
  the `.ur.svg` geometry was measured with the other SVGs.
- `specs/gaps.md` is not cited. The report cites D-2026-0001 (unretrievable sources) and
  D-2026-0012 (guide-silent week schedule) and binds their register entries by digest.
- The live source pages fetched for verification are scratch files under `.crew/` (git-ignored)
  and are not committed; their SHA-256 hashes are recorded in `source-verification.md`.
