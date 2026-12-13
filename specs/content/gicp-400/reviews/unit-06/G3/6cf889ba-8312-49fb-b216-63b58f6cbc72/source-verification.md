# GICP-400 Unit 6 - independent source verification

Reviewer: `agent:claude-crew`, run `crew-gicp-400-u06-review_en-r1`, 2026-12-13.
This is the second and last ADR-0019 cycle. The prior report
(`specs/content/gicp-400/reviews/unit-06/G3/fcfc9788-9bcf-40ed-8d5e-73e82260e6d1.json`)
recorded `sources` as an unresolved uncertain finding. This run retrieved the
primary texts directly and checked the unit's claims against them.

## Retrieval record

| Source | URL | Result |
|---|---|---|
| Constitution transcription (Articles 50, 51, 52, 59, 68, 90, 91, 92, 95, 97, 99, 101, 106, 142, 143, 154, 160, 172, 175, 175A, 175B, 175E, 175F, 175H, 175I, 179, 185, 189, 192, 199, 203, 203D, 209, 232, 239, 246, 247) | `https://www.pakistani.org/pakistan/constitution/` and the Part 2-7, 10-12 chapter pages | HTTP 200, text extracted and read 2026-12-13 |
| Constitution (Eighteenth Amendment) Act, 2010 | `https://www.pakistani.org/pakistan/constitution/amendments/18amendment.html` | HTTP 200, 248,050 bytes, text extracted and read |
| Constitution (Nineteenth Amendment) Act, 2010 | `https://www.pakistani.org/pakistan/constitution/amendments/19amendment.html` | HTTP 200, 29,888 bytes, text extracted and read |
| Constitution (Twenty-fifth Amendment) Bill, 2018, as passed by the Senate | `https://www.senate.gov.pk/uploads/documents/1528343985_133.pdf` | HTTP 200, 392,086 bytes, 4 pages, text extracted and read |
| Hussain and Kokab (2012), *Asian Social Science* 8(1) | `https://ccsenet.org/journal/index.php/ass/article/download/11145/9786` | HTTP 200, 183,330 bytes, full text extracted and read |
| Ashfaq, *Nadeem Ahmed v. Federation of Pakistan* PLD 2010 SC 1165 (LUMS case note) | `https://sahsol.lums.edu.pk/sites/default/files/2025-10/Nadeem%20Ahmed%20v.%20Federation%20of%20Pakistan%20-%20PLD%202010%20SC%201165.pdf` | HTTP 200, 280,775 bytes, 4 pages, text extracted and read |
| FAFEN daily factsheet, 27 May 2018 | `https://fafen.org/kp-assembly-passes-constitutional-amendment-to-merge-fata-with-province/` | live URL HTTP 404; retrieved the 2025-03-21 Wayback snapshot (HTTP 200), text extracted and read |
| Constitution (Twenty-fifth Amendment) Act, 2018 (Act 37 of 2018), official text | Ministry of Law and National Assembly candidate URLs | HTTP 404 / connection failure; still unretrieved (see findings) |

The prepared manifest binds `specs/content/gicp-400/sources/unit-06.md` and five
excerpt files (`pak-constitution-1973`, `pak-constitution-amended-2025`,
`pak-18th-amendment-2010`, `pak-19th-amendment-2010`,
`pak-25th-amendment-2018`). Three further notes (`hussain-kokab-2012-18th`,
`sahsol-nadeem-ahmed`, `fafen-2018-kp-fata`) are not in the manifest because
`citedKeysFor` truncates hyphenated keys at the year. The notes were read from
the course tree and the underlying texts were retrieved directly, so the checks
below do not rest on the notes.

## Claim-by-claim check against the retrieved texts

### Constitution (current text to the Twenty-seventh Amendment, 2025)

- **Article 50**: Parliament is "the President and two Houses ... the National
  Assembly and the Senate". Supports topic-01.mdx:34 and MCQ 1.
- **Article 51**: 336 seats (266 general, 60 women, 10 non-Muslim); voting at
  eighteen (51(2)(b)); seat allocation by population under the last published
  census, with Punjab 173, Sindh 75, Balochistan 20, Khyber Pakhtunkhwa 55 and
  the Federal Capital 3. Supports topic-01.mdx:40-45 and MCQ 2.
- **Article 59**: 96 members. Each Province elects 14 general, 4 women,
  4 technocrats and 1 non-Muslim (23 each), and the Federal Capital elects 4.
  Supports topic-01.mdx:40-45 and the worked example at topic-02.mdx:45.
