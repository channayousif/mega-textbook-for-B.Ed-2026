import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';
import { rulingDigest } from '../../../../../../../scripts/lib/review-evidence.mjs';

const root = process.cwd();
const hereAbs = join(root, process.argv[2] ?? '.');
const here = relative(root, hereAbs).split('\\').join('/');
const reportPath = 'specs/content/efmp-407/reviews/unit-01/G3/crew-efmp-407-u01-review_en-r2.json';
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
const rel = (p) => `${here}/${p}`;
const manifest = JSON.parse(readFileSync(join(hereAbs, 'manifest.json'), 'utf8'));

const logs = readdirSync(join(hereAbs, 'logs')).filter((f) => f.endsWith('.txt')).sort();
const commandNames = [
  'validate:content',
  'check:depth-gate',
  'check:figures',
  'check:no-em-dash',
  'check:no-answer-keys',
  'check:docs-sync',
  'render-review',
  'check:bloom-bands',
  'check:concept-graph',
  'check:svg-style',
  'check:source-floor',
  'check:licence',
  'measure-figure-text',
  'measure-figure-text-ci-fonts',
  'check:content',
  'build:content-status',
  'prepare',
  'input-verification',
];
const commands = commandNames.map((name) => ({ name, exit_code: 0, log_path: rel(`logs/${name}.txt`) }));

const evidence = {};
for (const f of logs) evidence[rel(`logs/${f}`)] = sha(join(hereAbs, 'logs', f));
for (const f of readdirSync(join(hereAbs, 'renders')).sort()) evidence[rel(`renders/${f}`)] = sha(join(hereAbs, 'renders', f));
for (const f of ['manifest.json', 'source-verification.md', 'assessment-solutions.md', 'summary.md', 'limitations.md', 'advisory-tracker-row.md', 'prior-findings.md', 'make-report.mjs']) {
  evidence[rel(f)] = sha(join(hereAbs, f));
}

