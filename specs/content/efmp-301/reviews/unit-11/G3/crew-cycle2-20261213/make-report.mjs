#!/usr/bin/env node
/**
 * Build the G3 cycle-2 report for EFMP-301 Unit 11 and hash its evidence.
 * Reviewer-authored evidence builder; it asserts nothing about the content.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';

const root = process.cwd();
const folder = 'specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213';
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
  unit_no: 11,
  stage: 'G3',
  disposition: 'pass',
  reviewer_id: 'agent:claude',
  author_run_id: 'commit:4df3894146da36a623280ca631c7bf67fc4015f4',
  reviewer_run_id: 'crew-cycle2-20261213',
  model: 'LongCat-2.5',
  started_at: '2026-12-13T07:42:20.527Z',
  completed_at: new Date().toISOString(),
  skill_digest: manifest.skill_digest,
  input_manifest: manifest.input_manifest,
  criteria: [
    {
      id: 'authority',
      status: 'pass',
      evidence: [
        'Scheme-and-Course-guides/extracted-text/1st 2026.txt:1162-1164 allots Week 16 (Chapters 11 & 12, combined + course review) the bullet "Mental health and well-being in schools".',
        'specs/content/efmp-301/content-spec.md:1217-1244 fixes the approved G1 scope (U11-1..U11-4) and :1251-1254 maps the sub-topics to the two topics; specs/content/efmp-301/coverage/unit-11.md:8-12 maps every sub-topic to a taught heading.',
        'docs/semester-1/efmp-301/unit-11/index.mdx:33-44 states the four unit outcomes; topic-01.mdx and topic-02.mdx teach all four under the mapped headings.',
      ],
    },
    {
      id: 'sources',
      status: 'pass',
      evidence: [
        'sources/texts/who2026.md:10-27 binds the definition, the basic-human-right framing, environment-reshaping and the SEL-across-income-levels passages used at topic-01.mdx:46-70 and topic-02.mdx:42-62.',
        'sources/texts/who2000.md:14-43 binds the observable-signs passage and the lasting/worsening rule used at topic-01.mdx:88-101; :39-43 binds the rapid-change passage; :45-58 binds the talking misconception used at topic-01.mdx:113-122; :60-73 binds alerting the school team and active, personal, prompt referral used at topic-02.mdx:81-92.',
        'sources/unit-11.md:14-18 registers who2026, who2000 and seifert2009 (background only, no Unit 11 prose claim); coverage/unit-11.md:8-12 and :20-24 align with it.',
        'No "## Unverifiable sources" declaration is required: every cited source was retrieved and read (who2026 2026-09-24, who2000 2026-11-03).',
      ],
    },
    {
      id: 'coverage',
      status: 'pass',
      evidence: [
        'All four sub-topics taught under the mapped headings: U11-1/U11-2 in topic-01.mdx, U11-3/U11-4 in topic-02.mdx; specs/content/efmp-301/coverage/unit-11.md:8-12.',
        'check:depth-gate exit 0 (concept coverage, required blocks, formative floor, reading-minutes band, coverage-sources consistency).',
        'specs/content/efmp-301/concepts/unit-11.md:14-18 carries five concepts with SLO refs and derived assessment item IDs.',
      ],
    },
    {
      id: 'assessment',
      status: 'pass',
      evidence: [
        'Independent solve of all 10 MCQs and 10 RRQs before consulting the key: derived keys 1b,2c,3b,4b,5c,6d,7b,8c,9c,10b match unit-assessment.mdx:162-176; see assessment-solutions.md.',
        'MCQ spread 5/5 (11.1: 1,3,4,5,7; 11.2: 2,6,8,9,10) and RRQ spread 5/5 (11.1: 1,2,3,5,6; 11.2: 4,7,8,9,10) match content-spec.md:1297-1298; ERQ 1-2 / 3-4 / 5 integrative matches :1300-1302; bank is 10/10/5 and every item is Bloom-tagged.',
        'ERQ rubrics at unit-assessment.mdx:210-257 are analytic, 20 marks each, with at least one Analyze-or-higher criterion; the word count is stated at :129.',
      ],
    },
    {
      id: 'accessibility',
      status: 'pass',
      evidence: [
        'render-review exit 0 against the production build (deployed SHA f0b5147c88ea4bd4340735fbcab402ae48304c0, diff empty): desktop 1280x900, narrow 360x780, A4 794px print emulation; 0 defects; 10 PNGs under render/.',
        'Every page: heading order no skipped levels, missingAlt=0, bareUrlLinks=0, vagueLinks=0, hOverflow=false; content tables fit at 360px; print figures fit; SVG text geometry clean (measure-figure-text exit 0 with default and --ci-fonts).',
      ],
    },
    {
      id: 'readability',
      status: 'pass',
      evidence: [
        'HSC/intermediate-graduate register held across index.mdx and topic-01/02.mdx; short sentences, active voice, one concept per paragraph.',
        'Core terms defined at first use (mental health, well-being, demands, supports, the three-part role); the two same-day signs and the referral line are stated plainly.',
      ],
    },
    {
      id: 'pedagogy',
      status: 'pass',
      evidence: [
        'Full nine-part learning cycle present and ordered in both topic files (check:depth-gate exit 0).',
        'Activities are feasible in Pakistani teacher-training contexts with ordinary materials (balance of one pupil, walk of the timetable, four-minute rehearsal).',
        'Progression runs classroom situation to explanation, activity, retrieval, reflection and assessment; misconception callouts name and clear the target myths (topic-01.mdx:72-78,113-122; topic-02.mdx:100-108).',
      ],
    },
  ],
  findings: [
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior finding 1 (Seifert background-only) verified resolved: sources/unit-11.md:18 declares background only and sources/texts/seifert2009.md carries no Unit 11 prose claim.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior finding 2 (MCQ spread and keys) verified resolved: 11.1 = 1,3,4,5,7 and 11.2 = 2,6,8,9,10 (5/5); keys 1b,2c,3b,4b,5c,6d,7b,8c,9c,10b all match the taught content.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior finding 3 (ERQ distribution) verified resolved: ERQ 1-2 assess 11.1, ERQ 3-4 assess 11.2, ERQ 5 integrates both, matching content-spec.md:1300-1302.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior finding 4 (bare URLs) is stale against the bytes the prior report bound: topic-01.mdx:196-204 and topic-02.mdx:178-186 already use descriptive linked titles, and render-review reports bareUrlLinks=0 on all five pages.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior finding 5 (talking-plants-the-idea) is stale: topic-01.mdx:113-122 and unit-teacher-notes.mdx:89-97 carry the explicit sourced correction.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior finding 6 (historical manifest drift) resolved as a process note; the original report and manifest are preserved.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior finding 7 (banked vs authored terms) is stale: unit-teacher-notes.mdx:103-110 separates banked Anxiety/Stress from authored Mental Health/Well-being.',
    },
    {
      severity: 'blocking',
      resolved: true,
      message: 'Prior blocking source-support gap resolved: sources/texts/who2000.md:14-73 now binds the observable signs, the lasting/worsening rule, the rapid-change passage and the referral route; sources/unit-11.md:17 maps U11-2 and U11-4 to who2000; the unsupported claims named in the prior report (local frequency, clustered Monday absences, sudden calm implying a decision) are removed from topic-01.mdx:88-101 and topic-02.mdx:81-92. The prior report manifest already bound this who2000.md (156e0412...).',
    },
    {
      severity: 'uncertain',
      resolved: true,
      message: 'Render and print inspection is now available: render-review exit 0 against the production build at deployed SHA f0b5147c88ea4bd4340735fbcab402ae48304c0, 0 defects, 10 PNGs; accessibility is verified for desktop, narrow and A4 print emulation.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'Provenance: no author session ID exists for crew-authored content, so author_run_id is the commit identity (author c0b4e5b2b, content repair 9b2e6c5dd, figure redraw 4df389414); the authoring model revision is unavailable. Not a content defect.',
    },
    {
      severity: 'uncertain',
      resolved: true,
      message: 'Blind solve completed: all 25 items were derived from the topic text before the key was consulted (assessment-solutions.md); the key shares a file with the questions, so the reading order is recorded as a limitation.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior finding 12 (ERQ word count) resolved: unit-assessment.mdx:129 states "Answer each in 300-400 words" and the rubric criterion matches.',
    },
    {
      severity: 'advisory',
      resolved: true,
      message: 'Prior finding 13 (coverage duplicates and Seifert mapping) resolved: coverage/unit-11.md carries one row per sub-topic/source (U11-4 has two sources by design) and seifert2009 appears only in the Reinforcement table at :23.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'This is the second and final ADR-0019 cycle; no third cycle is permitted. Residual items are owner/qualification handoffs, not author repairs.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'sources/texts/who2026.md:25 still says who2026 grounds "the signs material" (U11-2), while sources/unit-11.md:17 and coverage/unit-11.md:9 bind U11-2 to who2000 alone; minor declaration drift.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'topic-01.mdx:109-111 calls a pupil\'s hopeless sentence "the most reliable evidence available", an uncited superlative; the surrounding claims are sourced to who2000.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'topic-02.mdx:55 says "the one-demand rule" where fig-U11-3 and its manifest say "the one demand that matters"; the same idea in two wordings.',
    },
    {
      severity: 'advisory',
      resolved: false,
      message: 'Qualified subject review of the clinical/safeguarding interpretation, urgency and local referral procedure remains an owner/qualification handoff (who2000.md:80-86); the prose discloses the same-day handover as the unit\'s minimum practice (topic-02.mdx:91-92). Not an identified content defect.',
    },
  ],
  commands: [
    { name: 'validate:content', exit_code: 0, log_path: `${folder}/logs/validate:content.log` },
    { name: 'check:depth-gate', exit_code: 0, log_path: `${folder}/logs/check:depth-gate.log` },
    { name: 'check:figures', exit_code: 0, log_path: `${folder}/logs/check:figures.log` },
    { name: 'check:no-em-dash', exit_code: 0, log_path: `${folder}/logs/check:no-em-dash.log` },
    { name: 'check:no-answer-keys', exit_code: 0, log_path: `${folder}/logs/check:no-answer-keys.log` },
    { name: 'check:docs-sync', exit_code: 0, log_path: `${folder}/logs/check:docs-sync.log` },
    { name: 'render-review', exit_code: 0, log_path: `${folder}/logs/render-review.txt` },
    { name: 'check:content', exit_code: 0, log_path: `${folder}/logs/check-content.log` },
    { name: 'build:content-status', exit_code: 0, log_path: `${folder}/logs/build-content-status.log` },
    { name: 'measure-figure-text', exit_code: 0, log_path: `${folder}/logs/measure-figure-text.log` },
    { name: 'measure-figure-text-ci-fonts', exit_code: 0, log_path: `${folder}/logs/measure-figure-text-ci-fonts.log` },
  ],
  evidence_manifest,
};

writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');
console.log(`wrote ${reportPath}`);
console.log(`evidence files: ${Object.keys(evidence_manifest).length}`);