- **Article 41**: the President is Head of State and represents the unity of the
  Republic, elected by an electoral college. Supports topic-01.mdx:67 and MCQ 4.
- **Article 48(1)**: the President acts on the advice of the Cabinet or the
  Prime Minister. The transcription prints "after fifteen days"; section 15 of
  the Eighteenth Amendment Act and Hussain and Kokab print "within fifteen
  days". The unit uses "within" and the sources file discloses the discrepancy
  (sources/unit-06.md:7). Supports topic-01.mdx:75 and MCQ 3.
- **Article 48(2)**: the President acts in discretion where the Constitution
  so provides. Supports topic-01.mdx:81.
- **Article 58**: the substituted Article 58(2) permits dissolution in
  discretion only where a no-confidence vote has passed and no other member
  commands a majority. The former wider Article 58(2)(b) route is gone.
  Supports topic-01.mdx:81 and the Eighteenth Amendment row.
- **Article 90(1)**: executive authority is exercised in the President's name by
  the Federal Government (Prime Minister and Federal Ministers), acting through
  the Prime Minister, "who shall be the chief executive of the Federation".
  Supports topic-01.mdx:69 and MCQ 3.
- **Article 91**: the Prime Minister is elected by a majority of the total
  membership of the National Assembly; the Cabinet is collectively responsible
  to both Houses. Supports topic-01.mdx:51,69 and MCQ 4.
- **Article 92(1)**: ministers are appointed by the President on the Prime
  Minister's advice; the Cabinet strength is capped at eleven per cent of the
  total membership of Parliament. Supports topic-01.mdx:69,79.
- **Article 95**: a no-confidence resolution is moved by not less than twenty
  per cent of the total membership and passed by a majority of the total
  membership. Supports topic-01.mdx:83.
- **Article 97**: federal executive authority extends to matters on which
  Parliament may legislate. Supports topic-01.mdx:93.
- **Article 99(1)**: all executive actions are expressed in the President's name.
  Supports topic-01.mdx:77,89.
- **Article 175**: the courts are the Federal Constitutional Court, the Supreme
  Court, a High Court for each Province and for Islamabad, and other courts
  established by law. Supports topic-01.mdx:97.
- **Article 175A**: the Judicial Commission nominates; the President appoints on
  the Prime Minister's forwarding. Supports topic-01.mdx:119.
- **Article 175B**: the Federal Constitutional Court has an equal number of
  judges from each Province. Supports topic-01.mdx:109.
- **Article 175E(1)-(2)**: original jurisdiction, to the exclusion of every other
  court, in a dispute between governments, and declaratory judgments only.
  Supports topic-01.mdx:107,115 and MCQ 5.
- **Article 175E(3)**: Fundamental Rights questions of public importance, on
  application by a person, without prejudice to Article 199. Supports the
  Federal Constitutional Court row.
- **Article 175F**: appellate jurisdiction. **Article 175H**: advisory
  jurisdiction on a presidential reference. **Article 175I**: retirement at
  sixty-eight. **Article 179**: Supreme Court retirement at sixty-five.
  **Article 189(1)**: a Federal Constitutional Court decision binds all other
  courts including the Supreme Court; **189(2)**: a Supreme Court decision
  binds all other courts except the Federal Constitutional Court. Supports the
  court table and topic-01.mdx:106-120.
- **Article 199**: a High Court may act where no other adequate remedy is
  provided by law. **Article 203**: a High Court supervises subordinate courts.
  **Article 203D**: the Federal Shariat Court examines whether a law is
  repugnant to the Injunctions of Islam. **Article 209**: the Supreme Judicial
  Council. **Article 68**: no discussion in Parliament on the conduct of a
  judge in the discharge of duty. Supports topic-01.mdx:103-121 and RRQ 4-5.
- **Article 239**: two-thirds of the total membership of each House; no joint
  sitting; clause (4) requires the Province's own two-thirds where its limits
  would change; clause (5), substituted by the Twenty-seventh Amendment, adds
  "any judgment of any court"; clause (6) declares no limitation on the
  amending power. Supports topic-02.mdx:34-55 and MCQ 6-8.
- **Article 101(2)**: the Governor must be a registered voter and resident of
  the Province. **Article 106**: Khyber Pakhtunkhwa has 145 seats (115 general,
  26 women, 4 non-Muslim). **Article 142**: the Concurrent List is omitted;
  criminal law, procedure and evidence are shared; other matters not in the
  Federal List go to the Provinces. **Article 143**: a valid federal law
  prevails over a conflicting provincial law. **Article 154(3)**: the Council
  of Common Interests meets at least once in ninety days. **Article 160(3A)**:
  a Province's share in each Award shall not be less than in the previous
  Award. **Article 172(3)**: mineral oil and natural gas within a Province or
  its adjacent territorial waters vest jointly and equally in the Province and
  the Federation. **Article 232**: a Provincial Assembly resolution is required
  for an emergency on internal disturbance. Supports topic-02.mdx:94-106 and
  the federalism table.
