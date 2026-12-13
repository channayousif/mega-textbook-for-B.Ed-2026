# Limitations - EFMP-407 Unit 1 G3 (cycle 2)

- This is the second and last ADR-0019 repair/review cycle for this submission. The prior
  `revise` findings are resolved, so the disposition is `pass`; that is advisory, not
  certification. Acceptance needs the protected signing host and the owner's qualification
  record, which this run does not have.
- No parent-prepared frozen handoff was supplied. The input manifest was prepared locally over a
  clean tree (`logs/prepare.txt`) and re-verified against a fresh `inputManifest()` computation:
  106 inputs, 0 missing, 0 extra, 0 changed, 0 dirty (`logs/input-verification.txt`). The
  reviewed commit is `d737f04f8288ccb1dfdd913172b89ac582ca8f90`.
- The rendered input is the production site at deployed SHA
  `245ed1349b4010c06f2fabf575be43a924e50537`. `git diff --quiet <deployed-sha> HEAD -- docs/semester-3/efmp-407/unit-01/
  static/img/figures/efmp-407/unit-01/` exits 0, so the deployed build matches the reviewed bytes.
  Changed images can be cached for up to 30 days; no missing or mismatched asset was observed and
  every figure URL was fetched successfully.
- The prepared manifest does not bind `sources/texts/purvis-2019-pillars.md`,
  `sources/texts/ilyas-2025-diamer-basha.md` or `sources/texts/world-bank-2022-floods.md`, because
  `citedKeysFor` truncates a key such as `purvis-2019-pillars` to `purvis-2019`. The script is a
  protected gate input and was not edited. The three files are committed repository evidence, were
  read at passage level, and their publishers returned HTTP 200 to this host on 2026-12-13
  (source-verification.md). The omission is disclosed, not silent.
- A partial Urdu mirror exists at
  `i18n/ur/docusaurus-plugin-content-docs/current/semester-3/efmp-407/unit-01/` (index and
  topic-01 only, `translation_status: draft`). G3 reviews the English unit only; the Urdu mirror,
  the `.ur.svg` variants and the `key_terms` block are G5 scope and were not reviewed. The stale
  translation handoff (`specs/content/efmp-407/translation/unit-01.md`) says no mirror exists.
- The retrieved source pages are scratch files under `.crew/scratch/sources/` (git-ignored, not
  committed); their SHA-256 hashes are recorded in source-verification.md.
- `specs/gaps.md` is not cited. The report cites `D-2026-0001` (unretrievable sources) and
  `D-2026-0076` (EFMP-407 intake approval, including the Brundtland framing) with their register
  digests.
