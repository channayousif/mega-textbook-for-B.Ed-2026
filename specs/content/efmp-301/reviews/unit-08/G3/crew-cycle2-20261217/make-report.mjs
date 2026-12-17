#!/usr/bin/env node
/**
 * Build the G3 cycle-2 report for EFMP-301 Unit 8 and hash its evidence.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';

const root = process.cwd();
const folder = 'specs/content/efmp-301/reviews/unit-08/G3/crew-cycle2-20261217';
const reportPath = `${folder}.json`;
const manifest = JSON.parse(readFileSync(join(folder, 'manifest.json'), 'utf8'));

const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const evidenceFiles = walk(folder).filter((p) => p !== reportPath);
const evidence_manifest = Object.fromEntries(
  evidenceFiles.sort().map((p) => [relative(root, p), sha(p)]),
);

const report = {
  schema_version: 1,
  course_code: 'EFMP-301',
  unit_no: 8,
  stage: 'G3',
  disposition: 'pass',
  reviewer_id: 'agent:agy2',
  author_run_id: 'commit:4dffdd2afb64ff0ab359aa8d474e7ff0098b70ff',
  reviewer_run_id: '93a0b2c4-2040-40b5-ac31-d2725d7d507f',
  model: 'Gemini 4 Hydrogen',
  started_at: '2026-12-17T00:17:02.000Z',
  completed_at: new Date().toISOString(),
  skill_digest: manifest.skill_digest,
  input_manifest: manifest.input_manifest,
  criteria: [
    {
      id: 'authority',
      status: 'pass',
      evidence: [
        'Scheme-and-Course-guides/extracted-text/1st 2026.txt:1037 (CLO 3) and :1139-1144 (Week 13, Chapter 8: Principles of classroom management; Creating positive learning environments; Managing discipline and behavior).',
        'specs/content/efmp-301/content-spec.md:940-1033 fixes approved G1 scope (U8-1..U8-5) across topic-01..topic-03; specs/content/efmp-301/coverage/unit-08.md:8-12 maps every sub-topic to a taught heading.',
        'docs/semester-1/efmp-301/unit-08/index.mdx:31-43 states the unit outcomes; topic-01.mdx, topic-02.mdx, and topic-03.mdx teach all five sub-topics under their mapped headings.',
      ],
    },
    {
      id: 'sources',
      status: 'pass',
      evidence: [
        'specs/content/efmp-301/sources/texts/seifert2009.md:226-254 (Chapter 7) binds the prevention quote (topic-01.mdx:62-63), room arrangement for learning (topic-02.mdx:47-51), rules few & responsibility-focused (topic-03.mdx:48-52), natural and logical consequences (topic-03.mdx:56-62), and response-repertoire headings.',
        'specs/content/efmp-301/sources/unit-08.md:14, :20, and :22-31 explicitly distinguish Seifert & Sutton (2009) Chapter 7 support from the unit synthesis (five-part environment, five-step escalation ladder) and illustrative classrooms (two Class 5 rooms, Sukkur room, Tando Allahyar head teacher), and attribute Practical Work to generic course-guide categories (1st 2026.txt:1182-1189).',
        'No "## Unverifiable sources" declaration is required: seifert2009 was retrieved and read (2026-09-24) and prose claims are qualified to match bound support.',
      ],
    },
    {
      id: 'coverage',
      status: 'pass',
      evidence: [
        'All five sub-topics taught under mapped headings: U8-1/U8-2 in topic-01.mdx, U8-3 in topic-02.mdx, U8-4/U8-5 in topic-03.mdx (specs/content/efmp-301/coverage/unit-08.md:8-12, :20-22).',
        'specs/content/efmp-301/concepts/unit-08.md:14-22 maps CON:EFMP-301-8-1..8-9 with SLO refs and all 10/10/5 assessment item IDs, including RRQ-10 mapped to CON:EFMP-301-8-5.',
        'check:depth-gate and check:concept-graph exited 0.',
      ],
    },
    {
      id: 'assessment',
      status: 'pass',
      evidence: [
        'Independent solve of all 10 MCQs, 10 RRQs, and 5 ERQs before consulting answers matches unit-assessment.mdx:161-250 (see assessment-solutions.md).',
        'MCQ spread 4/3/3 (8.1: 1-4; 8.2: 5,6,10; 8.3: 7-9), balanced keys (a=3, b=3, c=2, d=2); RRQ spread 3/4/3 (8.1: 1-3; 8.2: 4-6,10; 8.3: 7-9) matching content-spec.md:1025-1032.',
        'ERQ shared instruction states 400-500 words (unit-assessment.mdx:130) and all five analytic rubrics (:207-250) award 4/20 for within 400-500 words, sum to 20, and demand Analyze/Create.',
      ],
    },
    {
      id: 'accessibility',
      status: 'pass',
      evidence: [
        'render-review exit 0 against production build (https://textbook.com.pk, deployed SHA 624d699e27cbb92c4b6e798e8b6f783e9fcd9eda, git diff empty for Unit 8): desktop 1280x900, narrow 360x780, A4 794px print emulation; 0 defects; 12 PNGs under render/.',
        'Every page: heading order no skipped levels, missingAlt=0, visibleBroken=0, hOverflow=false; unit-teacher-notes table scrolls via TABLE with tabindex=0 and aria-label; print clippedElems=0 and answer keys hidden; measure-figure-text exit 0 (default and --ci-fonts) on all 24 SVGs.',
      ],
    },
    {
      id: 'readability',
      status: 'pass',
      evidence: [
        'HSC/intermediate-graduate register held across index.mdx and topic-01..03.mdx; core terms defined at first use with Sindh classroom anchors (Hyderabad, Sukkur, Tando Allahyar) and explicit links to Units 1-7.',
        'Misconception ("a well-managed class is a silent class") is directly addressed in topic-01.mdx:88-93 and unit-teacher-notes.mdx:60-76.',
      ],
    },
    {
      id: 'pedagogy',
      status: 'pass',
      evidence: [
        'All three topics follow the full pedagogical sequence: classroom situation, explanation, paired 20-minute activity, 5 Bloom-tagged retrieval questions, summary, self-assessment checklist, practicum task, and summative task with mini-rubric.',
        'unit-teacher-notes.mdx provides Week 13 three-session pacing, misconception handling, banked language guidance, and the ladder-tally practical work behind ERQ-04.',
      ],
    },
  ],
  findings: [
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior blocking R1 resolved: RRQ-10 at unit-assessment.mdx:125-126 now tests feedback at the centre of the positive learning environment (topic-02.mdx:71-74), restoring the 3/4/3 RRQ spread.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior blocking ERQ word-limit defect resolved: unit-assessment.mdx:130 states "Answer each in 400-500 words" and all five ERQ rubrics (:214,:223,:232,:241,:250) match.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior advisories R2, R3, R4, R8 and prior uncertain source/render/handoff findings all verified resolved on HEAD 4dffdd2afb64ff0ab359aa8d474e7ff0098b70ff and deployed SHA 624d699e27cbb92c4b6e798e8b6f783e9fcd9eda.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'unit-assessment.mdx:71 MCQ-5 stem contains "**relationship**" which renders with literal asterisks in the live MCQ component (non-blocking formatting advisory).',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'topic-01.mdx, topic-02.mdx, topic-03.mdx Further Reading sections use a bare Open Textbook Library URL (retained as course convention).',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'specs/content/efmp-301/content-spec.md:948-949 lists untaught key terms beyond the banked term retained in unit-teacher-notes.mdx:80 (approved G1 spec advisory, not edited).',
    },
  ],
  commands: [
    {
      name: 'validate:content',
      exit_code: 0,
      log_path: `${folder}/logs/validate:content.log`,
    },
    {
      name: 'check:depth-gate',
      exit_code: 0,
      log_path: `${folder}/logs/check:depth-gate.log`,
    },
    {
      name: 'check:figures',
      exit_code: 0,
      log_path: `${folder}/logs/check:figures.log`,
    },
    {
      name: 'check:no-em-dash',
      exit_code: 0,
      log_path: `${folder}/logs/check:no-em-dash.log`,
    },
    {
      name: 'check:no-answer-keys',
      exit_code: 0,
      log_path: `${folder}/logs/check:no-answer-keys.log`,
    },
    {
      name: 'check:docs-sync',
      exit_code: 0,
      log_path: `${folder}/logs/check:docs-sync.log`,
    },
    {
      name: 'render-review',
      exit_code: 0,
      log_path: `${folder}/logs/render-review.txt`,
    },
    {
      name: 'check:content',
      exit_code: 0,
      log_path: `${folder}/logs/check-content.log`,
    },
    {
      name: 'build:content-status',
      exit_code: 0,
      log_path: `${folder}/logs/build-content-status.log`,
    },
    {
      name: 'measure-figure-text',
      exit_code: 0,
      log_path: `${folder}/logs/measure-figure-text.log`,
    },
    {
      name: 'measure-figure-text-ci-fonts',
      exit_code: 0,
      log_path: `${folder}/logs/measure-figure-text-ci-fonts.log`,
    },
  ],
  evidence_manifest,
};

writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
console.log(`Wrote ${reportPath} with ${Object.keys(evidence_manifest).length} evidence files.`);