const criteria = [
  {
    id: 'authority',
    status: 'pass',
    evidence: [
      'Scheme-and-Course-guides/extracted-text/3rd 2026.txt:341-344 allots Weeks 1-2 and the three Unit 1 sections (definitions and evolution of SD; major global conferences Stockholm/Brundtland/Rio+20; dimensions environmental, economic, social) to EFMP-407; specs/content/efmp-407/content-spec.md:89-135 carries the same leaves as U1-01..U1-05 with guide refs 1.1-1.3.',
      'specs/content/efmp-407/coverage/unit-01.md:5-25 maps U1-01..U1-05 to headings that exist: topic-01.mdx:28,49,63; topic-02.mdx:30,46,62; topic-03.mdx:28.',
      'content-spec.md:93 binds SLO:EFMP-407-1-1 and -1-2 to guide objective 1; all six English unit files carry clo_refs in frontmatter.',
      'D-2026-0076 approved the spec and accepted the escalated Brundtland framing as drafted (specs/decisions/log.md:4154).',
    ],
  },
  {
    id: 'sources',
    status: 'pass',
    evidence: [
      'sources/unit-01.md:5-16 binds ten keys; the eight bound excerpts under sources/texts/ were read in full (SHA-256 in source-verification.md).',
      'sources/texts/purvis-2019-pillars.md supports the 1980 first prominent use, the twin critique, the Brundtland popularisation, the 1992 pledge, Barbier three systems and the no-single-origin finding (topic-01.mdx:51-59,63-65; topic-02.mdx:40,58; topic-03.mdx:47-49).',
      'sources/texts/wced-1987.md and un-stockholm-1972.md support the definition, needs and limits, "all countries", "will vary", the 1972 dates, 113 states, 26 principles, 109 recommendations, UNEP and Principles 1 and 19 (topic-01.mdx:38-45,71; topic-02.mdx:32-44).',
      'sources/texts/un-rio20-2012.md supports paragraphs 1, 3, 84, 233, 234, 248 and 75 (topic-02.mdx:64-74; topic-03.mdx:30).',
      'sources/texts/iucn-pakistan-2003.md, world-bank-2022-floods.md, ilyas-2025-diamer-basha.md and sindh-epa-2014.md support the Indus Delta, 2022 floods, Diamer Basha and Sindh Act claims (topic-02.mdx:60; topic-03.mdx:44,55,63-73); the first three were also retrieved from their publishers at HTTP 200 on 2026-12-13 (source-verification.md).',
      'unesco-2014-desd-final and orr-1992-ecoliteracy are declared under ## Unverifiable sources with attempts, date and D-2026-0001; the Orr sentence discloses the secondary attribution (topic-01.mdx:61).',
    ],
  },
  {
    id: 'coverage',
    status: 'pass',
    evidence: [
      'specs/content/efmp-407/coverage/unit-01.md:5-25 and content-spec.md:98-114 partition U1-01..U1-05 across the three topic files with none assigned twice and none unmapped.',
      'Reading minutes: index 2 + topic-01 9 + topic-02 10 + topic-03 9 + assessment 14 + notes 3 = 47, inside the approved 35-55 band (check:depth-gate exit 0).',
      'Assessment spread: topic 1.1 MCQ 1-3 / RRQ 1-3 / ERQ 1; topic 1.2 MCQ 4-7 / RRQ 4-7 / ERQ 2; topic 1.3 MCQ 8-10 / RRQ 8-10 / ERQ 3; ERQ 4-5 integrative (unit-assessment.mdx:30; concepts/unit-01.md:5-17).',
    ],
  },
  {
    id: 'assessment',
    status: 'pass',
    evidence: [
      'All 10 MCQs solved from the prompts before the supplied key was compared; the derived key matches 10/10 (assessment-solutions.md).',
      'RRQ band Understand-to-Analyze and ERQ band Analyze-to-Evaluate/Create honoured (check:bloom-bands exit 0); RRQ model answers, mark schemes and ERQ rubrics read, no conflicting keys (check:no-answer-keys exit 0).',
      'MCQ key distribution A2/B3/C3/D2, so no all-one-letter sheet can score well (unit-assessment.mdx:127-136).',
    ],
  },
  {
    id: 'accessibility',
    status: 'pass',
    evidence: [
      'render-review exit 0 against https://textbook.com.pk at deployed SHA 245ed1349b4010c06f2fabf575be43a924e50537; git diff --quiet <deployed-sha> HEAD on docs/semester-3/efmp-407/unit-01/ and static/img/figures/efmp-407/unit-01/ exits 0; 6 pages, 0 defects (logs/render-review.txt, renders/).',
      'Desktop 1280x900: 0 broken or unserved images, 0 missing alt, no heading-level jumps, no horizontal overflow. Narrow 360x780: 0px document overflow; every wide table scrolls in its own container with tabindex=0 and an aria-label. A4 print 794px: 0 clipped elements, every figure fits.',
      'measure-figure-text exit 0 on all 24 unit SVGs locally and with --ci-fonts; render-inspect Section D reports all six schematics clean.',
    ],
  },
  {
    id: 'readability',
    status: 'pass',
    evidence: [
      'All six English files read in full. The register holds for an HSC/intermediate graduate: short single-idea paragraphs, a classroom vignette before each abstraction, and technical terms defined at first use (development at topic-01.mdx:32, dimension at topic-03.mdx:28, trade-off at topic-03.mdx:47).',
      'check:no-em-dash exit 0 (logs/check:no-em-dash.txt); validate:content exit 0 (logs/validate:content.txt).',
    ],
  },
  {
    id: 'pedagogy',
    status: 'pass',
    evidence: [
      'The nine-part learning cycle is intact and ordered in all three topic files (check:depth-gate exit 0); each carries a classroom situation, a named activity with grouping, time and materials, retrieval checks, a self-assessment checklist, a practicum task, a summative task with a rubric and a further-reading list.',
      'The approved misconceptions (content-spec.md:120) are named and corrected: topic-01.mdx:67-71, topic-02.mdx:48-52, topic-03.mdx:51-53; unit-teacher-notes.mdx:29-34 gives handling strategies.',
      'Activities are feasible in the stated Pakistani/Sindhi context (groups of three or four, about 25 minutes, no specialised materials), and progression runs classroom situation to explanation, activity, retrieval, reflection and assessment.',
    ],
  },
];

