import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const root = process.cwd();
const dir = 'specs/content/efmp-301/reviews/unit-02/G3/crew-cycle2-20261213';
const manifest = JSON.parse(readFileSync(`${dir}/manifest.json`, 'utf8'));
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');

const evidenceFiles = [
  `${dir}/manifest.json`,
  `${dir}/prior-findings.md`,
  `${dir}/assessment-solutions.md`,
  `${dir}/limitations.md`,
  `${dir}/summary.md`,
  `${dir}/advisory-tracker-row.md`,
  `${dir}/make-report.mjs`,
  `${dir}/render-review.mjs`,
  `${dir}/render-scroll-check.mjs`,
  ...readdirSync(`${dir}/logs`).map((f) => `${dir}/logs/${f}`),
  ...readdirSync(`${dir}/renders`).map((f) => `${dir}/renders/${f}`),
];
const evidence_manifest = Object.fromEntries(evidenceFiles.map((p) => [p, sha(p)]));

const commands = [
  { name: 'validate:content', exit_code: 0, log_path: `${dir}/logs/validate:content.log` },
  { name: 'check:depth-gate', exit_code: 0, log_path: `${dir}/logs/check:depth-gate.log` },
  { name: 'check:figures', exit_code: 0, log_path: `${dir}/logs/check:figures.log` },
  { name: 'check:no-em-dash', exit_code: 0, log_path: `${dir}/logs/check:no-em-dash.log` },
  { name: 'check:no-answer-keys', exit_code: 0, log_path: `${dir}/logs/check:no-answer-keys.log` },
  { name: 'check:docs-sync', exit_code: 0, log_path: `${dir}/logs/check:docs-sync.log` },
  { name: 'render-review', exit_code: 0, log_path: `${dir}/logs/render-review.txt` },
  { name: 'check:content', exit_code: 0, log_path: `${dir}/logs/check:content.log` },
  { name: 'measure-figure-text', exit_code: 0, log_path: `${dir}/logs/measure-figure-text.log` },
  { name: 'measure-figure-text --ci-fonts', exit_code: 0, log_path: `${dir}/logs/measure-figure-text-ci-fonts.log` },
  { name: 'check:concept-graph', exit_code: 0, log_path: `${dir}/logs/check:concept-graph.log` },
  { name: 'check:bloom-bands', exit_code: 0, log_path: `${dir}/logs/check:bloom-bands.log` },
  { name: 'check:source-floor', exit_code: 0, log_path: `${dir}/logs/check:source-floor.log` },
  { name: 'figures:variants:check', exit_code: 0, log_path: `${dir}/logs/figures:variants:check.log` },
  { name: 'render-scroll-check', exit_code: 0, log_path: `${dir}/logs/render-scroll-check.log` },
];

