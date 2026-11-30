# Advisory tracker row - GUHQ-301 Unit 5 G3

Append after the existing `Unit 5 | G3 en-review` row in `specs/content/guhq-301/tasks.md`.
Status stays `▢` (not done). Initials column stays empty: no reviewer initials, no certification,
no gate transition. The `agent:qwen` identity is advisory and cannot certify (registry empty, no
signing host). `tasks.md` is excluded from the review input manifest, so appending this row does
not invalidate the bundle.

```markdown
| Unit 5 | G3 en-review | ▢ | | advisory: revise (agent:qwen); one blocking fact defect - MCQ 9 stem says 113:2-5 "each begin with wa-min sharri" but api.quran.com 113:2 = مِن شَرِّ مَا خَلَقَ (min sharri, no waw), only 113:3-5 begin wa-min sharri; repair the stem (keyed answer A is otherwise correct). Advisories - 22:4 quoted "whoever takes him as a protector" but SI/Kadir read "whoever turns to him"; sources/unit-05.md "under 15 words" claim false for 22:4/38:29/2:114/92:17-18; Al-Hilali 2026 (DOI 10.31185/lark.5636) cited in topic-01 but unregistered in sources/unit-05.md (Dukes corpus likewise); MCQ key A4/B6 no C/D; topic-01 activity "About 20 minutes" but steps total ~35; 112 lesson "treat people as equal before God" (topic-02, fig-U5-4, RRQ 10) not traceable to the wording; bare-URL further-reading links; coverage trace mis-assigns MCQ 6 to Topic 5.2 and omits MCQ 2/6/9 + RRQ 2/8/10. Core scholarship verified against the Kadir PDF (definition verbatim, generality rule, 22:4/al-Nadar, 92:17-18/al-Suyuti/al-atqa, 5:33/al-Urayniyyin); 103:1-3 numbering correct; independent MCQ key matches 10/10. render-review exit 1 is the .webp-probed-as-.svg tool limitation (fig-U5-6/7, 4x404, all assets HTTP 200, scroll diagnostic clean); rendered input deployed SHA f761c87b6ce5d410cdff54e9e3a245afcb19e60d equals HEAD. report specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json; G3 not certified, needs a fresh manifest and fresh independent reviewer recheck (ADR-0019, two-cycle limit) |
```