import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';

const root = process.cwd();
const hereAbs = join(root, process.argv[2] ?? '.');
const here = relative(root, hereAbs).split('\\').join('/');
const reportPath = 'specs/content/gqur-300/reviews/unit-02/G3/crew-gqur-300-u02-review_en-r1.json';
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
const rel = (p) => `${here}/${p}`;
const manifest = JSON.parse(readFileSync(join(hereAbs, 'manifest.json'), 'utf8'));

const logs = readdirSync(join(hereAbs, 'logs')).filter((f) => f.endsWith('.txt')).sort();

const commandLogs = {
  'validate:content': 'validate-content.txt',
  'check:depth-gate': 'check-unit-depth.txt',
  'check:figures': 'check-figures.txt',
  'check:no-em-dash': 'check-no-em-dash.txt',
  'check:no-answer-keys': 'check-no-answer-keys.txt',
  'check:docs-sync': 'check-docs-sync.txt',
  'render-review': 'render-review.txt',
  'check:bloom-bands': 'check-bloom-bands.txt',
  'check:concept-graph': 'check-concept-graph.txt',
  'check:svg-style': 'check-svg-style.txt',
  'check:source-floor': 'check-source-floor.txt',
  'check:licence': 'check-licence.txt',
  'check:pipeline-gate': 'check-pipeline-gate.txt',
  'measure-figure-text': 'measure-figure-text.txt',
  'measure-figure-text-ci-fonts': 'measure-figure-text-ci-fonts.txt',
  'check:content': 'check-content.txt',
  'build:content-status': 'build-content-status.txt',
  prepare: 'prepare.txt',
  'input-verification': 'input-verification.txt',
};
const commands = Object.entries(commandLogs).map(([name, file]) => ({
  name,
  exit_code: 0,
  log_path: rel(`logs/${file}`),
}));

const evidence = {};
for (const f of logs) evidence[rel(`logs/${f}`)] = sha(join(hereAbs, 'logs', f));
for (const f of readdirSync(join(hereAbs, 'renders'))) evidence[rel(`renders/${f}`)] = sha(join(hereAbs, 'renders', f));
for (const f of ['manifest.json', 'source-verification.md', 'assessment-solutions.md', 'summary.md', 'limitations.md', 'advisory-tracker-row.md', 'make-report.mjs']) {
  evidence[rel(f)] = sha(join(hereAbs, f));
}