- **Article 246(d)**: the former Federally Administered Tribal Areas merge into
  Khyber Pakhtunkhwa and the Provincially Administered Tribal Areas into their
  Provinces. **Article 247**: omitted by the Twenty-fifth Amendment (note:
  "omitted by Constitution (Twenty-fifth Amendment) Act, 2017 (37 of 2018),
  Sect. 9, with effect from May 31, 2018"). Supports topic-02.mdx:83-88.

### Eighteenth Amendment Act, 2010

- Preamble: the Provinces have "an equitable share in the Federation". Section
  2 repeals the Seventeenth Amendment and declares the Legal Framework Order
  2002 without lawful authority. Section 3 substitutes the Article 1 names
  (Balochistan, Khyber Pakhtunkhwa, Sindh). Section 4 widens Article 6. Section
  15 inserts "within fifteen days" and "within ten days" into Article 48.
  Section 49 amends Article 142. Sections 54-55 reshape the Council of Common
  Interests and insert Article 154(3) "at least once in ninety days". Section 59
  inserts Article 160(3A). Section 65 inserts Article 172(3). Section 67 inserts
  Article 175A. Section 86 inserts the Provincial Assembly resolution into
  Article 232. Assent received 19 April 2010. All unit claims match.

### Nineteenth Amendment Act, 2010

- Passed by the National Assembly 22 December 2010 and the Senate 30 December
  2010; assented 1 January 2011. Section 4 substitutes "four" for "two" in the
  Commission's judicial members and requires the Committee's recorded reasons
  for not confirming a nomination by three-fourths. Sections 2-3 provide for the
  Islamabad High Court; section 7 amends Article 246. All unit claims match.

### Twenty-fifth Amendment Bill, 2018 (as passed by the Senate)

- Section 3 reduces the National Assembly from 342 to 336. Section 4 reduces
  the Senate from 104 to 96 and omits the FATA paragraph. Section 6 sets Khyber
  Pakhtunkhwa at 145 seats. Section 8 adds Article 246(d) (merger). Section 9
  omits Article 247. The Statement of Objects and Reasons says the Bill brings
  the people of the tribal areas into the mainstream. All unit claims match.
  The official Act PDF remains unretrieved; the Act number (37 of 2018) and the
  31 May 2018 date are taken from the transcription's amendment notes, as
  sources/unit-06.md:17 discloses.

### Hussain and Kokab (2012)

- Abstract: the Amendment followed "consensus of a committee represented by all
  political parties in the parliament". Section 3: rights to education, fair
  trial and information, and a State duty for ages 5 to 16. Section 6: the
  discretionary dissolution power in 58(2)(b) was deleted. Section 12: the
  Concurrent List was abolished and handed to the Provinces; autonomist parties
  were dissatisfied (some wanted only four federal subjects); centrist voices
  objected; the Provinces took on new costs. Section 14: the renaming of the
  NWFP became contentious and the judicial appointment procedure was
  controversial. The paper says the Council of Common Interests meets at least
  once in thirty days, while Article 154(3) says ninety days; the unit uses the
  Article and the sources file discloses the difference. All unit claims match.

### LUMS case note and FAFEN

- The case note records that the challenge rested on judicial independence, the
  Court did not strike the provision down, and on 30 September 2010 it referred
  the matter back to Parliament with two recommendations (two to four judges;
  recorded reasons). It argues the Nineteenth Amendment rendered the Committee
  ineffective, and that a majority in District Bar Association (2015) held that
  amendments could be reviewed. Supports topic-02.mdx:55,75-81.
- FAFEN's 27 May 2018 factsheet records 92 votes for and seven against in the
  Khyber Pakhtunkhwa Assembly. Supports topic-02.mdx:53.

## Verdict on `sources`

Every taught claim the unit draws from a cited source was checked against the
retrieved primary text or full-length article. No invented reference, no
misrepresented quotation and no unsupported factual generalisation was found.
The two residual limitations are recorded as advisories: the official
Twenty-fifth Amendment Act PDF is unretrieved (its substantive content is
verified from the Senate bill, and the unit discloses the limit), and the
Hamid Khan print monograph is declared under `## Unverifiable sources` with no
taught claim resting on it.
