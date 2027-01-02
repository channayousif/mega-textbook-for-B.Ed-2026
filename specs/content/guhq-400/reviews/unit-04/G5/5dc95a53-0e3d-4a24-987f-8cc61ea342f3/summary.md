# GUHQ-400 Unit 4 - Independent G5 Urdu Review Summary

- **Disposition:** `revise`
- **Reviewer:** `agent:agy2` (`Gemini Hydrogen (Medium)`), run `5dc95a53-0e3d-4a24-987f-8cc61ea342f3`
- **G3 Reference:** [20270102T065520Z-g3-desk-cb350f8e.json](../G3/20270102T065520Z-g3-desk-cb350f8e.json)
- **Rendered Input Identity:** `https://textbook.com.pk` @ deployed SHA `d98bb4e65d72a09d7378c7fef7841cbec5bb7ab9` (`git diff --quiet` vs `HEAD` `5168b269a8bf303945981d0f346767bbd498943c` = 0)

## Blocking Findings

1. **RTL SVG Wordmark Overlap (`render-inspect.mjs` EXIT 1):**
   - `static/img/figures/guhq-400/unit-04/fig-U4-2.ur.svg` (and `.ur.dark.svg`): caption overlaps `textbook.com.pk` wordmark (`x=483.5 right=754 bottom=415.8`).
   - `static/img/figures/guhq-400/unit-04/fig-U4-3.ur.svg` (and `.ur.dark.svg`): caption overlaps `textbook.com.pk` wordmark (`x=492.8 right=754 bottom=528.1`).
2. **Semantic Reversal and Broken Grammar (`index.mdx`):**
   - `index.mdx:47`: `"یہاں تفسیر کا کام کسی بھی مضمون میں پہلی ڈگری کے لیے کافی ہے"` reverses the English ("A first degree in any subject is enough for the interpretation work here").
   - `index.mdx:37`: `"اس یونٹ کے اختتام تک آپ یہ کر سکے چاہیے:"` is ungrammatical.
3. **Semantic / Modal Divergence (`topic-01.mdx`):**
   - `topic-01.mdx:47`: `"حکم لفظ کی عموم سے نکلتا ہے، صرف مناسبت کی خصوص سے نہیں"` adds `"صرف"` ("not only from") and uses wrong gender `"لفظ کی عموم"`.
   - `topic-01.mdx:23`: `"مگر وہ یقین نہیں کر سکتی"` ("cannot believe") mistranslates "is not sure".
4. **Garbled Word (`topic-02.mdx`):**
   - `topic-02.mdx:71`: `"اپنے سہیے معلم کو دکھائیں"` uses non-existent `"سہیے"` for "cooperating teacher" (use `"معاون معلم"` or `"رہنما معلم"`).
5. **Register, Gender Agreement, and Typos (`topic-01.mdx`, `topic-02.mdx`, `unit-assessment.mdx`):**
   - `topic-01.mdx`: `:23` (`"جس کا کوئی وجہ نہیں ہوگا"`), `:35` (`"اس کا قواعد"`, `"وحی کو زندگی میں کیسے کیا گیا"`, `"منطقی علم"`), `:37` (`"مختصری"`), `:52` (`"اچھی طریقے سے"`), `:109` (typo `"ٹٹتا"`).
   - `topic-02.mdx`: `:23` (`"اپنی پراٹھا آدھی"`), `:23,35,43` (`"دکھاوٹی"` as noun), `:41` (`"سیدھے مدرسے کی زندگی سے کہتے ہیں"`), `:42` (`"ہر قسم کی تکبر"`), `:44` (`"توحید ... بناتا ہے، نبوت ... دکھاتا ہے"`).
   - `unit-assessment.mdx`: `:93` (`"وقت کی ضیاع"`), `:133` (typo `"نظر آیاں"`).

## Passing Criteria

- `authority`, `sources`, `coverage`, `completeness`, `terminology`, `assessment`, `accessibility` (HTML/headings/alt/overflow/print) all pass. Urdu MCQ key (`ب، ج، د، ب، الف، د، ج، ب، د، الف`) matches English (`B, C, D, B, A, D, C, B, D, A`).
- All 14 `npm run check:content` gates pass on the reviewed state.
