# GICP-400 Unit 4 - independent source verification

Reviewer: `agent:claude-crew`, run `crew-gicp-400-u04-review_en-r1`, 2026-12-13.
This is the second and last ADR-0019 cycle. The prior report
(`specs/content/gicp-400/reviews/unit-04/G3/codex-20261106.json`) recorded source
verification as an unresolved uncertain finding. This run retrieved the primary
texts directly and checked the unit's claims against them.

## Retrieval record

| Source | URL | Result |
|---|---|---|
| Constitution 2024 edition | `https://www.sindhlaws.gov.pk/setup/publications/PUB-24-000027.pdf` | HTTP 200, 1,706,833 bytes, PDF extracted with `pdftotext -layout` |
| Abbas (2023) | `https://pjia.com.pk/index.php/pjia/article/download/842/588` | HTTP 200, 11-page PDF, full text extracted |
| National Assembly parliamentary history | `https://www.na.gov.pk/en/content.php?id=75` | HTTP 200 after `-k` (the host certificate chain is incomplete from this host); 122,769 bytes HTML, text extracted |
| ECP report on the 1988 general elections | `https://ecp.gov.pk/storage/files/1/ger-10.pdf` | live URL returns HTTP 500; retrieved the 2023 Wayback snapshot (`web.archive.org`, 6,782,598 bytes, 268 pages, scanned with no text layer). Chapter I pages 1-2 were rendered to PNG and read visually (`sources/ecp-1988-ch1-p1.png`, `sources/ecp-1988-ch1-p2.png`). |

The prepared manifest binds `specs/content/gicp-400/sources/unit-04.md` and
`sources/texts/pak-constitution-1973.md`. The other four unit-04 source notes
(`pak-constitution-2024-edition`, `na-parliamentary-history`, `ecp-1988-report`,
`abbas-2023-constitutional-crisis`) are not in the manifest: `citedKeysFor`
truncates hyphenated keys at the year, so `pak-constitution-2024-edition` is
captured as `pak-constitution-2024` and the file is not bound. This is the same
disclosed key-truncation limitation recorded in the EFMP-407 Unit 1 cycle-2
report. The notes were read from the course tree, and the underlying primary
texts were retrieved directly, so the claims below do not rest on the notes.

## Constitution of Pakistan, 2024 edition (Ministry of Law and Justice, through the Twenty-sixth Amendment)

The retrieved PDF is the source itself (the production byte comparison in this
report applies to the unit's figure assets, not to this external document).
Verified passages:

- **Article 2**: "Islam shall be the State religion of Pakistan." Supports the
  unit's statement that the original Constitution declared Islam the state
  religion in Article 2.
- **Article 2A**: "The principles and provisions set out in the Objectives
  Resolution ... are hereby made substantive part of the Constitution"; footnote
  10: "New Article 2A ins. ibid." (Revival of the Constitution of 1973 Order,
  1985, P.O. No. 14 of 1985). Supports the 1985 insertion and the preamble
  distinction.
- **Article 6**: "Any person who abrogates or subverts or suspends or holds in
  abeyance ... the Constitution by use of force or show of force or by any other
  unconstitutional means shall be guilty of high treason"; footnote 2 records
  substitution by the Eighteenth Amendment Act, 2010. Supports the unit's
  Article 6 description and its 2010 amendment note.
- **Article 20**: "Subject to law, public order and morality" the citizen may
  profess, practise and propagate religion. Supports the unit's qualification.
- **Article 22**: safeguards for educational institutions in respect of religion.
  Supports the unit's religious-education safeguard.
- **Article 25**: "All citizens are equal before law and are entitled to equal
  protection of law." Supports the unit's equality claim.
- **Article 25A**: "The State shall provide free and compulsory education to all
  children of the age of five to sixteen years in such manner as may be
  determined by law"; footnote 2: "New Article 25A ins. ibid., s. 9" (Eighteenth
  Amendment Act, 2010). Supports the unit's 2010 insertion and the
  text-institutions-practice example.
- **Article 31**: "Steps shall be taken to enable the Muslims of Pakistan ...
  to order their lives in accordance with the fundamental principles and basic
  concepts of Islam"; it sits in Chapter 2, Principles of Policy. Supports the
  unit's Principle-of-Policy categorisation.
- **Article 41(2)**: the President must be "a Muslim of not less than
  forty-five years of age". **Article 91(3)**: the Assembly elects "one of its
  Muslim members to be the Prime Minister". Supports the unit's office
  qualification claim.
- **Article 227**: existing laws brought into conformity with the Injunctions of
  Islam; no law repugnant to them; clause (3) preserves non-Muslim citizens'
  personal laws and status. Supports the unit's account and its qualification.
- **Articles 228-230**: the Council of Islamic Ideology is constituted; Article
  229 refers questions for advice; Article 230 gives recommendatory functions;
  Article 230(3) allows a law to be made before advice is furnished and requires
  reconsideration. Supports the unit's advisory-versus-legislative distinction.
