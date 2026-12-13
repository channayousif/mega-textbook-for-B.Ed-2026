# GUHQ-301 Unit 7 - G3 English review summary

- Reviewer: agent:claude-crew (crew job guhq-301-u07-review_en), independent of the author run
  crew-job:guhq-301-u07-author. Model: LongCat-2.5 (Claude Code crew session; exact deployment
  version unavailable).
- Disposition: **pass** (advisory). All seven G3 criteria are verified and satisfied on the
  content, all seven required commands exit 0 (including `render-review`), and there is no
  unresolved blocking or uncertain finding. Nine advisory findings are recorded for the next
  author; none blocks.
- Rendered input: production https://textbook.com.pk, deployed SHA
  74233ba533ac6e68d5d5240a7cb154158864d294. `git diff --quiet <deployed-sha> HEAD --
  docs/semester-3/guhq-301/unit-07/ static/img/figures/guhq-301/unit-07/` exits 0, so the live
  site is this review's rendered input even though HEAD
  (c52fe010040dca0684985b5bbd668b2c68c39f72) differs from the deployed SHA. No local build,
  dev server or browser run against a local server was used.

## Criterion outcomes

| Criterion | Status | Basis |
|---|---|---|
| authority | pass | Guide Unit 07 leaves 7.1-7.3 and 7.6 (3rd 2026.txt:208-217) match content-spec Unit 7 checklist U7-01..04, the four Explanation headings in topic-01.mdx, and coverage/unit-07.md. The guide's repeated Unit 06 heading is the documented drafting-note 2 slip; the G1 spec's title "Integrated Practice and Application" is used. |
| sources | pass | Every cited work was retrieved and read: Quran.com API Uthmani and Saheeh International for all 16 cited verse sets; the Quranic Arabic Corpus word-by-word and morphology for 103:1-3 and 2:255; the Lark, Kadir and Dukes PDFs; the arXiv abstract. The 103 and 2:255 parsing is corpus-accurate (see source-checks.md). The Lark spectrum and the Kadir generality rule support the unit's claims. Advisory metadata defects in sources/unit-07.md and Further reading (F1, F2, F3, F9). |
| coverage | pass | All four leaves are taught and assessed; reading 3 + 16 + 10 = 29 min, inside the 20-32 band; four figures on the topic plus the banner, including the required flowchart and concept map; concept graph present and consistent. |
| assessment | pass | 10 MCQ / 10 RRQ / 5 ERQ. Independent MCQ key A B A C A D B A C B equals the supplied key 10/10; key balance A3/B3/C2/D1; RRQ and ERQ rubrics valid, sum to 10, and cover Analyze and higher; ERQ 5 is the spec's Create item and integrates earlier units. |
| accessibility | pass | `render-inspect` exits 0 with 0 defects: no heading jumps, no missing alt, no document overflow at 1280 or 360, no print clipping, every figure served and fitted at 360 and A4. `measure-figure-text` exits 0 in normal and `--ci-fonts` modes on all six English SVG variants. Advisories: bare-URL anchors (F4) and unlabelled "Figure 7.1/7.2/7.3" references (F5). |
| readability | pass | HSC register; technical terms (tajwid, makharij, sifat, waqf, 'alamat al-waqf, tadabbur, 'amal, al-'ibrah bi 'umum al-lafz, majrur, ism inna, lam al-muzahlaqa, form VI) are defined at first use; no em dash (gate exit 0). |
| pedagogy | pass | Classroom situation -> explanation -> worked al-Asr and Ayat al-Kursi examples -> misconception corrections -> activity -> retrieval -> self-assessment -> practicum -> summative task. The activity's steps sum to its stated 35 minutes and are feasible in a Pakistani/Sindhi classroom. |

## Findings (all advisory, unresolved)

- F1 (sources): `sources/unit-07.md` verse list is incomplete and overstates. It omits
  38:29, 83:1-3, 17:23-24, 4:36, 30:21, 42:38, 49:11-12 (it lists only 49:12) and 107:1-7, and
  it lists 1:1-7, which no unit-07 file cites. The sentence "Every Qur'anic verse the unit
  quotes or cites (...)" is therefore false. The "English quotations are under 15 words"
  claim is also false (3:159 is about 28 words, 2:255 about 22, 38:29 16).
- F2 (sources): Further reading bibliographic errors. The Lark article is "Comparative
  Assessment of Literal vs. Interpretive Approaches in English Translations of the Glorious
  Quran" by Asim Mahdi Al-Hilali (not "The spectrum of translation approaches..." by
  "A. J."); the Dukes paper is on proceedings pages 1822-1827 (not 278-283).
- F3 (sources): the 2:255 "Saheeh International" quotation reads "the Sustainer of [all]
  existence", which matches the quranx "Sahih Intl" edition but not the Quran.com translation
  20 text named in sources/unit-07.md ("the Self-Sustaining"). Re-quote the cited edition or
  cite the edition used.
- F4 (accessibility): Further reading uses bare URLs as anchor text (6 links; render log
  `bareUrlLinks=6`).
- F5 (accessibility/readability): the in-text references "Figure 7.1", "Figure 7.2" and
  "Figure 7.3" have no visible caption label, and the first figure on the topic page is the
  illustration fig-U7-5, so the numbering does not follow document order.
- F6 (readability): topic-01 calls القيوم "intensive form fay'ul"; the corpus measure is
  فَعُّول (fa'ūl / fa''ūl).
- F7 (assessment): the RRQ 7 model answer romanizes both ط and ت as "ta" (and ص/س as
  "sad"/"sin"), which is ambiguous for a learner.
- F8 (figures): `figures/unit-07.md` still describes fig-U7-5 as "a prompt-only raster row for
  the illustrate job" while its row is `placed` and the asset exists.
- F9 (sources): over-attribution. The Abdelfattah abstract supports "rigorous recitation
  rules" but not the specific ghunnah/tafkhim/madd list, and the Dukes paper supports the
  Corpus's traditional-grammar dependency method but not the "vast majority of Quranic
  vocabulary is tri-literal" statistic.

## Deterministic checks (real exit codes)

validate:content 0, check:depth-gate 0, check:figures 0, check:no-em-dash 0,
check:no-answer-keys 0, check:docs-sync 0, render-review 0, check:concept-graph 0,
check:bloom-bands 0, measure-figure-text 0, measure-figure-text-ci-fonts 0. Logs are under
`logs-20261213T155501Z/`; render artifacts under `renders/`.

## Boundary

Advisory only. G3 is NOT ticked, no initials, no signature. The reviewer is not in the
protected registry and holds no signing key. content-spec.md drafting note 7 requires a
qualified Islamic Studies scholar for the religious content at G3; this independent agent
review checked the Arabic parsing against the Corpus and the interpretive claims against the
bound sources, but it is evidence toward that check, not a substitute for the owner-labelled
human qualification. Acceptance (signed or provisional) is a separate trusted-host action,
and any recheck needs a fresh manifest and a fresh independent reviewer (ADR-0019, two-cycle
limit).
