# G3 English review, cycle 2: EFPG-402 Unit 6

- **Unit**: EFPG-402 Teaching of Science, Unit 6 Maintenance and Organization of Science Laboratory
- **Reviewer**: `agent:g3-reviewer`, Claude Code session `6cb877fa-0f8a-4ec9-b87b-034eebfcb049`, model `claude-opus-5-5`
- **Reviewed state**: HEAD `2728991869117c68ba884ed65f769920a1fb7b0a`; input manifest `manifest.json` (119 inputs)
- **Author runs**: draft `775ff3595` (crew efpg-402-u06-author, agy); repairs `670c8bd70` (crew efpg-402-u06-repair_en, claude_crew). This session wrote none of the reviewed bytes.
- **Supersedes for this cycle**: `20261202T210304Z-g3-desk-6a62c8a4.json` (owner desk, revise), which adopted the findings of `crew-job-efpg-402-u06-review_en.json`
- **Disposition**: `escalate`. This is the second and last repair/review cycle under ADR-0019 and `D-2026-0005`; four blocking findings remain, so another repair needs owner authorisation recorded in `specs/decisions/log.md`.

## Cycle-1 findings, checked against the current files

| Cycle-1 finding | Status now | Evidence |
|---|---|---|
| Blocking: content falsely grounded in `ncp-science-2022` | **Mostly resolved, residue open (F-01)** | sources/coverage tables and prose no longer cite it; bound excerpts for `cpsc-niosh-2006` and `minhas-2025-lab` now exist and their quotations match the PDFs. Still open: fig-U6-2 alt text (topic-01.mdx:51), its `<desc>` in fig-U6-2.svg and .dark.svg, and figures/unit-06.md:8 say the table is "drawn from national curriculum guidelines", and no bound source supplies the four alternatives |
| Uncertain: render and print not inspected | **Resolved** | `~/deploy/deployed-sha` `2754df428478a2037dca4522b5a55cfc614cad51`; `git diff --quiet <deployed> HEAD -- docs/semester-4/efpg-402/unit-06 static/img/figures/efpg-402/unit-06/` exits 0. `render-inspect.mjs --base https://textbook.com.pk` exit 0, 0 defects; focused element, 360px and A4 print captures in `render-verify/` |
| Advisory: MCQ keys A0 B6 C3 D1 | Resolved | Now A2 B3 C3 D2; independent solve matches 10/10 |
| Advisory: fig-U6-5 lists calcium | Resolved | fig-U6-5.svg:61 and .dark.svg:61 read "Sodium, potassium" |
| Advisory: "statutory obligation" | Resolved | topic-04.mdx:58 now "administrative requirement"; no "statutory" in the unit |

## Blocking findings

- **F-01 (sources, carried).** fig-U6-2 still claims national-curriculum provenance, and the content-spec (`content-spec.md:416`) requires it to come from a bound source. Minhas (2025) reports conditions, not alternatives. Repair: bind a source for the four alternatives (the course already binds `khan-2019-low-cost` for another unit, if it fits) or drop the provenance claim and declare the table as authored; fix alt text, both `<desc>`s, the manifest row and the Urdu twins.
- **F-02 (sources, new).** Topic 6.2's prescriptive standards (gangways "minimum 1.5 metres", "at least two independent exit doors" that "must open outward", a "15 cm" platform, "6 to 8 pupils" per bench) and Topic 6.4's "three distinct official registers" with accession numbers and board-of-survey condemnation appear in no source that was read. The CPSC guide has no such figures (searched in full). MCQ 3's key (unit-assessment.mdx:141) cites "CPSC & NIOSH, 2006" for the 1.5 m minimum, which the guide does not contain. The `kochhar-science` declaration says U6-02 and U6-06 are "also grounded in `cpsc-niosh-2006`", which understates what rests on the unread book. Repair: bind a source that states these standards, or present them as illustrative and uncorroborated, correct MCQ 3's citation, and amend the declaration.
- **F-03 (sources, new).** Topic 6.3's disposal protocol (topic-03.mdx:62-65, fig-U6-6, RRQ 6 model answer :184-188, ERQ 3 rubric :242) teaches drain disposal of neutral salts and neutralised acids/bases and on-site precipitation of heavy metals with sludge storage. Its only mapped source says "Do not pour chemicals down the drain (unless authorized by local sewer authority)", "Do not treat hazardous waste on-site" and "Contact professional, licensed hazardous waste haulers" (PDF p37). The Activity (topic-03.mdx:93) asks trainees to justify a copper-sulfate disposal plan "using CPSC and NIOSH guidelines", which would yield the opposite answer to RRQ 6. Repair: ground the protocol in a source that supports it, or align prose, figure and marking with the cited source, and say plainly where local rules decide.
- **F-04 (accessibility and pedagogy, new).** fig-U6-10 (topic-05.mdx:54) is captioned and described as "Standard GHS chemical hazard pictograms" but draws six empty diamonds holding placeholder words: "Acid", "Flame", "Skull", "O-Ring", "Blast", "Exclaim". A learner cannot recover any pictogram from it, which is the figure's purpose (topic-05.mdx:68; MCQ 8; self-assessment line 108). The exclamation-mark pictogram (irritant/harmful) is labelled "HEALTH HAZARD", the name of a different GHS pictogram; CPSC p38 lists "Low Level Hazard" and "Severe Chronic Hazard" separately. "O-Ring" and "Exclaim" overprint the diamond outlines in the rendered figure (`render-verify/desktop-topic-05-fig-U6-10.png`, `narrow360-topic-05-fig-U6-10.png`). fig-U6-8 has the same placeholder ("CORROSIVE / GHS Symbol" in an empty diamond, `render-verify/desktop-topic-04-fig-U6-8.png`). Repair: draw the real pictograms (or produce them as raster under D-2026-0098), correct the GHS07/GHS08 naming, and update alt text and Urdu twins.