const criteria = [
  { id: 'authority', status: 'pass', evidence: [
    'Scheme-and-Course-guides/extracted-text/1st 2026.txt:1054-1077 allots Week 3 (principles of development; physical development) and Week 4 (cognitive, emotional, and social development; developmental stages and educational implications) to Chapter 2, mapping the ten sub-topics at specs/content/efmp-301/content-spec.md:327-338.',
    'SLO:EFMP-301-2-1 traces to guide CLO 1 and SLO:EFMP-301-2-2 to guide CLOs 1 and 3 (content-spec.md:308-311 against the guide Learning Outcomes at 1st 2026.txt:1031-1040); topic clo_refs match.',
    'unit-teacher-notes.mdx:28-29 quotes the guide teaching strategies (lectures, interactive discussion, question-answer, demonstration, case study analysis).',
  ] },
  { id: 'sources', status: 'pass', evidence: [
    'sources/unit-02.md:17-19 binds seifert2009, seifert-hk and vosniadou2001; lines 6-10 state the prose rests on seifert2009 and the IAE/UNESCO-IBE booklet and that no seifert-hk claim appears (prior finding 2 resolved).',
    'sources/texts/seifert2009.md:21-50 and seifert-hk.md:29-49 support the 115 cm age-6 average, 109-125 cm spread, weight divergence, puberty definition and flexible-supportive stance (topic-02.mdx:46-112).',
    'sources/texts/seifert2009.md:36-50 and seifert-hk.md:58-78 support Piaget stage features, conservation, reversibility and decentration (topic-03.mdx:44-77).',
    'sources/texts/seifert2009.md:398-426 supports the social-development definition, Erikson trust crisis and Maslow belonging (topic-03.mdx:107-134); vosniadou2001.md:14-28 supports the developmental-differences framing (U2-2, U2-6, U2-10).',
    'coverage/unit-02.md:8-23 grounds every sub-topic in a bound source, including seifert-hk for U2-1, U2-4 and U2-6.',
  ] },
  { id: 'coverage', status: 'pass', evidence: [
    'All ten sub-topics taught under mapped headings: U2-1..U2-3 topic-01.mdx, U2-4..U2-5 topic-02.mdx, U2-6..U2-8 topic-03.mdx, U2-9..U2-10 topic-04.mdx; coverage/unit-02.md:8-23.',
    'All ten planned Pakistan-grounded worked examples present (content-spec.md:363-379): Allah Dino, Class 1 vs 5 drawings, two sisters, Nawabshah schools, Class 7 timetable, conservation videos, September-to-March crying, seating map, Bilqis, roti fractions.',
    'check:depth-gate exit 0 (concept coverage, required blocks, formative floor, reading-minutes band, coverage-sources consistency); reading budget 107 minutes matches the spec target.',
  ] },
  { id: 'assessment', status: 'pass', evidence: [
    'Independent solve of all 10 MCQs before reading the key: derived 1-b, 2-a, 3-d, 4-c, 5-b, 6-b, 7-b, 8-c, 9-c, 10-b matches unit-assessment.mdx:171-189; option positions 1 a, 5 b, 3 c, 1 d.',
    'MCQ topic spread 3/3/2/2, RRQ spread 2/3/2/3 and ERQ spread 1/1/1/2 match content-spec.md:409-415; CON:EFMP-301-2-7 (U2-5) carries MCQ-02 and RRQ-04; bank is 10/10/5 and Bloom-tagged.',
    'ERQ rubrics at unit-assessment.mdx:229-276 are analytic, 20 marks each, with at least one Analyze-or-higher criterion; RRQ schemes at 191-227 award substance; the key is bounded to the final section (check:no-answer-keys exit 0).',
  ] },
  { id: 'accessibility', status: 'pass', evidence: [
    'render-review ran against the deployed SHA e67f75df8fcf227d8ba9eb164d724a2d711bc28c (identical to HEAD for the unit English dir and figures): desktop 1280x900 no heading jumps and no missing alt text; narrow 360x780 no document overflow, overflowing tables are their own tabindex=0 scroll regions with aria-label; A4 print clippedElems=0 on every page.',
    'The single render-inspect flag (fig-U2-6.svg natural=0x0) is a lazy-load measurement artifact: HTTP 200, served bytes hash-identical to the committed SVG, and the scroll-confirmation pass found visibleBroken=0 on all seven pages.',
    'All 32 unit SVGs carry role="img", aria-labelledby, <title> and <desc>; measure-figure-text exits 0 locally and with --ci-fonts; render-inspect Section D reports all eight schematics clean.',
  ] },
  { id: 'readability', status: 'pass', evidence: [
    'HSC/intermediate-graduate register held across index.mdx and topic-01..04.mdx; short sentences, active voice, one concept per paragraph.',
    'Core terms defined at first use (development and the three engines, conservation, reversibility, decentration, emotional regulation, attachment, play, peer group, developmental stage); Glossary terms resolve.',
    'Misconception boxes present in all four topics (topic-01.mdx:75-79, topic-02.mdx:78-85, topic-03.mdx:79-83, topic-04.mdx:78-83); check:no-em-dash exit 0.',
  ] },
  { id: 'pedagogy', status: 'pass', evidence: [
    'Full nine-part learning cycle present and ordered in all four topic files (check:depth-gate exit 0), each with five Check-your-understanding items and a summative task with an Analyze-or-higher mini-rubric.',
    'Activities are feasible in Pakistani/Sindhi classrooms with ordinary materials (sort the changes, read the room, three readings of one pupil, match or mismatch).',
    'Progression runs classroom situation to explanation, activity, retrieval, reflection and assessment; teacher notes sequence the guide\'s Weeks 3-4 and carry the practical work.',
  ] },
];

const findings = [
  { severity: 'advisory', resolved: false, message: 'Bare-URL link text in the Further Reading blocks (topic-01.mdx:227,229; topic-02.mdx:195; topic-03.mdx:220,222; topic-04.mdx:213): the open.umn.edu and eric.ed.gov URLs serve as the link text. Carried from the prior review; the repository render driver flags it as advisory and it does not affect any exit code. Course-wide convention; owner may keep it.' },
  { severity: 'advisory', resolved: true, message: 'render-inspect exit 1 on a single lazy-load measurement flag (topic-03 fig-U2-6.svg natural=0x0). Verified not a content defect: the asset is served HTTP 200 and byte-identical to the committed SVG, and a scroll-confirmation pass found visibleBroken=0 on all seven pages. Recorded because the driver desktop pass does not scroll, so below-fold lazy figures can report natural=0x0; the host render-review log shows both exit codes.' },
];

const report = {
  schema_version: 1,
  course_code: 'EFMP-301',
  unit_no: 2,
  stage: 'G3',
  disposition: 'pass',
  reviewer_id: 'agent:claude',
  author_run_id: 'commit:2bdf006f26b3874bafbf3452c695487fbf80946f',
  reviewer_run_id: 'crew-cycle2-20261213',
  model: 'LongCat-2.5',
  started_at: '2026-12-13T06:36:00Z',
  completed_at: new Date().toISOString(),
  skill_digest: manifest.skill_digest,
  input_manifest: manifest.input_manifest,
  criteria,
  findings,
  commands,
  evidence_manifest,
};

writeFileSync(`${dir}/../crew-cycle2-20261213.json`, JSON.stringify(report, null, 2) + '\n');
console.log('wrote report with', Object.keys(evidence_manifest).length, 'evidence files and', Object.keys(manifest.input_manifest).length, 'inputs');
