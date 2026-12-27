# EFMP-407 Unit 6 - G5 paired EN/UR comparison

Reviewer: agent:claude, run 781e4a41-80c2-406d-b73e-5e351ce53a52 (claude-opus-5-5), 2026-12-27/28.
Inputs: HEAD 3f654d73f6a089e20dcb42c41ce4848834fb91fe, bound by `manifest.json` in this folder.
EN dir `docs/semester-3/efmp-407/unit-06/`; UR dir
`i18n/ur/docusaurus-plugin-content-docs/current/semester-3/efmp-407/unit-06/`.
Every paragraph, list item, table row, caption/alt text and SVG label of the six pages was read in
both languages side by side. Line numbers are the UR file's unless marked EN.

## Coverage of the comparison

| Page | EN blocks | UR blocks | Omissions | Additions |
|---|---|---|---|---|
| index.mdx | 5 outcomes, prerequisite, 3-topic list, how-to-use | same | none | `key_terms` front matter (generic terms, see A4) |
| topic-01.mdx | case, 2 definitions, 2 corrections, 2 worked examples, activity, 3 checks, summary, 4 checklist, practicum, summative + 3-row rubric, 8 references | same | none | none |
| topic-02.mdx | case, definition, 4 groups, internal CSR, correction, law (3 dated items), greenwashing, certificate case, worked example (4 questions), activity, 3 checks, summary, checklist, practicum, summative + rubric, 7 references | same | none | none |
| topic-03.mdx | case, definition (2 forms), conscious consumers, correction (3 bullets + limit), 4 questions, 5 labels, worked example, activity, 3 checks, summary, checklist, practicum, summative + rubric, 7 references | same | none | none |
| unit-assessment.mdx | summary, instructions, 10 MCQ, 10 RRQ, 5 ERQ, key, RRQ models, 5 ERQ rubrics | same, options in the same order | none | none |
| unit-teacher-notes.mdx | sequencing (4), discussion prompt, 4 misconceptions, 5 cautions, practical work | same | none | none |

Numbers checked and identical in both languages: 2°C; 2030; 24 / 6 / 18 million; 17 GW in 2024,
"double"; 43 percent over three years; 40 to 60 watts; 12 hours, 480 Wh, 0.48 and 14.4 units;
Rs 40, Rs 576, Rs 5,000, about 9 months; LED Rs 400 / Rs 100; 530 employees, top five banks;
2009, 2017, 21 January 2026, 11 May 2026, one percent of net profit after tax; September 2012,
more than 250 deaths, August 2012 audit, SA8000; 1,000 trees; nine people in England; Rs 6,000;
30 trainees; 1 to 5 stars; 350 / 400 / 250-350 words; all rubric marks (3/4/3, 2/4/4, 3/3/4,
12 per ERQ, 0-3 per criterion); 40% formative, 60% summative; Weeks 11 and 12.

Hedges checked and kept: "may pay less" (UR topic-01:64 شاید), "likely to move" (54), "may
not have the money" (91), "may not apply to a brick kiln" (topic-02:41), "was reported to have
passed ... could not confirm" (57), "may be real" (85), "rarely" (topic-03:45 شاذ ہی), "more
likely to make another" (47), "can put moral pressure" (51).

## Material divergences

### S1 - RINA mediation sentence changes who refused (blocking)
- EN topic-02.mdx:71: "A mediation in Italy ended without RINA signing the proposed agreement (ECCHR, 2020)."
- UR topic-02.mdx:71: «اٹلی میں ثالثی RINA کے مجوزہ معاہدے پر دستخط کیے بغیر ختم ہوئی»
- The Urdu genitive reads "without signatures on RINA's proposed agreement": the agreement becomes
  RINA's proposal and nobody is said to have refused. The bound excerpt
  `specs/content/efmp-407/sources/texts/ecchr-2020-rina.md:13` says RINA "refused to sign before
  deadline". The point the topic draws (a certificate is evidence, the auditor's position is
  disputed) depends on that agency.