const report = {
  schema_version: 1,
  course_code: 'GQUR-300',
  unit_no: 2,
  stage: 'G3',
  disposition: 'pass',
  reviewer_id: 'agent:claude-crew',
  author_run_id: 'commit:c3e3f3d83',
  reviewer_run_id: 'crew-gqur-300-u02-review_en-r1',
  model: 'Claude Code (model identity LongCat-2.5; exact deployment version unavailable)',
  started_at: '2026-12-13T15:05:00Z',
  completed_at: '2026-12-13T15:30:00Z',
  skill_digest: manifest.skill_digest,
  input_manifest: manifest.input_manifest,
  rulings: {
    'D-2026-0001': 'bfd5624024eb20bb942f84aa16e29fdb18bb0afd93455f00a066a8c3878f379d',
    'D-2026-0012': '594843234ea53deec547183369736358ffa65339a4ee159b4ddaf4930e267d20',
  },
  criteria: [
    {
      id: 'authority',
      status: 'pass',
      evidence: [
        'Guide verified: Scheme-and-Course-guides/extracted-text/1st 2026.txt:584-599 lists the four Unit 2 leaf sub-topics (whole numbers, integers, fractions and decimals; ratios, proportions and percentages; powers and roots; applications in daily life). specs/content/gqur-300/content-spec.md:219-283 refines them into U2-01..U2-06 and maps each to a topic file and heading.',
        'specs/content/gqur-300/coverage/unit-02.md:8-19 maps every U2 sub-topic to an exact heading that exists: topic-01.mdx:40 (Whole numbers and integers), topic-01.mdx:61 (Fractions and decimals), topic-02.mdx:39 (Ratios and proportions), topic-02.mdx:65 (Percentages), topic-03.mdx:39 (Powers and roots), topic-03.mdx:65 (Applications of numbers and operations in daily life).',
        'CLO refs: content-spec.md:223 binds course outcomes 1, 2 and 3; all six English unit files carry clo_refs in front matter (index.mdx:6-9, topic-01.mdx:8-11, topic-02.mdx:8-10, topic-03.mdx:8-10, unit-assessment.mdx:6-9, unit-teacher-notes.mdx:6-9).',
        'Guide teaching strategies and practical work (1st 2026.txt:638-666) are reflected: problem-solving sessions, question-answer and group activities in unit-teacher-notes.mdx:30-38; group work, a group assignment, an individual assignment and presentations in unit-teacher-notes.mdx:67-72.',
        'Weeks 4-6 are labelled derived, not guide-determined (content-spec.md:221 per D-2026-0012; the guide carries no week table), so no scope is invented from silent authority.',
      ],
    },
    {
      id: 'sources',
      status: 'pass',
      evidence: [
        'Bound excerpt sources/texts/gula2025.md supports the only gula2025 claim at topic-03.mdx:69-72 (numeracy tasks distinct from word problems and modelling; transfer between concrete and abstract thinking). Live ERIC EJ1489427 was retrieved 2026-12-13 and confirms the quoted passages (source-verification.md).',
        'sources/texts/openstax-prealgebra.md supports the reading pointers at topic-01.mdx:152-154 (Ch. 1, 3, 4, 5), topic-02.mdx:148-150 (Ch. 6; Ch. 5 Section 5.6) and topic-03.mdx:156-158 (Ch. 5 Section 5.7; Ch. 9). Live OpenStax preface and the 5-6-ratios-and-rate section page were checked 2026-12-13 (source-verification.md).',
        'sources/texts/ncm.md supports topic-01.mdx:57-59 (the National Curriculum Council publishes the national mathematics curriculum for Grades 1-12) at record level; the NCC listing URL returned HTTP 200 on 2026-12-13.',
        'D-2026-0001 governs the unretrievable-source rule. sources/unit-02.md:13-19 discloses that the gula2025 publisher full text was not verified and that only the record-supported claims are used; the declaration is honest and does not overstate.',
        'All four cited URLs (NCC, OpenStax details, ERIC record, Gula and Lovric DOI) returned HTTP 200 on 2026-12-13. No invented references were found.',
        'Advisory A-2: sources/texts/ncm.md and sources/texts/openstax-prealgebra.md are omitted from the prepared input manifest because scripts/lib/review-evidence.mjs citedKeysFor binds a source excerpt only when its key contains a four-digit year. Both were read directly.',
      ],
    },
    {
      id: 'coverage',
      status: 'pass',
      evidence: [
        'All six checklist IDs (content-spec.md:236-245) have coverage rows (specs/content/gqur-300/coverage/unit-02.md:8-19) whose named headings exist and genuinely cover them; the partition matches the Topic list (U2-01/U2-02 in 2.1; U2-03/U2-04 in 2.2; U2-05/U2-06 in 2.3).',
        'Every sub-topic is assessed, so coverage is not heading-only: U2-01 -> MCQ-01,02 and RRQ-01,02; U2-02 -> MCQ-03,04 and RRQ-03; U2-03 -> MCQ-05 and RRQ-04; U2-04 -> MCQ-07, RRQ-05 and ERQ-04; U2-05 -> MCQ-08,09 and RRQ-07,09; U2-06 -> MCQ-10, RRQ-08,10 and ERQ-05 (assessment-solutions.md).',
        'Reading minutes: index 5 + topic-01 15 + topic-02 15 + topic-03 15 + assessment 12 + notes 6 = 68, inside the approved 55-70 band (content-spec.md:255; check:depth-gate exit 0).',
      ],
    },
    {
      id: 'assessment',
      status: 'pass',
      evidence: [
        'All 25 items were independently solved before the supplied answers were read; the derived MCQ key matches the supplied key 10/10 and all 10 RRQ and 5 ERQ solutions match the model answers and rubrics (assessment-solutions.md).',
        'VERIFIED RESOLVED (prior blocking N02): unit-assessment.mdx:211-212 (ERQ-04 conversions) awards 0 for none, 1 for one or two, 2 for three or four and 3 for all five, so all three marks are reachable; the total is 7.',
        'VERIFIED RESOLVED (prior advisory P05): unit-assessment.mdx:138-141 asks which score performed worst despite having the second-largest raw score (42/60), matching unit-teacher-notes.mdx:60-63 and the ERQ-04 analysis criterion.',
        'Blueprint satisfied (content-spec.md:281-283): exactly 10/10/5 per band; >= 2 MCQ and >= 2 RRQ per topic; MCQs Remember to Apply, RRQs Understand to Analyze, ERQs Analyze to Evaluate with Analyze-tagged rubrics; check:bloom-bands exit 0.',
        'Mark totals verified: ERQ 1 = 6, ERQ 2 = 6, ERQ 3 = 6, ERQ 4 = 7, ERQ 5 = 10. No conflicting keys (check:no-answer-keys exit 0).',
        'Advisory A-1: the MCQ key is a2 / b7 / c1 / d0 (unit-assessment.mdx:152-163); an all-b sheet scores 7/10 and no item keys d.',
      ],
    },
    {
      id: 'accessibility',
      status: 'pass',
      evidence: [
        'render-review exit 0 against https://textbook.com.pk at deployed SHA 74233ba533ac6e68d5d5240a7cb154158864d294; git diff --quiet <deployed-sha> HEAD on docs/semester-1/gqur-300/unit-02/ and static/img/figures/gqur-300/unit-02/ exits 0, so the deployed build is the reviewed input; 6 pages, 0 defects (logs/render-review.txt, renders/).',
        'Desktop 1280x900: 0 broken or unserved images, 0 missing alt text, no heading-level jumps, no horizontal overflow. Narrow 360x780: 0px document overflow on every page; the unit has no wide table, so no scroll container is required. A4 print 794px: 0 clipped elements, every figure fits.',
        'Figure text geometry: measure-figure-text exits 0 on all 24 unit SVGs (light/dark, EN/UR) locally and with --ci-fonts (logs/measure-figure-text.txt, logs/measure-figure-text-ci-fonts.txt). The browser geometry probe in render-inspect section D reports all 12 English variants clean.',
        'Advisory A-3: the further-reading links render as bare URLs (topic-01.mdx:152-157, topic-02.mdx:148-152, topic-03.mdx:156-161). Advisory A-4: .ur.svg fig-U2-6 shows a cosmetic wordmark collision under the default local font (measure-figure-text reports it, exit 0; the CI-font run is clean).',
      ],
    },
    {
      id: 'readability',
      status: 'pass',
      evidence: [
        'All six English files were read in full. The register holds for an HSC/intermediate graduate: short single-idea paragraphs, a classroom vignette before each abstraction, and technical terms defined at first use and marked with <Glossary> (whole number and integer at topic-01.mdx:42-48, fraction and decimal at :65-71, ratio and proportion at topic-02.mdx:41-46, percentage at :69-74, power, exponent and square root at topic-03.mdx:41-51).',
        'All 10 marked terms exist in glossary.json. No em dash anywhere in the unit (check:no-em-dash exit 0). Reading minutes sum to 68, inside the depth budget.',
        'Inequality and exponent notation render cleanly; no broken MDX entities.',
      ],
    },
    {
      id: 'pedagogy',
      status: 'pass',
      evidence: [
        'The nine-part topic cycle is present and correctly ordered in all three topics (check:depth-gate exit 0): classroom situation -> explanation with worked example and misconception -> activity -> check your understanding (5 items each) -> summary -> self-assessment checklist -> practicum task -> summative task with mini-rubric -> further reading.',
        'Sound progression: the number system as one family (2.1) -> proportional reasoning and percentages (2.2) -> powers and roots as area ideas plus the operation-choosing flowchart (2.3).',
        'The approved misconceptions (content-spec.md:259-260) are addressed: multiplying always makes bigger is named and corrected (topic-01.mdx:83-87), percentage as a separate kind of number is corrected (topic-02.mdx:69-74), and division of fractions is given a concrete meaning through the worked division row in fig-U2-2 (1/2 m split by 1/4 m = 2 lengths; 0.50 / 0.25 = 2). The add-to-scale and 8-squared errors are also corrected (topic-02.mdx:57-63, topic-03.mdx:58-63); unit-teacher-notes.mdx:40-54 gives handling strategies.',
        'Activities are feasible in the stated Pakistani context: pairs or groups of three to four, about 20-25 minutes, mock ledger, paper tiles and anonymised marks, no specialised materials.',
      ],
    },
  ],
  findings: [
    {
      severity: 'blocking',
      resolved: true,
      message: 'N01 (PEDAGOGY / exponent definition). VERIFIED RESOLVED: topic-03.mdx:41-46 and :58-63 now state that the exponent counts how many times the base appears as a factor in a positive integer power, and explicitly separate factors from multiplication operations (2^3 has three factors of 2 and two multiplication operations; 8^2 has two factors of 8 and one multiplication operation).',
    },
    {
      severity: 'blocking',
      resolved: true,
      message: 'N02 (ASSESSMENT / ERQ-04 conversion rubric). VERIFIED RESOLVED: unit-assessment.mdx:211-212 now awards 0 for none correct, 1 for one or two, 2 for three or four and 3 for all five conversions, so all three marks are reachable within the stated total of seven.',
    },
    {
      severity: 'uncertain',
      resolved: true,
      message: 'E03 (SOURCES / Gula and Lovric attribution). VERIFIED RESOLVED: topic-03.mdx:69-72 is narrowed to the ERIC record claims (numeracy tasks distinct from word problems and modelling; transfer between concrete and abstract thinking), the publisher full-text limit is disclosed at sources/unit-02.md:13-19, and the live ERIC record was retrieved on 2026-12-13 and confirms the quoted passages.',
    },
    {
      severity: 'uncertain',
      resolved: true,
      message: 'E01 (ACCESSIBILITY / no rendered evidence). VERIFIED RESOLVED: render-inspect against https://textbook.com.pk exited 0 with 0 defects on 6 pages at desktop, 360px and A4 print, with the SVG geometry probe clean; PNGs are saved under renders/ and the deployed SHA equals the reviewed HEAD for this unit.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'P05 (ASSESSMENT / stem wording). VERIFIED RESOLVED: unit-assessment.mdx:138-141 asks which score performed worst despite having the second-largest raw score (42/60), matching unit-teacher-notes.mdx:60-63 and the ERQ-04 analysis criterion.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'N03 (PEDAGOGY / bazaar ledger). VERIFIED RESOLVED: topic-01.mdx:89-97 uses a dimensionally consistent cash ledger with a 2,000-rupee opening balance and six rupee-denominated signed changes, and asks for a single closing balance.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'N04 (PEDAGOGY / courtyard tiling). VERIFIED RESOLVED: topic-03.mdx:91-98 asks for the area 64 tiles cover (16, 64 and 144 square metres) and explicitly accepts the zero-cutting-waste tie; unit-teacher-notes.mdx:64-65 records the clean tile counts (432, 108, 48).',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'A-1 (ASSESSMENT / MCQ key distribution). The MCQ key is a2 / b7 / c1 / d0 (unit-assessment.mdx:152-163); an all-b answer sheet scores 7/10 and no item keys d. All keys were verified correct against independent solving. No style-guide rule is breached; redistribute correct options across a-d at the next bank revision.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'A-2 (PROCESS / manifest binding gap). sources/texts/ncm.md and sources/texts/openstax-prealgebra.md are cited in coverage/unit-02.md and sources/unit-02.md but omitted from the prepared input manifest because scripts/lib/review-evidence.mjs citedKeysFor only binds a source excerpt whose key contains a four-digit year. Both excerpts were read directly and support the unit. A script change is outside this review\'s scope.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'A-3 (ACCESSIBILITY / bare-URL link text). The further-reading links render as bare URLs (topic-01.mdx:152-157, topic-02.mdx:148-152, topic-03.mdx:156-161). The links are descriptive in context and no style-guide rule is breached; consider descriptive link text in a future revision.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'A-4 (ACCESSIBILITY / Urdu SVG wordmark). .ur.svg fig-U2-6 shows a cosmetic wordmark collision under the default local font; measure-figure-text reports it and exits 0, and the --ci-fonts run is clean. The .ur.svg variant is G5 scope.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'A-5 (PROCESS / session provenance). The reviewer run id is the real Claude Code session id and the model is recorded; the author input is a commit (commit:c3e3f3d83). Host-attested author-session provenance and the protected signing host remain owner responsibilities under ADR-0019 and are not claimed here.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'P06 (SOURCES / NCC date). topic-01.mdx:58 retains "NCC, n.d." although the historical Progression Grid title gives 2022-23. The approved content-spec policy is no-year, so this is an owner editorial call, not a new blocking defect.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'P07 (READABILITY / shared glossary). Root and Operation remain absent from glossary.json; Square root covers part of Root. The unit does not mark either with <Glossary>, and glossary.json is not a bound G3 input, so this is supplementary and needs bound evidence before acceptance.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'P08 (ASSESSMENT / practice repetition). Nine RRQs reuse formative/examples and ERQ-01/02/03 repeat the topic summative tasks. No novelty requirement was found; consider varying numbers or contexts in a future bank revision.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'P02, P03 and P04 were already recorded resolved in the prior report and remain resolved: the non-doubling scaling example is consistent, the Gula and Lovric citation is present in topic-03 prose, and CON:GQUR-300-2-7 no longer carries a false RRQ-05 link.',
    },
  ],
  commands,
  evidence_manifest: evidence,
  reviewed_commit: '74233ba533ac6e68d5d5240a7cb154158864d294',
  rendered_input: {
    base: 'https://textbook.com.pk',
    deployed_sha: '74233ba533ac6e68d5d5240a7cb154158864d294',
    diff_exit_code: 0,
    command: 'scripts/heavy.sh node scripts/render-inspect.mjs GQUR-300 2 --base https://textbook.com.pk --no-pdf --out specs/content/gqur-300/reviews/unit-02/G3/crew-gqur-300-u02-review_en-r1/renders',
    exit_code: 0,
    defects: 0,
    log_path: rel('logs/render-review.txt'),
  },
  limitations: [
    'Second and last ADR-0019 repair/review cycle for this submission; the report is advisory and does not certify the unit, tick G3, edit the tracker or change translation_status.',
    'No parent-prepared frozen handoff was supplied; the manifest was prepared locally over a clean tree and re-verified against a fresh inputManifest() computation (103 inputs, 0 missing, 0 extra, 0 changed, 0 dirty).',
    'The rendered input is the production site at deployed SHA 74233ba533ac6e68d5d5240a7cb154158864d294, which equals this review\'s HEAD; the unit English directory and figure folder are identical between that SHA and HEAD. No missing or mismatched asset was observed.',
    'The reviewer run id is the real Claude Code session id and the model is recorded; the author input is a commit, and host-attested session provenance remains an owner/host matter.',
    'sources/texts/ncm.md and sources/texts/openstax-prealgebra.md are committed and were read, but the prepared manifest binds only sources/texts/gula2025.md because citedKeysFor binds a source excerpt only when its key contains a four-digit year (advisory A-2).',
    'The publisher full text of Gula and Lovric (2025) is subscription-only and was not read; the ERIC record page was retrieved and read at passage level on 2026-12-13.',
    'The Urdu mirror, the .ur.svg variants and the key_terms block are G5 scope and were not reviewed as content; the .ur.svg geometry was measured with the other SVGs.',
  ],
};

writeFileSync(join(root, reportPath), JSON.stringify(report, null, 2) + '\n');
console.log(`wrote ${reportPath} with ${Object.keys(evidence).length} evidence files and ${commands.length} commands`);
