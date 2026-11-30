# GUHQ-301 Unit 6 - G3 English review summary

- Reviewer: agent:qwen (crew job guhq-301-u06-review_en), independent of the author run.
- Disposition: **escalate** (advisory). All seven criteria verified and satisfied on the content;
  no blocking or uncertain content finding. The escalation is the `render-review` tool limitation
  that prevents the contract's exit-0 command requirement, plus four advisory content findings.
- Rendered input: production https://textbook.com.pk, deployed SHA f761c87b6 (unit-06 English dir
  and figure assets identical to HEAD 81ceff75b). No local build/server run.

## Criterion outcomes

| Criterion | Status | Basis |
|---|---|---|
| authority | pass | Guide Unit 06 leaves 6.1-6.4 (3rd 2026.txt:201-207) match content-spec Unit 6 checklist U6-01..04, the four Explanation headings, and coverage/unit-06.md. Course outcome 4 trace correct. |
| sources | pass | Quranic text/translations re-retrieved (api.quran.com): 93:1-3, 93:9-10, 108:1-3, 49:13, 107:1-7, 5:3, 22:4 all faithful; verse divisions correct. Kadir 2022 OpenAlex W4283369090 + DOI resolve to the correct paper; abstract supports the generality rule. asbab claims are standard consensus, declared. One advisory: sources verse list over-states (F3). |
| coverage | pass | All four leaves taught and assessed; reading 3+16+10=29 min within 20-32 band; 4 figures on the topic + banner, timeline schematic present; concept graph present (mis-maps advisory F2). |
| assessment | pass | 10/10/5 bank; independent MCQ key B B B B B B B A B B equals supplied key 10/10; RRQ/ERQ derivations consistent; rubrics sum to 10 with Analyze+ bands; ERQ 5 integrative. Advisory key balance B9/A1 (F1). |
| accessibility | pass | Render log: no heading jumps, no missing alt, no document overflow at 1280/360, A4 print fits, wide rubric table scrolls with tabindex=0/role=region/aria-label. Incremental-scroll diagnostic loads every figure and reaches the table's last column. Illustrations culturally appropriate (blank boards, no scripture/sacred figures). render-review exit 1 is the tool artifact (F5). |
| readability | pass | HSC register; asbab al-nuzul, Makki/Madani, Jahiliyyah, asabiyyah, tanjim/tadrij, ibtida'an, al-ʿibrah bi ʿumum al-lafz all defined at first use; no em dash (gate exit 0). |
| pedagogy | pass | Classroom situation -> explanation -> three misconception corrections -> worked example (al-Kawthar) -> activity -> retrieval -> self-assessment -> practicum -> summative task. Activity feasible in a Pakistani/Sindhi classroom. |

## Findings (all advisory, unresolved)

- F1: MCQ key B9/A1, no C/D; always-picking-B scores 9/10. Rebalance key positions.
- F2: concepts/unit-06.md mis-maps MCQ-02 & RRQ-02 (Makki/Madani items) under CON-6-2 (asbab),
  MCQ-06 (Makki address) under CON-6-4 (Madani), and MCQ-01/RRQ-01/ERQ-01 under the generic
  CON-6-1. Coverage matrix is correct; fix the concept graph.
- F3: sources/unit-06.md lists 2:114, 2:183, 2:275, 109:1-6 as quoted/cited but none appears in
  the unit. Remove the uncited verses or add the citations.
- F4: topic-01.mdx Further reading uses bare URLs as anchor text (DOI and quran.com). Use
  descriptive anchors.
- F5: render-review exits 1 on inspector limitations (below-fold lazy-load + .webp-probed-as-.svg),
  proven false by asset-http-check.txt and lazy-load-diagnostic.txt. A pass needs an inspector fix
  or an owner ruling; do not repair the assets.

## Deterministic checks (real exit codes)

validate:content 0, check:depth-gate 0, check:figures 0, check:no-em-dash 0, check:no-answer-keys 0,
check:docs-sync 0, check:concept-graph 0, check:bloom-bands 0, measure-figure-text 0 (both normal
and --ci-fonts), render-review 1 (tool limitation, see limitations.md).

## Boundary

Advisory only. G3 is NOT ticked, no initials, no signature. A qualified Islamic Studies scholar
(content-spec drafting note 7) and the protected acceptance host still owe certification. The next
author may address F1-F4; a fresh independent reviewer on a fresh manifest owes any recheck
(ADR-0019, two-cycle limit). The render-review tool limitation is an owner/tooling decision.
