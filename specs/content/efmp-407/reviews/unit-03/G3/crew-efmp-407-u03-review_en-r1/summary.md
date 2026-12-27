# G3 English review - EFMP-407 Unit 3, cycle 2

**Disposition: escalate.** Nine blocking findings are open and this was the second and last cycle
under ADR-0019, so the owner must authorise any further repair and review. Advisory and unsigned; G3
stays open.

- Reviewed commit: `ceadc00c974557a5cf8e74ef7655601a2c0c7c37`. The live site served the same commit, and all 12 English SVG files matched.
- Prior report: `specs/content/efmp-407/reviews/unit-03/G3/20261127T192818Z-g3-desk-e0063ce6.json`, with the detail in `specs/content/efmp-407/reviews/unit-03/G3/20261107-codex/summary.md`.
- Earlier findings: F2, F3, F5, F6 and F7 are closed. F4 is closed as worded, but the source texts it asked for exposed B3 and B4. F1 is still open, as B1.

| Criterion | Result |
|---|---|
| authority | pass |
| sources | fail |
| coverage | pass |
| assessment | fail |
| accessibility | fail |
| readability | pass |
| pedagogy | pass |

## Open findings

- **blocking** - B1 (carries F1, still open in a new form). The national framework is online and contradicts the unit. The Planning Commission's February 2018 summary (pc.gov.pk, 26 pages) puts poverty reduction in Category II; topic-02.mdx puts SDG 1 in Category 1. The tier names, the full list of 17 goals by tier and the stated rationale are not in the document. Same error: MCQ 6 stem and guidance, RRQ 5 guidance, Topic 3.2 check item 2 and Summary. The 'not currently retrievable' note in topic-02.mdx and sources/unit-03.md is no longer true. REPAIR: rewrite the tiers, reasons and items from the document, name only the goals it lists, cite its URL, and replace the note and the Unverifiable sources entry.
- **blocking** - B2. The Framework is confused with the 2016 resolution. topic-02.mdx Misconception 1 says Pakistan established its Framework 'through a unanimous parliamentary resolution in 2016'; unit-assessment.mdx:30 says the Framework was 'adopted unanimously by the National Assembly in 2016'. The Assembly adopted the SDGs in 2016; the Framework is a separate 2018 document prepared for the National Economic Council. REPAIR: separate the two events in both places.
- **blocking** - B3. Quotations in two bound source notes are not in the published works. None of the nine phrases tested from sources/texts/khoo-jorgensen-2021.md is in the article, and none of the eight tested from sources/texts/akkari-maleq-2020-gce.md is in the book, although both notes print them in quotation marks with page numbers. REPAIR: replace both notes with real passages from the open-access texts (links in sources-check.md) and recheck every claim that rests on them.
- **blocking** - B4. Claims credited to sources that do not make them. topic-01.mdx: Khoo and Jorgensen on 'all three domains' (the article never mentions the domains); the 5 Ps credited to Purvis et al. and UNESCO 2017 (they come from the UN 2030 Agenda preamble, which is not cited, and which does not assign goals to the Ps); UNESCO 2017 on rote learning worsening social divides. topic-03.mdx: Akkari and Maleq 'decisively refute' the loyalty conflict (the book is more cautious), and ESD and GCED 'converge' (the article says this cannot be assumed). REPAIR: cite the UN resolution for the 5 Ps, soften or remove the other attributions, and correct coverage/unit-03.md row U3-01 to Purvis.
- **blocking** - B5. Article 25-A is misstated. topic-02.mdx calls it 'a direct legal obligation of the provincial governments' and RRQ 6 guidance says education is 'an exclusively provincial responsibility under Article 25-A'. The article says 'The State shall provide' and does not name the provinces; the devolution came from the 18th Amendment. RRQ 6 awards a mark on this wording. REPAIR: state the two provisions separately, correct the key, and add the Constitution to the unit's sources.
- **blocking** - B6. Unsupported Sindh detail is presented as reported fact. topic-02.mdx says that, 'As reported in the framework and provincial planning documents', the Support Unit integrates sustainability into teacher training at Government Elementary Colleges of Education. Neither the national nor the Sindh framework says this. The Figure 3.3 caption likewise says 'as reported in the framework document' for a school tier and teacher education line the document does not contain. REPAIR: use the roles in the Sindh SDGs Framework (planning and budgeting support, district plans) and caption Figure 3.3 as the authors' own summary.
- **blocking** - B7. A required assessment item is missing. The approved blueprint (content-spec.md, Unit 3) requires an Evaluate-level item asking the learner to judge how far one Pakistani textbook lesson serves SDG 4.7. ERQ 1 is a critique and redesign labelled Analyze, and the Topic 3.1 task asks for analysis and changes; neither asks for that judgement. REPAIR: reword ERQ 1 to ask 'how far', label it Evaluate, and add a rubric criterion for a reasoned judgement.
- **blocking** - B8. Figure 3.4 cannot be recovered without sight. Its five goals, challenges and school actions appear only in the image; the alt text says a table exists but not what it holds. The Topic 3.2 activity tells learners to choose goals from this figure. The figure also calls SDG 5 and SDG 13 'priority' goals without showing their categories. REPAIR: put the table in the page as text (or a full description) and add each goal's category.
- **blocking** - B9. Figures 3.2 and 3.5 do not show what their alt text says. In Figure 3.2 the text of four strand boxes runs past the box edges in the inspected render (one line crosses into the central box), and the three learning dimensions have no link to the centre although the alt text says they are linked. In Figure 3.5 the local-global pair has no link to the domains it is said to bridge. The live files match the repository, and measure-figure-text passes because it checks only the drawing edge. REPAIR: widen the boxes or wrap the text, and draw the missing links.
- **uncertain** - U1. UNESCO (2015) could not be read here: the catalogue record opens but the PDF returned HTTP 403. The definition in topic-03.mdx and MCQ 8 and the page numbers in its bound note are unverified. The unit does not declare this source as unavailable because its note records a successful download on 2026-11-10.
- **advisory** - A1. The MCQ key is B in eight of ten items and never A or D. In items 6, 8, 9 and 10 the wrong options are extreme, so the answer can be found without knowing the unit. Spread the key and write believable distractors.
- **advisory** - A2. Bloom labels: RRQ 2 ('State') is recall but is labelled Understand; RRQ 10 ('Design') asks for more than Apply. MCQ 4 guidance describes watering plants and clean vessels, not the testing and planting in the stem.
- **advisory** - A3. The Target 4.7 quotation is on printed p. 8 of UNESCO (2017), not p. 7. The figures for out-of-school children, greenhouse gas share and the 2022 floods have no citation. A National Assembly resolution is called 'legislative' in topic-02.mdx and in MCQ 5 guidance.
- **advisory** - A4. RRQ 10's model activity asks Grade 7 pupils to tell a partner about a time they felt excluded. Offer a safer choice and let pupils pass.
- **advisory** - A5. 'Ecological integrity' in the Topic 3.3 activity is still undefined (rest of F6 is closed). concepts/unit-03.md maps RRQ-03, a 5 Ps item, to the three learning domains.
- **advisory** - A6. Further reading links in all three topics use the bare URL as link text.