- Repair: «اٹلی میں ثالثی ختم ہو گئی، اور RINA نے مجوزہ معاہدے پر دستخط نہیں کیے (ECCHR, 2020)۔»

### S2 - "may not" becomes "cannot" in a check item (blocking)
- EN topic-03.mdx:105: "Explain why a conscious consumer may buy ethically one week and not the next."
- UR topic-03.mdx:105: «سمجھائیں کہ باشعور صارف ایک ہفتے اخلاقی خریداری اور اگلے ہفتے ایسا کیوں نہیں کر سکتا۔»
- «کیوں نہیں کر سکتا» asks why the consumer is unable to buy ethically the next week. The
  topic's point (Szmigin et al., 2009, UR 39-41) is flexibility, a choice that varies, not
  inability. The item steers the learner to the wrong explanation.
- Repair: «سمجھائیں کہ باشعور صارف ایک ہفتے اخلاقی خریداری کیوں کرتا ہے اور اگلے ہفتے شاید نہ کرے۔»

### S3 - «صرف» for "consumption" collides with «صرف» = "only" (blocking for one sentence, uncertain for the term)
- UR topic-03.mdx:41: «صرف اکثر خاندان کے لیے ذمہ داریوں سے تشکیل پاتا ہے» for EN 41
  "Consumption is often shaped by obligations to our families". At the head of a sentence an
  ordinary reader takes «صرف» as "only", which gives no sense or the wrong sense.
- The same word means "only" in topic-01.mdx:83 («صرف پلاسٹک کے حقائق»), 127 («صرف علم»),
  unit-assessment.mdx:22 («خیرات صرف وہ ہے») and "consumption" in topic-01 headings, 70-91,
  topic-03:35 and the ERQ 4 instruction. The terminology bank has no entry for "consumption".
- Repair for line 41 at least: «خریداری کے فیصلے (consumption) اکثر خاندان کی ذمہ داریوں سے بنتے ہیں».
  Whether «صرف» stays as the unit term (with «پائیدار صرف (sustainable consumption)» and a
  vowel mark صَرف) or becomes «استعمال»/«کھپت» is a term decision for the owner, not for this review.

### S4 - "amount charged" becomes "amount received" (advisory)
- EN index.mdx prerequisite: "note the number of units used and the amount charged".
- UR index.mdx: «استعمال شدہ یونٹ اور وصول شدہ رقم». On a household bill the reader pays; «وصول
  شدہ» (received) is the utility's view. Repair: «بل کی رقم».

