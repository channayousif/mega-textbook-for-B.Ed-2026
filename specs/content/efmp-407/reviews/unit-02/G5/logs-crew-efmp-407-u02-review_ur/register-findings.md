# EFMP-407 Unit 2 - G5 register findings

Reviewer: agent:claude-crew. Run: crew-efmp-407-u02-review_ur. Date: 2026-12-27.
Standard: style guide v4.7 and D-2026-0119 (everyday Urdu; English term in brackets on
first use in each topic; neutral address; `تشخیص` for assessment, `جانچ` for an ordinary check).

## R1 - First-use English brackets are missing for most technical terms (blocking)

The unit applies the bracket convention to a few named traditions and to `trade-off`, but not
to the domain, competency or systems terms that carry the unit's conceptual load. Examples,
first occurrence per topic:

- i18n .../unit-02/topic-01.mdx:36: `ادراکی`, `معاشرتی و جذباتی`, `عملی`, `صلاحیت` and
  the eight competencies (`نظامی سوچ`, `پیش بینی`, `اقدار پر مبنی سوچ`, `حکمت عملی کی سوچ`,
  `تعاون`, `تنقیدی سوچ`, `خود آگاہی`, `مربوط مسئلہ حل کرنا`) appear with no English in
  brackets. The same file brackets `ESD` and `UNESCO` earlier (line 34), so the convention is
  known but not applied to these terms.
- i18n .../unit-02/topic-03.mdx:34: `مفروضہ` and `تبدیلی لانے والے سیکھنے` have no English.
- i18n .../unit-02/topic-03.mdx:48: `نظام کی حد`, `ذخیرہ`, `بہاؤ` have no English.
- i18n .../unit-02/topic-03.mdx:56: `باز اثر کا چکر`; line 60: `تاخیر`. No English.
- i18n .../unit-02/topic-02.mdx:34 and 57 do bracket `EE` and `trade-off`, which shows the
  pattern is intentionally available.

Repair: on the first occurrence of each technical term in each topic, write the Urdu term
then the English in brackets, and use the Urdu alone afterwards. The English brackets should
be added by the register rewrite, not by a piecemeal edit that leaves one topic different
from another.

## R2 - Gendered address in first-person checklist lines (blocking, same register pass)

The self-assessment checklists use masculine-only first person:

- i18n .../unit-02/topic-01.mdx:89-91: `میں ... کر سکتا ہوں` three times.
- i18n .../unit-02/topic-02.mdx:87-89: `میں ... کر سکتا ہوں` three times.
- i18n .../unit-02/topic-03.mdx:88-90: `میں ... کر سکتا ہوں` three times.

Style guide v4.7 allows exactly this sentence type to use the slash form, and the model unit
does: EFMP-301 Unit 4 topic-01.mdx:94-97 and topic-02.mdx:86-89 use `سکتا/سکتی ہوں`.
Repair: use `سکتا/سکتی` in these checklist lines. Elsewhere, keep the generic masculine only
where no neutral phrasing is available; the unit's repeated `بچہ ... کر سکتا ہے` can often be
rephrased as `بچے ... کر سکتے ہیں` without changing meaning.

## R3 - Pre-v4.7 register and the triggered rewrite (context for R1 and R2)

The Urdu unit was translated on 2026-11-07 (commit bb5621675) and its last content commit is
c4169b52d0504514748adb8cdd612682f024cba9, both before style guide v4.7 and D-2026-0119
(2026-12-24). D-2026-0119 item 6 orders each unit to be rewritten once its English review has
passed so that no unit is done twice. The English G3 sign-off for these exact inputs is dated
2026-12-27 (specs/content/efmp-407/tasks.md:120), so the register rewrite is now due. The
current text is understandable and mostly natural, but it is still the pre-v4.7 register and
the bracket and address rules above are unmet. A bounded register rewrite is the repair; it
should not change facts, numbers, hedges or sources.

## R4 - Unbanked and proposed terms still need an owner decision (advisory)

The G4 handoff (specs/content/efmp-407/reviews/unit-02/G4/translation-handoff.md) lists 25
working translations that are proposals, not bank entries, including `عملی` for behavioural,
`تبدیلی لانے والا سیکھنا` for transformative learning and `غیر معتبر` for unreliable. The
six declared key terms are bank-backed. The remaining terms should be resolved by the owner
while the register rewrite happens; the G5 reviewer must not change the bank.

## Consistent terminology that passed

- `تشخیص` is used for assessment as a concept; `جانچ` for an ordinary check (topic-01:44,
  topic-02:67, topic-03:52, 66, 100).
- `تشکیلی تشخیص` and `مجموعی جائزہ` follow the accepted bank pairs; `خود جائزہ` and
  `معیارِ جانچ` follow the bank.
- `ذخیرہ`/`بہاؤ`, `باز اثر کا چکر`, `متوازن کرنے والا چکر`, `نظام کی حد` and `تاخیر` are
  used consistently across topic-03 and fig-U2-6.ur.svg.
