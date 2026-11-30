# GUHQ-301 Unit 5 G3 English review - summary

**Disposition: revise** (advisory; agent:qwen, not certified). One blocking fact defect plus nine
advisories. Rendered input = production at deployed SHA f761c87b6 (== HEAD == origin/main).

## What is sound

- **Authority/coverage**: all six guide leaves (5.1-5.6, Weeks 12-13) map to the approved spec
  U5-01..U5-06 and the exact Explanation headings; reading total 39 min within the 25-40 band;
  concept graph and figure plan consistent.
- **Core scholarship**: the al-Zarkashi definition of tafsir quoted in topic-01 is a verbatim
  substring of Kadir et al. (2022); the generality rule (al-ʿibrah bi ʿumum al-lafz...), 22:4 /
  al-Nadar, 92:17-18 / al-Suyuti / al-atqa (judged stronger), and 5:33 / al-ʿUrayniyyin all match the
  publisher PDF. Kadir DOI and OpenAlex W4283369090 resolve to the same paper (diamond OA).
- **Verse numbering**: 103:1-3 used correctly (no repeat of Unit 4's defect); 109:2-5 paired forms,
  93:6-8, 110:3, 112 all verified against api.quran.com. The 2:114 occasion claim is accurate
  (al-Wahidi / Ibn Kathir).
- **Assessment**: independent MCQ key B A A B A B B B A B matches the supplied key 10/10; RRQ/ERQ
  derivations sound; ERQ 1 is the spec-required Evaluate "weigh two commentaries" item.
- **Accessibility**: render sections A/B/C clean (no skipped headings, no missing alt, no overflow,
  no print clipping; tables self-scroll with tabindex/role/aria-label); all 11 assets HTTP 200;
  incremental-scroll diagnostic loads every figure and reaches every wide-table last column; all 8
  EN SVGs pass text geometry in both font modes. Illustrations are culturally appropriate (Sindhi
  girls' school, blank/blurred boards, no sacred figures or readable scripture).

## Blocking (must repair before a pass)

1. **MCQ 9 stem misstates the Qur'anic wording.** It says 113:2-5 "each begin with 'wa-min sharri'".
   api.quran.com: 113:2 = مِن شَرِّ مَا خَلَقَ (*min sharri*, no wāw); only 113:3-5 begin *wa-min
   sharri*. Repair the stem (e.g. "verses 2-5 each begin with 'min sharri' or 'wa-min sharri'", or
   "verses 3-5 each begin with 'wa-min sharri'"). The keyed answer A is otherwise correct.

## Advisories

2. 22:4 quoted as "whoever takes him as a protector" but SI (and Kadir's own rendering) read
   "whoever turns to him"; presented as verbatim SI. Use the SI wording or mark as paraphrase.
3. sources/unit-05.md claims "English quotations are under 15 words" but 22:4 (~26), 38:29 (16),
   2:114 (18), 92:17-18 (17) exceed it.
4. Al-Hilali (2026) cited in topic-01 prose + Further reading (DOI 10.31185/lark.5636 resolves) but
   not registered in sources/unit-05.md; Dukes corpus in topic-02 Further reading also unregistered.
5. MCQ key A4/B6, no C or D (always-B scores 6/10); rebalance.
6. topic-01 activity says "About 20 minutes" but steps total ~35 min (3 passages x (3+3+4) + 5).
7. The 112 lesson "treat people as equal before God" (topic-02), fig-U5-4 "Keep worship sincere and
   equal", and RRQ 10 model are not traceable to 112's wording, contradicting the unit's own
   traceability rule. Keep the sincerity lesson; drop or re-source the equality claim.
8. Further-reading links use bare URLs as anchor text (topic-01: 3, topic-02: 3).
9. coverage/unit-05.md trace assigns MCQ 6 to Topic 5.2 (it tests generality, Topic 5.1/U5-02) and
   the per-sub-topic evidence lines omit MCQ 2/6/9 and RRQ 2/8/10.
10. render-review exits 1 on the known .webp-probed-as-.svg tool limitation (fig-U5-6/7, 4x404); all
    assets HTTP 200 and the scroll diagnostic is clean. A pass needs an inspector fix or owner ruling.

## Boundary

G3 not ticked, no reviewer initials, no signature. A separate author repairs the blocking item (and
any advisories they accept), the parent prepares a fresh manifest, and a fresh independent reviewer
rechecks (ADR-0019, two-cycle limit). The Urdu mirror remains subject to G5, which has not run.