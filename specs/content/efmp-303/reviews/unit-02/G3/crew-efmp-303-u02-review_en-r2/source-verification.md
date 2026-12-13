# Source verification - EFMP-303 Unit 2 G3 cycle 2

Reviewer: `agent:claude-crew`, run `crew-efmp-303-u02-review_en-r2`.
Date: 2026-12-13. Scope: the English unit only.

The unit's `specs/content/efmp-303/sources/unit-02.md` declares `nep2009`, `nep2017` and
`gem-report2020` under `## Unverifiable sources`, with the note that the prose uses them for
title-and-catalogue-level support only and that specific claims are unchecked. For this cycle the
two government documents were actually retrieved and read at passage level, so their key claims
are no longer "unchecked". Both were served successfully on 2026-12-13.

## Retrieved documents

| Key | Document | Retrieval | Bytes | SHA-256 |
|---|---|---|---|---|
| nep2009 | Government of Pakistan, *National Education Policy 2009*, Ministry of Education, November 2009 | `https://media.unesco.org/sites/default/files/webform/r2e002/a9a9a5c08261acdc4d1cff930054a63dd4b44a6d.pdf`, HTTP 200, 2026-12-13 | 1,417,935 | `3f59cae6f3d28432af378e158a5663f05159ed9624385b76ab4d896592f65088` |
| nep2017 | Government of Pakistan, *National Education Policy 2017-2025* (draft), Ministry of Federal Education and Professional Training | `https://drive.google.com/uc?export=download&id=1ioRLNFXDElnVo87ATTQdz32FT2c2EeKn`, HTTP 200, 2026-12-13 | 2,995,354 | `4d62ccd11989f418f09a0f42be2aba9a5802b9011ac640a965231215dcc03f47` |

The PDFs are scratch downloads kept outside the repository (`.crew/scratch/`); the hashes above
identify the exact bytes read. Text was extracted with `pdftotext -layout` and searched.

## Passage-level checks against nep2009

- Para 55, Policy Action 1 (PDF p. 12): "Provinces and Area Governments shall affirm the goal of
  achieving universal and free primary education by 2015 and up to class 10 by 2025." Supports the
  unit's class-10 access theme (topic-02.mdx:41) and shows the policy's own target date for class 10
  was 2025, not an immediate right.
- Para 57, Policy Action 1 (PDF p. 13): "The Government shall commit to allocating 7% of GDP to
  education by 2015 and necessary enactment shall be made for this purpose." This is the unit's
  seven-per-cent claim. The policy's date is **by 2015** (six years after the November 2009 issue),
  not "within ten years". See finding F1.
- Para 147 (PDF p. 54): "the current document has not been bounded by a time frame... Time frames
  will be determined by the implementation plans and not by policy except where Pakistan is committed
  to International agreements." This further undercuts a "within ten years" policy target.
- Para 6 (PDF p. 18): "Decentralisation shall be pursued at each level of governance to devolve
  decision making closer to the point of implementation and shall eventually move to the school
  level." Supports the governance/devolution theme (topic-02.mdx:45,55).
- Para 56 (PDF p. 13): the current outlay of 2.7% of GDP and the need for a higher allocation.
  Supports the spending context (topic-02.mdx:57,71).
- Para 69 and the public-private chapter (PDF p. 18): "Public-Private-Partnership in the education
  sector" and grant-in-aid to philanthropic institutions. Supports topic-02.mdx:56.
- Para 86 (PDF p. 29): Islamiyat as a compulsory core subject. Supports the 1979 curriculum claim
  only indirectly; the 1979 policy itself is not in the bundle.
- Paras 113-116 (PDF pp. 34-35) on rote learning and assessment: "the practice of rote learning
  which stops the mental growth of the child" and work on assessment. Supports the curriculum and
  examination reform theme (topic-02.mdx:53).

## Passage-level checks against nep2017 (draft, 2017-2025)

- Title page: "National Education Policy 2017-2025". Chapter 1 (PDF p. 4) describes a review
  "in the perspective of 18th Amendment" and the insertion of Article 25-A. Supports topic-03.mdx:37,47.
- Chapter 2, Goals (PDF p. 10): the goals are grouped under eight headings: Character building;
  Meeting Learning Needs; Pakistani Nationhood and National Integration; Right to Education:
  Expanding Access; Quality of Education & Institution Building; Enhancing Education Budget;
  Science and Technology; Harmonization of Curriculum and Standards. The only "pillars" the
  document names are three: "Taleem... Tarbiya... and Tazkyya... are three pillars of the policy"
  (PDF p. 10). **No five-pillar framework appears anywhere in the document.** See finding F2.
- Chapter 2, Key Areas (PDF pp. 15-16): a 29-item list (ideology-based vision, character building,
  ECD, primary, elementary, non-formal, TVET, technical stream, trade schools, capacity building,
  curriculum reforms and standard setting, literacy and lifelong learning, and so on). No five
  pillars.
- Curriculum: "rote memorization instead of activity based learning" (PDF p. 40) and "shift away
  from testing of memory to assessment of comprehension, application, critical thinking and problem
  solving skills" (PDF p. 134). Supports topic-03.mdx:51-57.
- Quality assurance: "Setting of minimum National Standards" (PDF p. 16), "Establishment and
  strengthening of Accreditation Council" (PDF p. 19), national assessments and accountability
  (chapter 20). Supports topic-03.mdx:59-66.
- Priorities: literacy and non-formal education (chapter 5), technical and vocational education
  (chapter 12), higher education (chapter 13). Supports topic-03.mdx:70-76.
- "quality education for all" appears in the SDG 4 discussion (PDF pp. 166, 174) and as
  "extending quality education to all" (PDF p. 148), not as the policy's named vision. The
  document's own vision is "Pakistan Vision 2025". See advisory A-3.

## Other checks

- The early-policy narrative (topic-01) is attributed to Khan (2018) and `gem-report2020`. Khan
  (2018) is a course-guide reading-list title with no bound text; `gem-report2020` is declared
  unverifiable and its text was not retrieved. Those claims remain unverified, as the declaration
  states, and are not counted as failures here.
- The 1998 four-per-cent GDP claim (topic-01.mdx:54) is not in the retrieved NEP 2009 or NEP 2017
  texts under that attribution; it rests on the declared-unverifiable sources. Not counted as a
  failure, but it is uncorroborated.

## Result

Two cited-source defects (F1, F2) are recorded in the report. The remaining retrieved-source
claims are supported. The `## Unverifiable sources` declaration understates retrievability for
`nep2009` and `nep2017`: both full texts were obtained on 2026-12-13. That is recorded as
advisory A-4.