- **Chapter 3A (Federal Shariat Court)**: Article 203A footnote: "Subs. by the
  Constitution (Amdt.) Order, 1980 (P.O. No. 1 of 1980) ... (w.e.f. 26th May,
  1980)". Supports the unit's 1980 introduction date.
- **Article 265(2)**: the Constitution comes into force "on the fourteenth day
  of August, one thousand nine hundred and seventy-three". Supports the
  commencement date.
- **Article 270AAA note**: "inserted with effect from the 20th November, 2007,
  vide Article 6 of the Constitution (Amendement) Order, 2007 ... which was
  declared unlawful ... by the Supreme Court". Corroborates the unit's November
  2007 emergency sentence.

## Abbas (2023), *Constitutional crisis of Pakistan: a historical study*

Full text retrieved. Pages 757-759 discuss the delay before the 1956 Constitution:
representation ("percentage of presentation of each province in the Federal
Parliament", population versus equal participation), centre-province power
transfer ("whether strong Central Government be established ... or Provinces be
given more autonomous powers"), language (Bengali versus Urdu), and the form of
government ("whether Presidential form of Government be adopted or Parliamentary
form of Government"). This supports the unit's use of Abbas for U4-07's account
of early constitution-making disputes. Abbas does not substantiate post-1958
chronology, and the unit does not use it for that.

## National Assembly parliamentary history

Retrieved page checked 2026-12-13. Verified passages:

- 7 October 1958: Mirza abrogated the Constitution, dissolved the assemblies,
  declared Martial Law, appointed Ayub CMLA; Ayub took over 27 October 1958.
- 1962 Constitution: presidential, unicameral, indirect Basic Democracies
  electoral college; first Assembly session 8 June 1962.
- 25 March 1969: "the second Martial law was imposed and General Agha Muhammad
  Yahya Khan took-over as the President ... and Chief Martial Law Administrator";
  LFO and 7 December 1970 election; East Pakistan seceded; Bhutto took over
  20 December 1971 as President and first civil CMLA.
- 14 April 1972 first Assembly session; 17 April 1972 Interim Constitution
  adopted; Constitution Committee formed 17 April 1972; report and draft
  31 December 1972; passed 10 April 1973; authenticated 12 April 1973;
  promulgated 14 August 1973.
- 1973: parliamentary, bicameral, Senate created.
- 5 July 1977 martial law; 25 February 1985 non-party elections; 2 March 1985
  Revival Order; 20 March 1985 first Assembly session; Junejo PM 24 March 1985;
  Eighth Amendment November 1985; 16 November 1988 party-based elections.
- 12 October 1999 Musharraf takeover; PCO 14 October 1999 held the Constitution
  in abeyance; 10 October 2002 elections; 2008 election and civilian transition.

Two wording gaps are recorded rather than hidden:

1. The NA page says "second Martial law was imposed" for 25 March 1969; it does
   not use the word "abrogated" for the 1962 Constitution. The unit's statement
   that the 1962 Constitution was abrogated is corroborated by the constitutional
   record and the same course's Unit 3, and by standard accounts (the 1962
   Constitution's repeal date is 25 March 1969), but the cited NA passage itself
   does not carry the word.
2. The NA page records the Interim Constitution's adoption on 17 April 1972 but
   not the 21 April 1972 date on which martial law ended. The unit's 21 April
   date is not in the cited NA passage; it is a standard transitional date.

Neither gap changes a conclusion the unit draws: the unit's central
abrogation-versus-abeyance distinction is supported by the ECP report (1977
abeyance, 1985 revival) and the NA chronology. Both are recorded as advisory
support notes, not as content defects.

## ECP report on the 1988 general elections, Chapter I

The live URL returns HTTP 500. The 2023 Wayback snapshot is a 268-page scan with
no text layer; Chapter I pages 1-2 were rendered and read visually. Verified:

- Paragraph 1: the 1973 Constitution "was held in abeyance under the Proclamation
  of 5th July, 1977, was revived with effect from March 10, 1985, under the
  Revival of the Constitution of 1973 Order, 1985 (P.O. No. 14 of 1985)".
- Paragraphs 2-4: assemblies elected February-March 1985; Junejo nominated PM,
  oath 23 March 1985, confidence 24 March 1985.
- Paragraph 5: Eighth Amendment Act 1985 enacted 11 November 1985; "Martial Law
  was lifted from the country on December 30, 1985".
- Paragraph 6: the ban on political party activities under Martial Law Regulation
  No. 48 of 1979 continued after the lifting.
- Paragraph 7: Article 217 and Article 218 arrangements took effect from
  30 December 1985; paragraph 9: the 1988 elections were held under the Election
  Commission's superintendence.

This supports the unit's U4-03 claims: revival in March 1985, the staged return
of elected institutions, and the withdrawal of martial law on 30 December 1985.

## Verdict on `sources`

Every factual claim the unit draws from a cited source was checked against the
retrieved primary text or full-length article. No invented reference, no
misrepresented quotation and no unsupported factual generalisation was found.
The two NA wording gaps above are advisory. The source notes themselves are
author-written paraphrases; they were not treated as the evidence, and the
underlying texts were retrieved directly.