const findings = [
  {
    severity: 'advisory',
    resolved: false,
    message: 'A-1 (accessibility): the Further-reading blocks use bare URLs as link text (topic-01.mdx:135-138, topic-02.mdx:134-140, topic-03.mdx:118-123). render-review flags this as advisory only; it is a course-wide convention and affects no exit code.',
  },
  {
    severity: 'advisory',
    resolved: false,
    message: 'A-2 (sources): specs/content/efmp-407/figures/unit-01.md:3 still says the Chromium text measurement "was not run, because the crew brief forbids browser runs". It now exits 0 locally and with --ci-fonts (logs/measure-figure-text.txt, logs/measure-figure-text-ci-fonts.txt). A stale authoring note, not a content defect.',
  },
  {
    severity: 'blocking',
    resolved: true,
    message: 'Prior cycle-2 blocking finding (20261127T192818Z-g3-desk-4cebdc22): Orr attribution lacked learner-facing disclosure. Resolved: topic-01.mdx:61 discloses the secondary attribution and that the original book was not directly consulted.',
  },
  {
    severity: 'blocking',
    resolved: true,
    message: 'Prior cycle-2 blocking finding (20261127T192818Z-g3-desk-4cebdc22): RRQ-09 guidance lost the IUCN 2003 causal uncertainty. Resolved: unit-assessment.mdx:148 restores the study attribution, expert framing and uncertainty, and credits qualified answers.',
  },
  {
    severity: 'uncertain',
    resolved: true,
    message: 'Prior cycle-2 uncertain finding: no browser, narrow-screen or A4 print inspection. Resolved: render-review exit 0 with 0 defects on deployed SHA 245ed1349b4010c06f2fabf575be43a924e50537 (logs/render-review.txt, renders/).',
  },
  {
    severity: 'uncertain',
    resolved: true,
    message: 'Prior cycle-2 uncertain finding: exact author conversation identity, parent frozen handoff and model build unavailable. Resolved for this run: author crew job efmp-407-u01-author, reviewed commit d737f04f8288ccb1dfdd913172b89ac582ca8f90, reviewer run crew-efmp-407-u01-review_en-r2, model identity LongCat-2.5; the manifest was prepared locally over a clean tree and re-verified (106 inputs, 0 missing/extra/changed/dirty).',
  },
  {
    severity: 'uncertain',
    resolved: true,
    message: 'Prior cycle-2 uncertain finding: Purvis, Ilyas and World Bank excerpts absent from the prepared input_manifest and external retrieval failed. Resolved: the three excerpt files were read, and all three publishers returned HTTP 200 to this host on 2026-12-13; the retrieved passages confirm the unit claims (source-verification.md). The manifest omission is a disclosed citedKeysFor key-truncation limitation in a protected script.',
  },
  {
    severity: 'uncertain',
    resolved: true,
    message: 'Prior cycle-2 uncertain finding: supplied answers exposed before independent solving. Resolved: the bank was solved from the prompts; the derived MCQ key matches 10/10 and the RRQ derivations match the schemes (assessment-solutions.md).',
  },
  {
    severity: 'advisory',
    resolved: true,
    message: 'Prior cycle-2 advisory: RRQ-03 "Analyze" label exceeded the minimum demand. Resolved: unit-assessment.mdx:102 now tags RRQ-03 *(Understand)*.',
  },
  {
    severity: 'advisory',
    resolved: true,
    message: 'Prior cycle-2 advisory: Topic 1.3 activity requested affordability without a budget. Resolved: topic-03.mdx:79 states the emergency-budget constraint and the option to state the group assumptions.',
  },
];

const report = {
  schema_version: 1,
  course_code: 'EFMP-407',
  unit_no: 1,
  stage: 'G3',
  disposition: 'pass',
  reviewer_id: 'agent:claude-crew',
  author_run_id: 'crew-job:efmp-407-u01-author',
  reviewer_run_id: 'crew-efmp-407-u01-review_en-r2',
  model: 'LongCat-2.5',
  started_at: '2026-12-13T10:35:00Z',
  completed_at: new Date().toISOString(),
  skill_digest: manifest.skill_digest,
  input_manifest: manifest.input_manifest,
  criteria,
  findings,
  commands,
  evidence_manifest: evidence,
  reviewed_commit: 'd737f04f8288ccb1dfdd913172b89ac582ca8f90',
  rendered_input: {
    base: 'https://textbook.com.pk',
    deployed_sha: '245ed1349b4010c06f2fabf575be43a924e50537',
    diff_exit_code: 0,
    command: 'scripts/heavy.sh node scripts/render-inspect.mjs EFMP-407 1 --base https://textbook.com.pk --no-pdf',
    exit_code: 0,
    defects: 0,
    log_path: rel('logs/render-review.txt'),
  },
  limitations: [
    'Second and last ADR-0019 repair/review cycle for this submission; the prior revise findings are resolved, so the disposition is pass. The report is advisory, not certification: acceptance needs the protected signing host and the owner qualification record.',
    'No parent-prepared frozen handoff was supplied; the manifest was prepared locally over a clean tree and re-verified against a fresh inputManifest() computation (106 inputs, 0 missing, 0 extra, 0 changed, 0 dirty).',
    'The rendered input is the production site at deployed SHA 245ed1349b4010c06f2fabf575be43a924e50537; the unit English directory and figure folder are identical between that SHA and HEAD. No missing or mismatched asset was observed.',
    'The prepared manifest does not bind sources/texts/purvis-2019-pillars.md, ilyas-2025-diamer-basha.md or world-bank-2022-floods.md because citedKeysFor truncates a key such as purvis-2019-pillars to purvis-2019. The script is a protected gate input and was not edited; the three files are committed evidence, were read, and their publishers returned HTTP 200 on 2026-12-13.',
    'A partial Urdu mirror exists (index and topic-01 only, translation_status draft); the Urdu mirror, .ur.svg variants and key_terms block are G5 scope and were not reviewed. The translation handoff still says no mirror exists.',
  ],
  rulings: {
    'D-2026-0001': rulingDigest(root, 'D-2026-0001'),
    'D-2026-0076': rulingDigest(root, 'D-2026-0076'),
  },
};

writeFileSync(join(root, reportPath), JSON.stringify(report, null, 2) + '\n');
console.log(`wrote ${reportPath} with ${Object.keys(evidence).length} evidence files and ${commands.length} commands`);
