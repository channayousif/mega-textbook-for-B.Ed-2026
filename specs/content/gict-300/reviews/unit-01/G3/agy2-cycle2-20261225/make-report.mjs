import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const base = 'specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225';
const manifest = JSON.parse(readFileSync(join(base, 'manifest.json'), 'utf8'));

function sha256(relPath) {
  return createHash('sha256').update(readFileSync(relPath)).digest('hex');
}

const evidenceFiles = [
  `${base}/manifest.json`,
  `${base}/assessment-solutions.md`,
  `${base}/summary.md`,
  `${base}/logs/build-content-status.log`,
  `${base}/logs/check-content.log`,
  `${base}/logs/validate-content.log`,
  `${base}/logs/check-depth-gate.log`,
  `${base}/logs/check-figures.log`,
  `${base}/logs/check-no-em-dash.log`,
  `${base}/logs/check-no-answer-keys.log`,
  `${base}/logs/check-docs-sync.log`,
  `${base}/logs/measure-figure-text.log`,
  `${base}/logs/measure-figure-text-ci-fonts.log`,
  `${base}/logs/render-review.log`,
  `${base}/render-inspect/render-inspect.json`,
  `${base}/render-inspect/render-inspect.log`,
];

for (const name of readdirSync(join(base, 'render-inspect')).sort()) {
  if (name.endsWith('.png')) {
    evidenceFiles.push(`${base}/render-inspect/${name}`);
  }
}

const evidence_manifest = {};
for (const f of evidenceFiles) {
  evidence_manifest[f] = sha256(f);
}

