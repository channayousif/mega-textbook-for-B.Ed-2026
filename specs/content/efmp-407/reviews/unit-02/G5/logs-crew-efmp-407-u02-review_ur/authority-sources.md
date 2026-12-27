# EFMP-407 Unit 2 - G5 authority and source applicability

Reviewer: agent:claude-crew. Run: crew-efmp-407-u02-review_ur. Date: 2026-12-27.

## Authority

The approved guide maps Unit 2 to weeks 3-4 and to the three sub-topics 2.1, 2.2 and 2.3
(specs/content/efmp-407/content-spec.md:137-161). The Urdu unit keeps that scope: the three
topic titles are the Urdu forms of the approved English titles (topic-01.mdx:22,
topic-02.mdx:22, topic-03.mdx:22), and the four leaf sub-topics appear under the same
explanation headings. The course outcomes SLO:EFMP-407-2-1 and SLO:EFMP-407-2-2 are retained
in frontmatter and in the index prose (index.mdx:38-41). Nothing in Urdu widens the guide to
another unit or narrows it to one sub-topic.

## English dependency

The signed-path G5 dependency is the accepted G3 record for the exact English inputs:
specs/content/efmp-407/reviews/unit-02/G3/20261227T142212Z-g3-desk-5167d84b.json, listed as
the certified G3 row in specs/content/efmp-407/tasks.md:120. I recomputed the G3 input
manifest with `inputManifest('.', 'EFMP-407', 2, 'G3')`: it is identical to the report's
99-entry manifest, so the English bytes the G3 sign-off reviewed are the bytes this review
compares. Note for the host: that G3 record is a human desk sign-off, not a detached
Ed25519-signed report, so `acceptProvisionalReport` on a G5 pass would not validate it. This
review records the dependency as satisfied on the human path and does not certify anything.

## Source claims retained in Urdu

The bound sources file maps three sources to the four sub-topics
(specs/content/efmp-407/sources/unit-02.md:7-9). The Urdu prose keeps each claim within the
bound excerpt:

- UNESCO (2017) for the three domains, the eight cross-cutting competencies and the
  systems-thinking competency. Urdu topic-01.mdx:36 and topic-03.mdx:48 keep the page
  locators (2017, pp. 10-11 and p. 10) and the attribution. The eight-competency table
  (topic-01.mdx:48-57) marks the classroom examples as author-created, matching the English
  disclosure at topic-01.mdx:46.
- Maurer and Bogner (2019) for the EE/ESD overlap and contested boundary
  (sources/texts/maurer-bogner-2019.md, excerpt and limits). Urdu topic-02.mdx:34 keeps the
  2019 citation, the "contested boundary" point and the explicit limit that the study is not
  evidence about Sindh schoolchildren. The "overlapping traditions, not two sealed boxes"
  line is within the source's introduction as summarised in the bound note.
- UNESCO (2024) for transformative learning with reflection and multiple perspectives
  (sources/unit-02.md:9). Urdu topic-03.mdx:34 keeps the 2024 source, the reflection and
  perspectives link and the official PDF link. The four-step classroom cycle is labelled an
  author-created scaffold at topic-03.mdx:38, matching the English label at line 38.

## Hedges and qualifications

No Urdu passage hardens a source's uncertainty. Examples checked:

- topic-01.mdx:34 keeps `یہ حالات کے مطابق ڈھالنے کی رہنمائی ہے` for "guidance to adapt".
- topic-02.mdx:34 keeps `یہ باہم ملتی روایتیں ہیں، دو بند خانے نہیں` and the negative limit
  on generalising to Sindh pupils.
- topic-03.mdx:36 keeps `شاید` (perhaps) and `ہو سکتا ہے` (may) for the two storage
  explanations; the English "Perhaps ... may" is preserved.
- topic-03.mdx:54 keeps `یہ وعدہ نہیں کہ مرمت لازماً مستقبل کا خاص ذخیرہ یقینی بناتی ہے`,
  matching "rather than promise that a repair guarantees a particular future stock".
- The model limitations in topic-03.mdx:50, 52 and 66 (fictional quantities, not
  measurements; model not a survey or engineering plan) are preserved.

## Sources checked, not fetched again

The G3 sign-off and the bound source notes record the retrieval checks of 2026-11-07. This
review verified that the Urdu claims stay inside those notes; it did not re-fetch the
publisher pages, and a URL resolving is not source verification. No new source is introduced
by the Urdu unit. `check:source-floor` exits 0 for the unit.
