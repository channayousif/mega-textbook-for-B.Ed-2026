# EFMP-407 Unit 6 G3 English advisory review (cycle 2)

Disposition: **pass** (advisory, unsigned). Reviewed commit
`3629b432d85285a966e15d0ebe8114b769eb85a9`. Reviewer `agent:claude`, run id
`8e83e139-0f03-4982-b9bb-2b1c7df7b1ff`, model `LongCat-2.5`. This fresh session
did not author or translate the unit. The rendered input is the production site
at deployed SHA `7e160cd0dd2c63b32bb8f2b8e430e7be6ebd0f46`, whose unit English
directory and figure folder are identical to HEAD. G3 is not ticked and nothing
is certified.

## Verdict

All seven G3 criteria pass. The unit teaches the approved three-topic partition
with the required nine-part cycle, the 10/10/5 bank matches the blueprint, the
claims are supported by the committed excerpts, and the live pages render clean
at desktop, 360px and A4 print. One tooling finding (F1, excerpt binding) and one
provenance limitation (F3) are carried as advisory; neither is a content defect.

## Prior findings

- **F1 (excerpt binding)** carried, advisory: `citedKeysFor` still truncates
  citation keys at the year, so 18 Unit 6 excerpts are absent from the prepared
  manifest. Read from disk and checked; a later excerpt edit would not invalidate
  this report. Orchestrator fix needed before acceptance relies on them.
- **F2 (render)** resolved: render-inspect plus a scroll confirmation ran against
  the deployed SHA. The single `fig-U6-2.svg` flag is a lazy-load measurement
  artifact; the asset is served HTTP 200, byte-identical, and loads after scroll.
- **F3 (provenance)** partly resolved: the authoring record names the job
  `efmp-407-u06-author`; the exact author conversation ID is still not recorded.
- **F4 (blind solve)** resolved: all 25 items were solved before reading the key.

## Criterion evidence

**Authority: pass.** The approved spec (`specs/content/efmp-407/content-spec.md:327-372`)
partitions Unit 6 into 6.1 green economy and sustainable consumption, 6.2 CSR, 6.3
ethical consumerism, matching the guide (`Scheme-and-Course-guides/extracted-text/3rd 2026.txt:361-364`).
Topic 6.1 carries U6-01/U6-02, Topic 6.2 U6-03, Topic 6.3 U6-04; `clo_refs` trace
to `SLO:EFMP-407-6-1` and `-6-2`. No scope change.

**Sources: pass.** Every cited claim was checked against the committed excerpts
(`source-verification.md`). UNEP's two conditions, the ILO 24/6/18 million figures
and their limits, the Ember solar boom, the Al-Nuaimi consumption categories and
knowledge-behaviour gap, the Zulfiqar CSR findings and limits, the SECP/FAFEN/APP
law sequence, the Delmas and Burbano greenwashing definition, the Ali Enterprises
accounts from both parties, and the Szmigin conscious-consumer material all match.
Classroom scenes and the fan tariff are disclosed as illustrative or assumed.

**Coverage: pass.** Four sub-topics taught under dedicated headings; the coverage
matrix (`coverage/unit-06.md`) and concept graph (`concepts/unit-06.md`) agree with
the prose. Nine formative items (3 per topic) and the 10/10/5 bank sample the three
topics; ERQ 4 and 5 integrate. `check:depth-gate` exit 0.

**Assessment: pass.** Independent solve of all 10 MCQs, 10 RRQs and 5 ERQs before
reading the key (`assessment-solutions.md`); derived answers match the supplied key
on every item, and the RRQ/ERQ schemes award substance. Bloom tags match the
blueprint bands (`check:bloom-bands` exit 0). The key sits in the final bounded
`## Answers and marking guidance` section (`check:no-answer-keys` exit 0).

**Accessibility: pass.** Live inspection of the deployed SHA
(`logs/render-review.txt`, `renders/`): desktop 1280x900 no heading jumps, no
missing alt text, no unserved asset, no horizontal overflow; narrow 360x780 no
document overflow and the three content tables are their own `tabindex=0` scroll
regions with an aria-label; A4 print `clippedElems=0` on every page with the
answers section rendering; all six schematics clean in the SVG geometry pass and
in `measure-figure-text` (plain and `--ci-fonts`).

**Readability: pass.** HSC/intermediate register, short sentences, terms defined at
first use (economy, green economy, social equity, circular economy, sustainable
consumption, CSR, internal CSR, greenwashing, ethical consumerism, positive choice,
avoidance, conscious consumer, label). Reading budget 54 minutes, inside the
approved 35-55 band. `check:no-em-dash` exit 0.

**Pedagogy: pass.** Each topic opens with a Sindh classroom situation, explains,
works an example, corrects a named misconception, runs a 20-25 minute low-resource
group activity, and closes with retrieval, a self-assessment checklist, a practicum
task and a rubric-based summative task. The activities warn against shaming
low-income families and against accusing real firms without proof.

## Checks

`validate:content`, `check:depth-gate`, `check:figures`, `check:no-em-dash`,
`check:no-answer-keys`, `check:docs-sync`, `check:content` all exit 0. The raw
`render-inspect` exits 1 on the lazy-load artifact recorded above; the
`render-review` verdict is clean (scroll pass exit 0). `check:concept-graph`,
`check:bloom-bands`, `check:source-floor`, `check:svg-style`,
`figures:variants:check`, `measure-figure-text` and `measure-figure-text
--ci-fonts` all exit 0.

## Boundaries

Advisory only: no G3 tick, no reviewer initials, no signature, no tracker gate
status changed, no content edited. F1 and the exact author conversation ID remain
open for the orchestrator. The report is not certification and does not authorise
publication.
