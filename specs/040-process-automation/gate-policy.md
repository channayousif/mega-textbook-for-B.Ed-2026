# Gate policy (Feature 040)

**Status: rows 1-4 confirmed, rows 5-6 kept (D-2026-0109, 2026-12-11).** A row relaxes only once the
owner confirms it in the decision log, as the case study's numbers did. The confirmed numbers live
in `scripts/crew/gate-ramp.mjs`; `crew gates` shows each gate's clean run. Source of the
method: "Automating Repeatable Processes with AI, with Humans in the Loop" (Panaversity, 2026-12-10),
"Controls and gates".

## How a gate relaxes

1. Every gate starts at "every item approved".
2. It may move to "1 in n audited" only after a run of clean results, where clean means the owner
   approved it unchanged and nothing was corrected after it went out.
3. Any audit miss, rejection or later correction sends the gate back to the start.
4. A run of clean results is a milestone, not proof. With zero errors in n results, the 95% upper
   bound on the error rate is about 3/n: 10 clean gives 26%, 20 gives 14%, 30 gives 10%, 100 gives 3%.
   So relaxing means sampling, never no checks.
5. The evidence needed grows with the cost of one mistake. A step that cannot be undone, or that is
   seen in public, needs the longest run or never relaxes.
6. A gate re-tightens when the model, a skill, a recipe or a ruling it depends on changes.

## Gates

| Gate | Severity | Today | Could relax to | After | Why this much, or why never | Owner ruling |
|---|---|---|---|---|---|---|
| Content pack: cut points | low (local, re-renderable) | every pack confirmed | auto-accept, 1 in 5 audited | 10 confirmations in a row unchanged | A wrong cut is caught on the owner's spot-check before upload; it costs one re-render | confirmed, D-2026-0109 |
| Content pack: Shorts selection | low | every set approved | 1 in 4 audited | 10 sets in a row unchanged | Shorts stay private until the publish gate | confirmed, D-2026-0109 |
| Content pack: script | medium (credits spent after it; meaning) | every script approved | 1 in 3 audited | 20 scripts in a row approved unchanged, none corrected after publish | Credits are spent and words are put in characters' mouths; twice the evidence of a reversible step | confirmed, D-2026-0109 |
| Teaser script | medium | every script approved | as pack script | as pack script | Same risk; lane retiring under ADR-0040 | confirmed, D-2026-0109 |
| Private to public (Studio, teaser, pack) | high (public; account flags) | the owner watches each item | the owner watches 1 in 3 of a unit and approves the unit | 20 publishes with no takedown or correction | Public and hard to undo; paced one at a time (D-2026-0108) whatever this row says | kept at every item, D-2026-0109 |
| Social post | high (public) | every post approved | 1 in 3 approved, the rest in a daily summary | 20 posts with no deletion or correction | Public under the brand's name | kept at every item, D-2026-0109 |
| G3 English review / G5 Urdu review | never (until ADR-0019 activation) | a registered human signs each unit | ADR-0019 section 5: agent signs, every 5th unit and every escalation audited | ADR-0019's fixture set, held-out set with zero false passes on blocking defects, and owner activation | Certification of teaching content is a human responsibility under ADR-0019; Feature 040 only measures agreement | never |
| PR merge | never | reviewer-account approval plus "merge on green" | none | none | Owner ruling 2026-11-27: main needs CI and reviewer approval, no bypass | never |
| New ruling, C-### decision, dispute | never | the owner decides | none | none | Rulings are judgement data; only the owner adds them | never |
| Credits, paid plans, OCI resources | never | the owner decides | none | none | Money and the Always Free limits; owner rules | never |
| G0/G1 intake | already delegated | evaluator agent approves what the guide settles | unchanged | unchanged | Constitution Art. VII.8 | already delegated |

## One yes for several items (D-2026-0124)

The weekly yes (Feature 042) is a way to approve, not a relaxed gate. The owner sees each item, strikes out what should not go and
presses once; every item gets its own recorded decision tied to the version shown, and every check of a single decision still runs. It
counts as an owner approval in the clean runs above. It never covers a row marked "never", a content pack gate, or a group post.

## Deputies

The case study's risk "one person as the bottleneck" applies: only the owner (CMY) is a registered
human reviewer (`specs/reviewers/human-reviewers.md`) and 58 units await G3. A deputy is a second
qualified **person**, not an agent (agent certification is ADR-0019's separate route). The owner's
route for one (2026-12-11): candidates apply on the live site at `/app/reviewer/apply` with their
qualification evidence; the owner decides each application at `/app/admin/reviewers`, then adds the
person to `human-reviewers.md` after the blind comparison that file describes. No separate guide.

## Where evidence is kept

Each gate's clean-run count and audits are computed from the record (`~/.crew/mega-book/media.json`
approvals, the Supabase `owner_decisions` table, the media ledgers), not kept by hand. Feature 040
Phase 1 adds the metrics digest that reports them.