## Advisory findings

1. topic-04.mdx:72-75 and fig-U6-7: six beakers go out on a loan slip and the permanent balance falls to 18, then 17 after one breaks. If the five intact beakers come back, the permanent balance should be 23; say whether the issue is a loan or a transfer.
2. topic-01.mdx:55 cites Minhas (2025) for "Sindh and rural Pakistan"; the study is of Dera Ismail Khan (Khyber Pakhtunkhwa) and does not mention Sindh.
3. fig-U6-6: no Yes/No labels on the decision branches, no route for the organic solvents the prose names (topic-03.mdx:65), and the decision text crosses the diamond outlines (`render-verify/desktop-topic-03-fig-U6-6.png`).
4. fig-U6-3 places the Safety Station away from both exits, while topic-02.mdx:49 and :70 put it beside the primary exit.
5. topic-05.mdx:58 cites CPSC & NIOSH (2006) for "the first sixty seconds" determining the outcome; the guide has no such claim. topic-05.mdx:76 has pupils "switch off burners" in a conductivity practical that uses none.
6. topic-06.mdx:79 labels 0.1 M HCl with a corrosive warning and 0.1 M NaOH as irritant. At these concentrations neither normally carries that GHS classification; consider matching the labels to the unit's own labelling teaching.
7. fig-U6-15 alt text says "Grade 8 boys"; the image also shows girls. topic-04.mdx:58 "deters Pilferage" has a stray capital.
8. Tooling: the `minhas-2025-lab` excerpt is not bound in the input manifest because `citedKeysFor` (`scripts/lib/review-evidence.mjs:343-353`) reads the key as `minhas-2025`. Its sha256 is recorded in the report. Not a content defect.

## What passes

- **Authority**: guide Unit 6 sections 6.1-6.6 (`4TH SEMESTER.txt:780-787`) match the approved spec's U6-01..U6-09 and six topics; SLOs trace to guide objectives 4 and 5.
- **Coverage**: each sub-topic is taught under its mapped `###` heading; `check:depth-gate` exit 0.
- **Assessment**: derived MCQ answers equal the key 10/10; RRQ/ERQ marking agrees with derived answers, with the dependencies on F-02 and F-03 noted in `assessment-solutions.md`.
- **Readability and pedagogy**: complete nine-part cycles, plain HSC-level English, misconceptions addressed, activities feasible in Sindh schools.
- **Deterministic checks**: validate:content, check:depth-gate, check:figures, check:no-em-dash, check:no-answer-keys, check:docs-sync, check:bloom-bands, check:concept-graph, check:svg-style and measure-figure-text (default and `--ci-fonts`, 24 English SVGs) all exit 0.

The report is advisory and unsigned. It does not certify G3, add a tracker row or authorise publication.
