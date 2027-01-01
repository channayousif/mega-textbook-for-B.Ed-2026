# EFMP-407 Unit 2 - G5 paired EN/UR semantics comparison

Reviewer: agent:claude-crew. Run: crew-efmp-407-u02-review_ur. Date: 2026-12-27.

Method: aligned every section of the six files, not only headings. For each material claim I
compared negation, modal force, quantities, dates, examples, pronoun reference and
instruction sequence. The structural counts (headings, paragraphs, lists, table rows, links,
figures, bold spans) are identical in all six files; see coverage-parity.md.

## No material divergence found

- Topic 2.1 opening (EN topic-01.mdx:26 / UR:26): the three facts, the overflowing tank,
  the "adult's job" claim and the younger-child washing concern are all preserved.
- UNESCO description (EN:34 / UR:34): three domains, eight competencies, the 2017 guide
  pages 10-11 and the "guidance to adapt, not one fixed script" hedge are preserved.
- Water calculation (EN:42 / UR:42): 80 + 15 - 10 - 5 and the two proposed responses; the
  statement that arithmetic alone cannot decide fairness is preserved.
- Role cards and privacy limit (EN:44 / UR:44): no real pupil names and no household shortage
  disclosure.
- Misconceptions (EN:63-67 / UR:63-67): ESD as a separate subject, activity as success, and
  the repair-versus-learning distinction are preserved.
- Topic 2.2 comparison table (EN:40-45 / UR:40-45): four rows and the "emphasis, not a sealed
  box" qualification are preserved.
- EE/ESD qualifications (EN:34-67 / UR:34-67): the university-entrant limit, the overlap
  claim, the Mirpurkhas case, "cheaper" as a question, the trade-off definition and the
  topic/method/evidence distinction are preserved.
- Topic 2.3 transformative learning (EN:34-44 / UR:34-44): assumption definition, the 2024
  source, the fictional supply record, the female trainee's revised judgement, the "do not
  make pupils agree" rule and the private-revision guidance are preserved.
- Systems terms and numbers (EN:48-60 / UR:48-60): 100 + 40 - 30 - 10 = 100; 108 after the
  2-litre leak; the balancing loop; the two-day delay; the "association is not cause"
  warning and the "pupils need not inspect pipes" limit are preserved.
- Assessment (EN:32-108 / UR:32-108): all ten MCQs, ten RRQs, five ERQs, sentence/word
  budgets, option order and Bloom tags are preserved; see assessment-equivalence.md.
- Teacher notes (EN:24-54 / UR:24-54): the course-guide strategy sentence, weeks 3-4, the
  three topic notes, the misconceptions and the practical-work limits are preserved.

## Advisory divergences (no fact, number or hedge changed)

- S1 i18n topic-01.mdx:38. EN: "After the lesson, a pupil can explain why a tank overflows."
  UR: "بچہ بتا سکے کہ ٹینکی کیوں بہتی ہے۔" A tank does not flow; the intended meaning is
  that water overflows from it. Suggest `ٹینکی سے پانی کیوں بہتا ہے` or
  `ٹینکی کا پانی کیوں بہتا ہے`. The same sentence in the opening (line 26) already says
  `اسکول کی ٹینکی سے پانی بہتا رہتا ہے`, which is correct.
- S2 i18n topic-01.mdx:42. EN: "pupils use 10 litres, and 5 litres overflow." UR:
  `5 لیٹر باہر بہہ جاتے ہیں` (flow out). The number and the loss are correct, and the
  wording is acceptable Urdu; no repair needed.
- S3 i18n topic-03.mdx:84. EN: "preserving the learner's ability to reason." UR:
  `استدلال کی آزادی قائم رکھتے ہوئے` (preserving freedom to reason). Ability and freedom are
  close here, but `صلاحیت` is the exact word. Advisory.
- S4 i18n topic-03.mdx:26,36 and 56. "unreliable supply" is rendered both `غیر معتبر فراہمی`
  and `غیر یقینی فراہمی`. Both are understandable; pick one in the register rewrite.
- S5 i18n unit-teacher-notes.mdx:38. EN: "The English pages remain drafts awaiting
  independent review; they are not a completed Urdu resource." UR keeps the same subject
  (the English pages), which reads oddly inside the Urdu page. Suggest the Urdu reader
  version: `یہ اردو صفحات ابھی آزاد جائزے کے منتظر مسودے ہیں`. Advisory presentation.
- S6 fig-U2-2.ur.svg uses `پیش بینی` while the prose table (topic-01:51) uses
  `پیش بینی کی سوچ`; the English figure also shortens to "Anticipatory". No meaning change;
  note for figure/prose consistency.

None of S1-S6 changes a number, date, hedge, causal claim or assessment item.