const report = {
  schema_version: 1,
  course_code: 'GICT-300',
  unit_no: 1,
  stage: 'G3',
  disposition: 'pass',
  reviewer_id: 'agent:g3-reviewer',
  author_run_id: 'commit:fff432dd51f6206e07fdc30b95e3c0e5fff6a0e6',
  reviewer_run_id: '965f9715-f3fa-4295-b44a-66e8a575b0ef',
  model: 'Gemini Hydrogen (Medium)',
  started_at: '2026-12-25T04:47:58.000Z',
  completed_at: new Date().toISOString(),
  skill_digest: manifest.skill_digest,
  input_manifest: manifest.input_manifest,
  rulings: manifest.rulings,
  criteria: [
    {
      id: 'authority',
      status: 'pass',
      evidence: [
        'specs/content/gict-300/content-spec.md:52-115 Unit 1 G1 spec: sub-topics U1-01..U1-08, figure plan fig-U1-1..8, banner fig-U1-9, illustrations fig-U1-10..13, unit-end blueprint 10/10/5.',
        'docs/semester-1/gict-300/unit-01/topic-01.mdx ### Concept and scope of computer literacy matches U1-01.',
        'docs/semester-1/gict-300/unit-01/topic-01.mdx ### Importance of ICT in education, work and society matches U1-02.',
        'docs/semester-1/gict-300/unit-01/topic-02.mdx ### Evolution of computers: from early calculating devices to the modern computer matches U1-03.',
        'docs/semester-1/gict-300/unit-01/topic-02.mdx ### Generations of computers: first to fifth matches U1-04.',
        'docs/semester-1/gict-300/unit-01/topic-03.mdx ### Classification of computers by functionality: analog, digital, hybrid matches U1-05.',
        'docs/semester-1/gict-300/unit-01/topic-03.mdx ### Classification of computers by size and power matches U1-06.',
        'docs/semester-1/gict-300/unit-01/topic-04.mdx ### Impact of computers and the internet on society matches U1-07.',
        'docs/semester-1/gict-300/unit-01/topic-04.mdx ### Applications of ICT in various fields matches U1-08.',
        'CLO/SLO references SLO:GICT-300-1-1 and SLO:GICT-300-1-2 traced across index, topics, and assessment.'
      ]
    },
    {
      id: 'sources',
      status: 'pass',
      evidence: [
        'specs/content/gict-300/sources/unit-01.md: DigComp 2.2 (Vuorikari et al. 2022) Crossref DOI https://doi.org/10.2760/115376, supporting the five areas of digital competence (U1-01); retrieval limitation declared under ## Unverifiable sources per D-2026-0001.',
        'specs/content/gict-300/sources/unit-01.md: Bourgeois et al. (2019) OpenAlex verified (W2561598203) with bound excerpt in specs/content/gict-300/sources/texts/bourgeois2019.md, supporting technology-people-process (U1-01), digital divide (U1-07), ICT across fields (U1-08). F1 repair verified still intact in topic-04.mdx:52-53.',
        'specs/content/gict-300/sources/unit-01.md: UNESCO (2018) ICT Competency Framework for Teachers (Version 3), Khan Academy CIT, PTA (2025) indicators, Shelly & Vermaat, Norton, and HEC guidelines honestly declared under ## Unverifiable sources with retrieval attempts, date (2026-09-23), and owner ruling D-2026-0001.',
        'All 8 source keys cited both in prose and in per-topic ## Further reading sections (F3 repair verified intact).'
      ]
    },
    {
      id: 'coverage',
      status: 'pass',
      evidence: [
        'specs/content/gict-300/coverage/unit-01.md maps all eight sub-topics U1-01..U1-08 to exact ### headings with bound sources and reinforces U1-01, U1-02, U1-07, U1-08.',
        'check:depth-gate exit 0: concept coverage, required pedagogical blocks, reading-minutes band, and coverage-sources consistency pass.',
        'specs/content/gict-300/concepts/unit-01.md defines 12 core concepts (CON:GICT-300-1-1..12) with prerequisites, SLO mappings, and assessment links.'
      ]
    },
    {
      id: 'assessment',
      status: 'pass',
      evidence: [
        `${base}/assessment-solutions.md: independent solve of MCQs 1-10 (b, b, d, b, c, b, c, b, b, c) matches docs/semester-1/gict-300/unit-01/unit-assessment.mdx ### MCQ answer key 10/10.`,
        'RRQs 1-10 derived answers verified against model answers and mark schemes; Bloom demand spans Understand, Apply, and Analyze.',
        'ERQs 1-5 feature analytic rubrics (10 marks each) matching Bloom cognitive demand Analyze and Evaluate; ERQ 4 covers the blueprint ICT impact analysis item; ERQ 5 integrates unit threads.'
      ]
    },
    {
      id: 'accessibility',
      status: 'pass',
      evidence: [
        'render-review exit 0: scripts/render-inspect.mjs GICT-300 1 --base https://textbook.com.pk --no-pdf inspected deployed SHA dd28479b7c878d37cc10cc902265cf59beb97c0f (0 diff vs HEAD 27b8b4d519f88a88488ba584dac0e54b8097ee59 on unit English dir and unit figures) with 0 defects across all 7 pages (desktop 1280x900, narrow 360x780, A4 print 794px, and SVG text geometry).',
        'Visual inspection of desktop and narrow360 PNG screenshots under render-inspect/ confirms readable typography, no broken images, no overlapping labels, and clean 360px wrapping (docHorizontalOverflow=0px).',
        'scripts/measure-figure-text.mjs (default and --ci-fonts) exited 0 with 0 warnings across all 32 SVGs in static/img/figures/gict-300/unit-01/ (F2 and F7 verified resolved).'
      ]
    },
    {
      id: 'readability',
      status: 'pass',
      evidence: [
        'docs/semester-1/gict-300/unit-01/index.mdx, topic-01..04.mdx, unit-assessment.mdx, unit-teacher-notes.mdx: clear, accessible prose for Pakistani B.Ed trainees without prior specialist knowledge.',
        'Key terms defined at first use with Glossary components and grounded in authentic Pakistani/Sindhi contexts (Hyderabad, Karachi, Sukkur, Matiari).'
      ]
    },
    {
      id: 'pedagogy',
      status: 'pass',
      evidence: [
        'All four topics follow the full learning cycle: classroom situation, explanation with worked tables/diagrams, misconception correction, collaborative activity, retrieval questions, summary, self-assessment, practicum link, and summative task with marking guide.',
        'Activities are feasible in local Pakistani/Sindhi classrooms with notebooks, sticky notes, and school observations.'
      ]
    }
  ],
  findings: [
    {
      id: 'F1',
      severity: 'blocking',
      resolved: true,
      message: 'Verified still resolved from prior cycle: topic-04.mdx:52-53 reads "the divide runs along income, geography, education and age lines", matching the bound bourgeois2019 chapter 11 excerpt.',
      location: 'docs/semester-1/gict-300/unit-01/topic-04.mdx:52-53'
    },
    {
      id: 'F2',
      severity: 'blocking',
      resolved: true,
      message: 'Verified still resolved from prior cycle: fig-U1-6.svg and fig-U1-6.dark.svg anchor "more specialised" inside the 780-unit viewBox with no clipping.',
      location: 'static/img/figures/gict-300/unit-01/fig-U1-6.svg and fig-U1-6.dark.svg'
    },
    {
      id: 'F3',
      severity: 'advisory',
      resolved: true,
      message: 'Verified still resolved from prior cycle: hecICT citation is present in topic-01.mdx ## Further reading.',
      location: 'docs/semester-1/gict-300/unit-01/topic-01.mdx ## Further reading'
    },
    {
      id: 'F4',
      severity: 'advisory',
      resolved: true,
      message: 'Verified still resolved from prior cycle: sources/unit-01.md and coverage/unit-01.md honestly disclose U1-03 history sourcing.',
      location: 'specs/content/gict-300/sources/unit-01.md and specs/content/gict-300/coverage/unit-01.md'
    },
    {
      id: 'F5',
      severity: 'advisory',
      resolved: false,
      message: 'Carried unresolved from prior cycle: Further reading citation links render as bare URLs on all four topic pages (render-inspect reports bareUrlLinks: 4, 2, 2, 3). Advisory only under current repo convention.',
      location: 'docs/semester-1/gict-300/unit-01/topic-01..04.mdx ## Further reading'
    },
    {
      id: 'F6',
      severity: 'uncertain',
      resolved: true,
      message: 'Resolved from prior cycle: deployed SHA dd28479b7c878d37cc10cc902265cf59beb97c0f matches HEAD on unit English dir and figures. Production render-inspect.mjs exited 0 with 0 defects across all 7 pages, and PNG renders were visually inspected.',
      location: 'docs/semester-1/gict-300/unit-01/ and static/img/figures/gict-300/unit-01/'
    },
    {
      id: 'F7',
      severity: 'advisory',
      resolved: true,
      message: 'Resolved from prior cycle: measure-figure-text.mjs (default and --ci-fonts) exited 0 with 0 warnings on all 32 SVGs after dark-mode label contrast fix (ed0f0265d).',
      location: 'static/img/figures/gict-300/unit-01/fig-U1-3.dark.svg and fig-U1-3.ur.dark.svg'
    },
    {
      id: 'F8',
      severity: 'advisory',
      resolved: false,
      message: 'MCQ answer key in unit-assessment.mdx has option-letter skew toward b (b=6/10, c=3/10, d=1/10, a=0/10). Does not affect item correctness.',
      location: 'docs/semester-1/gict-300/unit-01/unit-assessment.mdx ### MCQ answer key'
    }
  ],
  commands: [
    { name: 'validate:content', exit_code: 0, log_path: `${base}/logs/validate-content.log` },
    { name: 'check:depth-gate', exit_code: 0, log_path: `${base}/logs/check-depth-gate.log` },
    { name: 'check:figures', exit_code: 0, log_path: `${base}/logs/check-figures.log` },
    { name: 'check:no-em-dash', exit_code: 0, log_path: `${base}/logs/check-no-em-dash.log` },
    { name: 'check:no-answer-keys', exit_code: 0, log_path: `${base}/logs/check-no-answer-keys.log` },
    { name: 'check:docs-sync', exit_code: 0, log_path: `${base}/logs/check-docs-sync.log` },
    { name: 'render-review', exit_code: 0, log_path: `${base}/logs/render-review.log` },
    { name: 'check:content', exit_code: 0, log_path: `${base}/logs/check-content.log` },
    { name: 'measure-figure-text', exit_code: 0, log_path: `${base}/logs/measure-figure-text.log` },
    { name: 'measure-figure-text:ci-fonts', exit_code: 0, log_path: `${base}/logs/measure-figure-text-ci-fonts.log` }
  ],
  evidence_manifest
};

writeFileSync(
  'specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225.json',
  JSON.stringify(report, null, 2) + '\n'
);
console.log('Wrote report with', Object.keys(evidence_manifest).length, 'evidence files');
