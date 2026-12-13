import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';

const root = process.cwd();
const hereAbs = join(root, process.argv[2] ?? '.');
const here = relative(root, hereAbs).split('\\').join('/');
const reportPath = 'specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2.json';
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
const rel = (p) => `${here}/${p}`;
const manifest = JSON.parse(readFileSync(join(hereAbs, 'manifest.json'), 'utf8'));

const logs = readdirSync(join(hereAbs, 'logs')).filter((f) => f.endsWith('.txt')).sort();

const commands = [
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
].map((name) => ({ name, exit_code: 0, log_path: rel(`logs/${name}.txt`) }));

const evidence = {};
for (const f of logs) evidence[rel(`logs/${f}`)] = sha(join(hereAbs, 'logs', f));
for (const f of readdirSync(join(hereAbs, 'renders'))) evidence[rel(`renders/${f}`)] = sha(join(hereAbs, 'renders', f));
for (const f of ['manifest.json', 'source-verification.md', 'assessment-solutions.md', 'summary.md', 'limitations.md', 'advisory-tracker-row.md', 'make-report.mjs']) {
  evidence[rel(f)] = sha(join(hereAbs, f));
}

const report = {
  schema_version: 1,
  course_code: 'EFMP-303',
  unit_no: 2,
  stage: 'G3',
  disposition: 'escalate',
  reviewer_id: 'agent:claude-crew',
  author_run_id: 'commit:7ebf738b4',
  reviewer_run_id: 'crew-efmp-303-u02-review_en-r2',
  model: 'Claude Code (model identity LongCat-2.5; exact deployment version unavailable)',
  started_at: '2026-12-13T08:45:00Z',
  completed_at: '2026-12-13T09:15:00Z',
  skill_digest: manifest.skill_digest,
  input_manifest: manifest.input_manifest,
  criteria: [
    {
      id: 'authority',
      status: 'pass',
      evidence: [
        'Scheme-and-Course-guides/extracted-text/2nd 2026.txt:1233-1251 allots Week 3 (National Education Policies Overview), Week 4 (National Education Policy 2009) and Week 5 (National Education Policy 2017) to EFMP-303; specs/content/efmp-303/content-spec.md:196-216 carries the same nine leaves as U2-01..U2-09 with guide refs W3-W5.',
        'specs/content/efmp-303/coverage/unit-02.md:5-13 maps U2-01..U2-09 to headings that exist: topic-01.mdx:34,42,52; topic-02.mdx:35,49,61; topic-03.mdx:35,49,68.',
        'content-spec.md:189-191 binds SLO:EFMP-303-2-1 and -2-2 to guide CLOs 1 and 2; all six English unit files carry clo_refs in frontmatter.',
      ],
    },
    {
      id: 'sources',
      status: 'fail',
      evidence: [
        'F1: docs/semester-2/efmp-303/unit-02/topic-02.mdx:57 says the 2009 policy called for seven per cent of GDP "within ten years"; the cited National Education Policy 2009 (para 57, PDF p. 13) commits to 7% of GDP "by 2015", six years after its November 2009 issue, and para 147 (PDF p. 54) says the document is not bounded by a time frame except international commitments.',
        'F2: docs/semester-2/efmp-303/unit-02/topic-03.mdx:39-45 and unit-assessment.mdx:24 attribute a framework of five pillars (access and equity, quality, governance, relevance, partnership) to the NEP 2017; the cited draft (National Education Policy 2017-2025, Chapter 2, PDF pp. 10-16) organises goals under eight headings and 29 key areas, and its only named pillars are three (Taleem, Tarbiyya, Tazkyya). No five-pillar framework appears in the document.',
        'source-verification.md records the retrieved PDFs (HTTP 200, 2026-12-13), passage quotes and SHA-256 hashes; the remaining retrieved-source claims are supported.',
      ],
    },
    {
      id: 'coverage',
      status: 'pass',
      evidence: [
        'specs/content/efmp-303/coverage/unit-02.md:5-13 and content-spec.md:210-216 partition U2-01..U2-09 across the three topic files with none assigned twice and none unmapped.',
        'Reading minutes: index 4 + topic-01 22 + topic-02 23 + topic-03 23 + assessment 14 + notes 6 = 92, inside the approved 90-120 band (check:depth-gate exit 0).',
        'Assessment spread: topic 2.1 MCQ 1-3 / RRQ 1-3 / ERQ 1; topic 2.2 MCQ 4-7 / RRQ 4-7 / ERQ 2-3; topic 2.3 MCQ 8-10 / RRQ 8-10 / ERQ 4-5 (specs/content/efmp-303/concepts/unit-02.md:5-13).',
      ],
    },
    {
      id: 'assessment',
      status: 'pass',
      evidence: [
        'All 10 MCQs solved independently before the supplied key was read; the derived key matches the supplied key 10/10 (assessment-solutions.md).',
        'RRQ band Understand-to-Analyze and ERQ band Analyze-to-Evaluate/Create honoured (check:bloom-bands exit 0); RRQ model answers, mark schemes and ERQ rubrics read, no conflicting keys (check:no-answer-keys exit 0).',
        'Advisory A-1: the MCQ key is B7 / C3 with no A or D, so an all-B sheet scores 7/10 (unit-assessment.mdx:34-92,138-147).',
        'Advisory A-2: RRQ 1 scheme (unit-assessment.mdx:151) does not credit the explanation its question asks for, RRQ 5 accepts three reasons for a two-reason question, and ERQ 1 rubric (lines 175-179) credits one factor for a three-factor question.',
      ],
    },
    {
      id: 'accessibility',
      status: 'pass',
      evidence: [
        'render-review exit 0 against https://textbook.com.pk at deployed SHA 24220b9f712e2afbe4452d1318596ae047cd16a2; git diff --quiet <deployed-sha> HEAD on docs/semester-2/efmp-303/unit-02/ and static/img/figures/efmp-303/unit-02/ exits 0, so the deployed build is the reviewed input; 6 pages, 0 defects (logs/render-review.txt, renders/).',
        'Desktop 1280x900: 0 broken or unserved images, 0 missing alt, no heading-level jumps, no horizontal overflow. Narrow 360x780: 0px document overflow; the one wide table scrolls in its own container with tabindex=0 and aria-label "Scrollable table". A4 print 794px: 0 clipped elements, every figure fits.',
        'measure-figure-text exit 0 on all 24 unit SVGs locally and with --ci-fonts; fig-U2-1.svg widest text ends at 768.4px in a 780px viewBox (logs/measure-figure-text.txt, logs/measure-figure-text-ci-fonts.txt).',
      ],
    },
    {
      id: 'readability',
      status: 'pass',
      evidence: [
        'All seven English files read in full. The register holds for an HSC/intermediate graduate: short single-idea paragraphs, a classroom vignette before each abstraction, and technical terms defined at first use (national education policy at topic-01.mdx:58, curriculum reform and quality assurance at topic-03.mdx:51,59).',
        'check:no-em-dash exit 0 (logs/check-no-em-dash.txt); validate:content exit 0 (logs/validate-content.txt).',
      ],
    },
    {
      id: 'pedagogy',
      status: 'pass',
      evidence: [
        'The nine-part learning cycle is intact and ordered in all four topic files (check:depth-gate exit 0); each carries a classroom situation, a named activity with grouping, time and materials, retrieval checks, a self-assessment checklist, a practicum task, a summative task with a rubric and a further-reading list.',
        'The approved misconceptions (content-spec.md:222-223) are named and corrected: topic-01.mdx:58, topic-02.mdx:76, topic-03.mdx:78; unit-teacher-notes.mdx:38-43 gives handling strategies.',
        'Activities are feasible in the stated Pakistani context (pairs or groups of 3-4, about 25 minutes, no specialised materials), and progression runs classroom situation to explanation, activity, retrieval, reflection and assessment.',
      ],
    },
  ],
  findings: [
    {
      severity: 'blocking',
      resolved: false,
      message: 'F1 (sources): docs/semester-2/efmp-303/unit-02/topic-02.mdx:57 states the NEP 2009 spending target as seven per cent of GDP "within ten years". The cited policy (National Education Policy 2009, para 57) commits to 7% of GDP by 2015, and para 147 states the document is not bounded by a time frame except international commitments. Repair: state "by 2015" or cite the implementation plan, and adjust the surrounding sentence.',
    },
    {
      severity: 'blocking',
      resolved: false,
      message: 'F2 (sources): docs/semester-2/efmp-303/unit-02/topic-03.mdx:39-45 and unit-assessment.mdx:24 attribute a five-pillar framework (access and equity, quality, governance, relevance, partnership) to the NEP 2017. The cited draft (National Education Policy 2017-2025, Chapter 2 and Key Areas) contains no five-pillar framework; its goals fall under eight headings and 29 key areas, and its only named pillars are three (Taleem, Tarbiyya, Tazkyya). Repair: use the document\'s actual goal and key-area structure, or present the five themes as the unit\'s own organising summary with no policy attribution. The Urdu mirror repeats the claim and must be repaired with it.',
    },
    {
      severity: 'blocking',
      resolved: false,
      message: 'F3 (process): exhausted repair limits. This is the second and last ADR-0019 repair/review cycle for this submission (ADR-0019: "Allow at most two repair-and-review cycles per stage per submission, then escalate"). F1 and F2 are unresolved blocking content defects, so the unit cannot be repaired and re-reviewed without the owner\'s authorisation recorded in specs/decisions/log.md. Escalate to the owner.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'A-1 (assessment): the MCQ key is B7 / C3 / A0 / D0 (unit-assessment.mdx:138-147); an all-B answer sheet scores 7/10 and options A and D are never keyed. No style-guide rule is breached, but the key is weak.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'A-2 (assessment): RRQ 1 (unit-assessment.mdx:98,151) asks for an explanation of one policy\'s focus but its 3 marks credit only the named policies; RRQ 5 (lines 106,159) accepts three reasons for a two-reason question; ERQ 1 (lines 122,175-179) asks for three factors but its rubric credits "at least one factor".',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'A-3 (sources): topic-03.mdx:39 presents "quality education for all" as the 2017 policy\'s vision; the draft\'s named vision is "Pakistan Vision 2025", and the phrase appears in the SDG 4 discussion (PDF pp. 148, 166, 174).',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'A-4 (sources): specs/content/efmp-303/sources/unit-02.md:9-21 declares nep2009 and nep2017 under "## Unverifiable sources", but both full texts were retrieved on 2026-12-13 (HTTP 200, full PDFs read; hashes in source-verification.md). The declaration understates retrievability and should be updated once F1 and F2 are repaired.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior cycle-2 blocking finding (20261122T175629Z-g3-desk-1eac8187): English fig-U2-1.svg title overflowed the 780px viewBox by 10px. Resolved: the redrawn SVG measures 768.4px, measure-figure-text exits 0 locally and with --ci-fonts, and render-inspect section D reports it clean.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior cycle-2 uncertain finding: repository-wide check:figures exited 1 on other courses\' pre-existing desc/alt mismatches. Resolved: check:figures exits 0 repository-wide (logs/check-figures.txt).',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior cycle-2 advisory: further-reading URLs in topic-02 and topic-03. Resolved: both returned HTTP 200 on 2026-12-13 and the documents were downloaded and read (source-verification.md).',
    },
  ],
  commands,
  evidence_manifest: evidence,
  reviewed_commit: '029228026eff3f492d4f12032ec6a2fa2aa0dc6b',
  rendered_input: {
    base: 'https://textbook.com.pk',
    deployed_sha: '24220b9f712e2afbe4452d1318596ae047cd16a2',
    diff_exit_code: 0,
    command: 'scripts/heavy.sh node scripts/render-inspect.mjs EFMP-303 2 --base https://textbook.com.pk --no-pdf',
    exit_code: 0,
    defects: 0,
    log_path: rel('logs/render-review.txt'),
  },
  limitations: [
    'Second and last ADR-0019 repair/review cycle for this submission; F1 and F2 are unresolved blocking defects, so the report escalates and any further repair cycle needs the owner\'s authorisation recorded in specs/decisions/log.md.',
    'No parent-prepared frozen handoff was supplied; the manifest was prepared locally over a clean tree and re-verified against a fresh inputManifest() computation (105 inputs, 0 missing, 0 extra, 0 changed, 0 dirty).',
    'The rendered input is the production site at deployed SHA 24220b9f712e2afbe4452d1318596ae047cd16a2; the unit English directory and figure folder are identical between that SHA and HEAD. No missing or mismatched asset was observed.',
    'The early-policy narrative rests on Khan (2018), a reading-list title with no bound text, and on gem-report2020, whose text was not retrieved; those claims remain unverified as the unit\'s own declaration states.',
    'Urdu mirror, .ur.svg variants and the key_terms block are G5 scope and were not reviewed.',
    'specs/gaps.md and specs/decisions/log.md are not cited, so the report carries no rulings block.',
  ],
};

writeFileSync(join(root, reportPath), JSON.stringify(report, null, 2) + '\n');
console.log(`wrote ${reportPath} with ${Object.keys(evidence).length} evidence files and ${commands.length} commands`);