## Closed findings

- F2 (earlier report): closed. SDG 5 is Category 2 in the topic, MCQ 7, RRQ 7 and ERQ 4, which agrees with the framework.
- F3 (earlier report): closed. Desktop, 360px and print-media checks ran on the live build of the reviewed commit with 0 defects from the script. Print was measured in print emulation; no PDF was produced, as the brief directs.
- F4 (earlier report): closed as worded. UNESCO 2015 and Purvis are now in the source list, the author commit is known and source texts were obtained. What those texts showed is reported in B3, B4 and U1.
- F5 (earlier report): closed. Target 4.1 wording, ESD and GCED balance, formative labels and zero-mark rules are repaired.
- F6 (earlier report): closed as blocking. The named phrases were removed or defined; one leftover is in A5.
- F7 (earlier report): closed. The case is labelled fictional, its figures are labelled invented, and filter limits, safe treatment and adult supervision are stated.

## Limits

- The national framework PDF was read as text through a fetch service, because this host could not verify the site's TLS certificate chain.
- The UNESCO (2015) PDF could not be read.
- The 360px full-page screenshot of Topic 3.2 shows Figure 3.4 blank because the image had not loaded when it was taken. The desktop render shows it, and the file is served correctly.
- The Urdu mirror was not reviewed. It carries the same content, so repairs must be made in both languages.

Evidence: [assessment solve](assessment-solve.md), [source check](sources-check.md), `logs/`, `render/`.
