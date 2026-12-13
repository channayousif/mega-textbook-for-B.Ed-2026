import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const root = process.cwd();
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');

const base = 'specs/content/gnas-301/reviews/unit-04/G3/round-03';
const logs = readdirSync(join(root, base, 'logs')).sort().map((f) => `${base}/logs/${f}`);
const renders = readdirSync(join(root, base, 'renders')).sort()
  .filter((f) => /\.png$/.test(f)).map((f) => `${base}/renders/${f}`);
const evidencePaths = [
  `${base}/manifest.json`,
  ...logs,
  `${base}/renders/render-inspect.log`,
  `${base}/renders/render-inspect.json`,
  ...renders,
];
const evidence_manifest = Object.fromEntries(evidencePaths.map((p) => [p, sha(join(root, p))]));

const manifest = JSON.parse(readFileSync(join(root, base, 'manifest.json'), 'utf8'));

const report = {
  schema_version: 1,
  course_code: 'GNAS-301',
  unit_no: 4,
  stage: 'G3',
  disposition: 'revise',
  reviewer_id: 'agent:g3-reviewer',
  author_run_id: 'commit:f0b5147c88ea4bd4340735fbcab402ae4830e4c0',
  reviewer_run_id: 'agent-g3-gnas301-u4-run003',
  model: 'LongCat-2.5',
  started_at: '2026-12-13T06:24:46Z',
  completed_at: '2026-12-13T06:43:37Z',
  skill_digest: manifest.skill_digest,
  input_manifest: manifest.input_manifest,
  rulings: {
    'D-2026-0001': 'bfd5624024eb20bb942f84aa16e29fdb18bb0afd93455f00a066a8c3878f379d',
    'D-2026-0021': 'dc57cf3d031b0de79ecf3f6ce1bdb7cf8b6d13ea0475c97c7d6762f7578721e4',
  },
  criteria: [
    {
      id: 'authority',
      status: 'pass',
      evidence: [
        'specs/content/gnas-301/content-spec.md:590-738 (approved G1 Unit 4 spec, sub-topic checklist U4-01..U4-15)',
        'specs/content/gnas-301/coverage/unit-04.md:10-29 (all 15 sub-topics mapped to the exact ### heading that teaches them)',
        'docs/semester-1/gnas-301/unit-04/index.mdx:28-41 (unit learning outcomes trace to SLO:GNAS-301-4-1/2/3)',
        'docs/semester-1/gnas-301/unit-04/topic-01.mdx:35-58, topic-02.mdx:34-60, topic-03.mdx:37-81, topic-04.mdx:34-88, topic-05.mdx:37-86, topic-06.mdx:35-85, topic-07.mdx:37-93',
      ],
    },
    {
      id: 'sources',
      status: 'fail',
      evidence: [
        'specs/content/gnas-301/sources/unit-04.md:12-20 (seven registered keys; all coverage mappings verified against the bound excerpts)',
        'specs/content/gnas-301/sources/texts/khan2024.md:19-25, nafees2019.md:19-25, abbasi2022.md:23-30, who-occupational-health.md:23-34, who-mental-health-work.md:17-21, who-hearing-2026.md:17-22',
        'specs/content/gnas-301/sources/unit-04.md:22-41 (## Unverifiable sources: harrington-gill declared; shilling absent)',
        'docs/semester-1/gnas-301/unit-04/topic-02.mdx:137-138, topic-03.mdx:146-147, topic-06.mdx:150-151 (Shilling cited by reference)',
        'specs/content/gnas-301/content-spec.md:134, 669 (shilling mapped to Unit 4)',
      ],
    },
    {
      id: 'coverage',
      status: 'pass',
      evidence: [
        'specs/content/gnas-301/coverage/unit-04.md:10-29 (U4-01..U4-15 total, disjoint, each mapped to a real ### heading)',
        'docs/semester-1/gnas-301/unit-04/topic-01.mdx:35,60; topic-02.mdx:34; topic-03.mdx:37,55; topic-04.mdx:34,54; topic-05.mdx:37,67; topic-06.mdx:35,52; topic-07.mdx:37,56,67 (headings match the coverage Section cells)',
        'specs/content/gnas-301/concepts/unit-04.md:16-27 (all 15 sub-topics reached by a concept; check:concept-graph exit 0)',
      ],
    },
    {
      id: 'assessment',
      status: 'pass',
      evidence: [
        'docs/semester-1/gnas-301/unit-04/unit-assessment.mdx:42-143 (10 MCQ / 10 RRQ / 5 ERQ; per-topic >=1 MCQ and >=1 RRQ; ERQ-1..5 integrate 4.1-4.2, 4.3-4.4, 4.5, 4.6, 4.6-4.7)',
        'docs/semester-1/gnas-301/unit-04/unit-assessment.mdx:145-215 (bounded Answers and marking guidance; MCQ key independently re-derived 1-a,2-b,3-d,4-b,5-c,6-c,7-a,8-b,9-c,10-d; RRQ mark schemes and ERQ analytic rubrics present)',
        'specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/check_bloom-bands.log (exit 0)',
      ],
    },
    {
      id: 'accessibility',
      status: 'pass',
      evidence: [
        'specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/render-review.log (render-inspect against https://textbook.com.pk, deployed SHA e67f75df, 10 pages, 21 placed figures, 0 defects)',
        'specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/desktop-index.png .. desktop-unit-teacher-notes.png (1280x900: no broken images, no missing alt, no bare/vague links, no skipped heading levels)',
        'specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/narrow360-index.png .. narrow360-unit-teacher-notes.png (360x780: docHorizontalOverflow=0 on every page; the one HTML table per topic fits)',
        'specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/render-review.log (A4 794px print: clippedElems=0 on every page, every figure fits; answer-key headings confined to the final section)',
        'specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/measure-figure-text.log and measure-figure-text-ci-fonts.log (56 SVG variants exit 0)',
      ],
    },
    {
      id: 'readability',
      status: 'pass',
      evidence: [
        'docs/semester-1/gnas-301/unit-04/topic-01.mdx:22-118, topic-02.mdx:22-99, topic-03.mdx:22-107, topic-04.mdx:22-116, topic-05.mdx:22-114, topic-06.mdx:22-111, topic-07.mdx:22-121 (classroom situation, explanation, worked example, misconception, summary)',
        'docs/semester-1/gnas-301/unit-04/topic-01.mdx:62-64 (Incident glossary term defined in-line), topic-05.mdx:53-61 (incident pyramid and Swiss cheese defined), topic-06.mdx:54-56 (HSE plan defined)',
        'docs/semester-1/gnas-301/unit-04/index.mdx:43-46 (prerequisite knowledge stated)',
      ],
    },
    {
      id: 'pedagogy',
      status: 'pass',
      evidence: [
        'docs/semester-1/gnas-301/unit-04/topic-01.mdx:85-90, topic-02.mdx:76-82, topic-03.mdx:83-89, topic-04.mdx:90-96, topic-05.mdx:88-94, topic-06.mdx:87-92, topic-07.mdx:95-100 (feasible Pakistan/Sindh classroom activities with time budgets)',
        'docs/semester-1/gnas-301/unit-04/topic-01.mdx:120-125, topic-02.mdx:108-112, topic-03.mdx:116-120, topic-04.mdx:125-129, topic-05.mdx:123-128, topic-06.mdx:120-124, topic-07.mdx:130-134 (practicum-school transfer task per topic)',
        'docs/semester-1/gnas-301/unit-04/unit-teacher-notes.mdx:17-73 (sequencing, misconceptions to probe, activity management, practicum links)',
      ],
    },
  ],
  findings: [
    {
      severity: 'blocking',
      resolved: false,
      message: 'sources/unit-04.md omits the guide-required print reading `shilling`, which the unit cites by reference in topic-02.mdx:137-138, topic-03.mdx:146-147 and topic-06.mdx:150-151 and which content-spec.md:134 (Reading list) and content-spec.md:669 (Unit 4 Mapped readings) both map to Unit 4. It has no row in the sources table and no bullet under `## Unverifiable sources`, so the file\'s own claim ("Every key cited ... in the unit\'s per-topic ## Further reading sections appears here") is false and the declaration is incomplete for a print monograph whose text this host could not obtain. No prose claim rests on it (the learner-facing entries carry the D-2026-0001 flag), so the repair is registration, not re-attribution: add a shilling row (Kind: guide-required, print, D-2026-0001) and an Unverifiable-sources bullet with the retrieval attempts, the date and the owner authorisation. G3 reference "Unavailable source text": an undeclared missing source remains a failure.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'CARRIED from 20261108T203238Z-g3-desk-6fc6eb05.json. The shared excerpt notes are still not fully unit-neutral: sources/texts/abbasi2022.md:23 and sources/texts/who-hearing-2026.md:17 keep "## What this supports in GNAS-301 Unit 3" headings and do not record Unit 4\'s use, while sources/unit-04.md:45-47 says the shared excerpts "have been updated to unit-neutral headings with aligned support notes". who-occupational-health.md:23-34 and who-mental-health-work.md:17-21 are unit-neutral and correct. Repair: align the two remaining headings/notes, or correct the sources/unit-04.md sentence to name the excerpts still Unit-3-scoped (who-hearing-2026 is deliberately preserved to protect Unit 3\'s bound G2 evidence).',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'topic-07.mdx:48 cites the hearing-loss fact sheet as "(WHO, 2026)" and topic-07.mdx:50 cites the mental-health fact sheet as "(WHO, 2026b)". With two WHO 2026 sources in one topic, both need the letter: the hearing-loss citation should read "(WHO, 2026a)" (Deafness and hearing loss precedes Mental health at work alphabetically). The sources table and Further reading are correct; only the in-text letter is missing.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'sources/unit-04.md:20 says harrington-gill supports "topic-01.mdx to topic-07.mdx ## Further reading", but topic-03.mdx:139-147 lists Shilling, not Harrington, in Further reading. The coverage mapping (U4-02/03/05/06/08/09/10/11/12/14/15) is correct; only the Further-reading scope phrase is inaccurate. Repair: narrow the phrase to the six topics that list it (4.1, 4.2, 4.4, 4.5, 4.6, 4.7).',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'ROUND-3 VERIFICATION (closes the 20261108 uncertain finding): render-review was performed this run against the production build at https://textbook.com.pk, deployed SHA e67f75df8fcf227d8ba9eb164d724a2d711bc28c (git diff e67f75df..HEAD over docs/semester-1/gnas-301/unit-04/ and static/img/figures/gnas-301/unit-04/ is empty). render-inspect GNAS-301 4 --base https://textbook.com.pk --no-pdf exited 0 with 0 defects over 10 pages and 21 placed figures: desktop 1280x900 (no broken images, no missing alt, no bare/vague links, no skipped heading levels), narrow 360x780 (docHorizontalOverflow=0 on every page), A4 794px print (clippedElems=0, every figure fits, answer-key headings confined to the final section). Log: round-03/logs/render-review.log; PNGs: round-03/renders/.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'ROUND-2 BLOCKERS VERIFIED RESOLVED against the current files: (a) coverage/unit-04.md:12,16 grounds abbasi2022 only on U4-01 and U4-04 and sources/unit-04.md:16 scopes its support to those two uses; no U4-05/U4-08/U4-09 phantom mapping remains; (b) coverage/unit-04.md:22 grounds U4-10 on harrington-gill and sources/unit-04.md:18 scopes who-mental-health-work to topic-07 U4-13 only; (c) the duplicate U4-01 row is gone (coverage lines 10-13 are four distinct keys); (d) the MCQ key is balanced (1-a,2-b,3-d,4-b,5-c,6-c,7-a,8-b,9-c,10-d); (e) topic-03.mdx:51-53 scopes the abbasi2022 citation to the method claim; (f) topic-04.mdx:76 reads "factories like the one in the Karachi fire"; (g) concepts/unit-04.md no longer lists RRQ-04 under CON-4 or MCQ-08 under CON-11; (h) all Further reading entries are descriptive markdown links; (i) measure-figure-text exits 0 on all 56 SVG variants with and without --ci-fonts.',
    },
  ],
  commands: [
    { name: 'validate:content', exit_code: 0, log_path: `${base}/logs/validate_content.log` },
    { name: 'check:depth-gate', exit_code: 0, log_path: `${base}/logs/check_depth-gate.log` },
    { name: 'check:figures', exit_code: 0, log_path: `${base}/logs/check_figures.log` },
    { name: 'check:no-em-dash', exit_code: 0, log_path: `${base}/logs/check_no-em-dash.log` },
    { name: 'check:no-answer-keys', exit_code: 0, log_path: `${base}/logs/check_no-answer-keys.log` },
    { name: 'check:docs-sync', exit_code: 0, log_path: `${base}/logs/check_docs-sync.log` },
    { name: 'render-review', exit_code: 0, log_path: `${base}/logs/render-review.log` },
    { name: 'check:concept-graph', exit_code: 0, log_path: `${base}/logs/check_concept-graph.log` },
    { name: 'check:bloom-bands', exit_code: 0, log_path: `${base}/logs/check_bloom-bands.log` },
    { name: 'measure-figure-text', exit_code: 0, log_path: `${base}/logs/measure-figure-text.log` },
    { name: 'measure-figure-text --ci-fonts', exit_code: 0, log_path: `${base}/logs/measure-figure-text-ci-fonts.log` },
    { name: 'check:content', exit_code: 0, log_path: `${base}/logs/check-content.log` },
  ],
  evidence_manifest,
};

const out = `specs/content/gnas-301/reviews/unit-04/G3/${report.reviewer_run_id}.json`;
writeFileSync(join(root, out), JSON.stringify(report, null, 2) + '\n');
console.log(`wrote ${out} (${Object.keys(evidence_manifest).length} evidence files)`);