### S5 - smaller shifts (advisory)
- topic-01.mdx:45 EN "is not what the ILO's modelling shows" -> UR «سے ثابت نہیں ہوتا» ("is not
  proven by"); the EN says the modelling points the other way. Repair: «ILO کی نمونہ سازی یہ نہیں دکھاتی».
- topic-02.mdx:55 EN "required public companies to report" -> UR «ہدایت دی کہ ... بتائیں»;
  «پابند کیا» keeps the legal force.
- unit-assessment.mdx RRQ 7 EN "a valid certificate" -> UR «معتبر سند» ("trustworthy"); the item
  then asks why a trustworthy certificate is not proof. «درست/مؤثر سند» keeps "valid".
- topic-02 uses both «ثبوت» and «شہادت» for "evidence" (69, 103 vs 41, 79, 123) while
  «قطعی ثبوت» is "proof". The evidence/proof pair is the topic's key distinction; one Urdu word
  for each would make it easier to hold.

## Register (style guide v4.7 `## UR register rules`, D-2026-0119)

The unit was translated on 2026-11-07, before v4.7, and its English review passed at G3 on
2026-12-27 (`G3/20261227T142212Z-g3-desk-7b4fda79.json`). Under v4.7 an Urdu unit moves to the
everyday register when it is rewritten after its English review passes; the G5 rubric treats a
unit still in the older register as a register finding.

- R1 English term in brackets on first use per topic: absent. Across the six UR pages the only
  bracketed English is «فیئرٹریڈ (Fairtrade)» (topic-03:75). Missing at first use, for example:
  «معیشتِ سبز» (green economy, topic-01:18/30), «سماجی انصاف» (social equity, 30), «خطی/دائری
  معیشت» (linear/circular economy, 41), «پائیدار صرف» (sustainable consumption, 70),
  «براہِ راست / ماحول سے جڑا صرف» (immediate/contextual consumption, 78-79), «گرین واشنگ»
  (greenwashing, topic-02:63), «اندرونی CSR» (internal CSR, 41), «اخلاقی صارفیت» (ethical
  consumerism, topic-03:30), «باشعور صارفین» (conscious consumers, 39), «رویہ جاتی پھیلاؤ»
  (behavioural spillover, 47). The model unit EFMP-301 Unit 4 (UR) carries them, e.g.
  `توجہ (attention)`.
- R2 Neutral address: masculine first-person forms where the EN is neutral: every self-assessment
  line (topic-01:125-128, topic-02:107-110, topic-03:114-117, 12 lines; 15 occurrences of «سکتا ہوں» in the unit; the model
  unit uses «سکتا/سکتی ہوں»), «میں کیا جانچ سکتا ہوں؟» (topic-02:79), «کیا میں ... کام چلا سکتا
  ہوں؟» and «کیا ... جان سکتا ہوں؟» (topic-03:57-58), «پھر وہ ... رائے قائم کرتا ہے» for EN
  "that person judges" (topic-02:103), «استاد ... مدد دے سکتا ہے» (index), and the fig-U6-5.ur.svg
  start box «میں کچھ خریدنا چاہتا ہوں».
- R3 Academic-plain wording where everyday Urdu would say it more simply, for example
  «نتیجہ ہائے تعلم» headings are bank terms and stay, but «نمونہ سازی» (modelling), «محرک
  کوئی کسوٹی نہیں» (topic-01:66), «اجتماعیت پسند ملکوں» (topic-02:45), «تشکیل پاتا ہے»
  (topic-03:41) and «ماحول سے جڑا صرف» read as literal calques. «ماحول سے جڑا صرف» is also
  misleading because «ماحول» is this unit's word for the natural environment (bank: Environment =
  ماحول), so "contextual consumption" can be read as "environment-related consumption".
- R4 `تشخیص` / `جانچ`: correct. Assessment as a concept is «تشخیص» (index, unit-assessment title,
  teacher notes); ordinary checks are «جانچ» («اپنی سمجھ جانچیں», «قابلِ جانچ ثبوت»).

## Terminology bank

Bank terms used where they exist: Learning Outcome «نتیجہ ہائے تعلم», Assessment «تشخیص»,
Summative Assessment «مجموعی جائزہ», Self-Assessment «خود جائزہ», Group Work «گروہی کام»,
Environment «ماحول», Rubric «معیارِ جانچ» (front matter; the topic rubric tables head the
column «کسوٹی», which is a criterion, consistent with EN "Criterion"). The unit's own terms
(green economy, sustainable consumption, CSR, greenwashing, ethical consumerism, conscious
consumer) are not in `specs/content/terminology.csv`; they are used consistently across the
six pages and the figures. A4: the UR index `key_terms` block lists generic psychology terms
(Memory, Attention, Learning) rather than this unit's terms; it does not affect the reader but
names nothing the unit teaches.

## Figures (labels and alt text)

All six `.ur.svg` light variants and their `.ur.dark.svg` twins were compared label by label
with the EN SVGs (text extracted from the files). Every EN label has an Urdu counterpart with the
same meaning, numbering and sequence; table rows keep their order; the Urdu tables read right to
left (first column on the right in the render). Alt text of all seven figures (incl. the
fig-U6-7 banner) matches the EN alt text in content. Only R2 (fig-U6-5 start box) applies.
