// Builds the G3 run003 report with the exact current input manifest and the
// SHA-256 of every evidence file it cites. Run from the repository root.
import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { pathToFileURL } from 'node:url';
import { resolve, dirname } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../../../../../..');
const { inputManifest, skillDigest } = await import(pathToFileURL(resolve(root, 'scripts/lib/review-evidence.mjs')).href);
const digest = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
const rel = (p) => p;

const base = 'specs/content/efmp-301/reviews/unit-12/G3';
const logs = `${base}/logs-claude-crew-run003`;
const renders = `${base}/renders-claude-crew-run003`;

const logPaths = {
  'validate:content': `${logs}/validate--content.log`,
  'check:depth-gate': `${logs}/check--depth-gate.log`,
  'check:figures': `${logs}/check--figures.log`,
  'check:no-em-dash': `${logs}/check--no-em-dash.log`,
  'check:no-answer-keys': `${logs}/check--no-answer-keys.log`,
  'check:docs-sync': `${logs}/check--docs-sync.log`,
  'render-review': `${logs}/render-review.log`,
  'check:concept-graph': `${logs}/check--concept-graph.log`,
  'check:bloom-bands': `${logs}/check--bloom-bands.log`,
  'check:source-floor': `${logs}/check--source-floor.log`,
  'figures:variants:check': `${logs}/figures--variants--check.log`,
  'measure-figure-text': `${logs}/measure-figure-text.log`,
  'measure-figure-text-ci-fonts': `${logs}/measure-figure-text-ci-fonts.log`,
  'figure-overprint-audit': `${logs}/figure-overprint-audit.log`,
  'figure-overprint-audit-ci-fonts': `${logs}/figure-overprint-audit-ci-fonts.log`,
  'figure-repair-shots': `${logs}/figure-repair-shots.log`,
  'check:content': `${logs}/final-check-content.log`,
  'prepare-gate-evidence': `${logs}/prepare-gate-evidence.log`,
  'manifest-verify': `${logs}/manifest-verification.log`,
};

const evidence_manifest = {};
for (const p of Object.values(logPaths)) evidence_manifest[rel(p)] = digest(p);
evidence_manifest[`${logs}/blind-derivation.md`] = digest(`${logs}/blind-derivation.md`);
evidence_manifest[`${logs}/repair-recheck.md`] = digest(`${logs}/repair-recheck.md`);
evidence_manifest[`${logs}/figure-overprint-audit.mjs`] = digest(`${logs}/figure-overprint-audit.mjs`);
evidence_manifest[`${logs}/figure-overprint-audit.json`] = digest(`${logs}/figure-overprint-audit.json`);
evidence_manifest[`${logs}/figure-repair-shots.mjs`] = digest(`${logs}/figure-repair-shots.mjs`);
evidence_manifest[`${base}/crew-run003/advisory-tracker-row.md`] = digest(`${base}/crew-run003/advisory-tracker-row.md`);
for (const f of readdirSync(renders)) evidence_manifest[`${renders}/${f}`] = digest(`${renders}/${f}`);

const commands = [
  ['validate:content', 0], ['check:depth-gate', 0], ['check:figures', 0],
  ['check:no-em-dash', 0], ['check:no-answer-keys', 0], ['check:docs-sync', 0],
  ['render-review', 0], ['check:concept-graph', 0], ['check:bloom-bands', 0],
  ['check:source-floor', 0], ['figures:variants:check', 0], ['measure-figure-text', 0],
  ['measure-figure-text-ci-fonts', 0], ['figure-overprint-audit', 0],
  ['figure-overprint-audit-ci-fonts', 0], ['figure-repair-shots', 0],
  ['check:content', 0], ['prepare-gate-evidence', 0], ['manifest-verify', 0],
].map(([name, exit_code]) => ({ name, exit_code, log_path: logPaths[name] }));

const criteria = [
  { id: 'authority', status: 'pass', evidence: [
    'Scheme-and-Course-guides/extracted-text/1st 2026.txt:1162-1171 (Week 16 block: mental health, guidance and counseling, application, technology, professional ethics)',
    'Scheme-and-Course-guides/extracted-text/1st 2026.txt:1173-1191 (five teaching strategies; practical work: hands-on computer exercises, internet-research tasks)',
    'specs/content/efmp-301/content-spec.md:1305-1340 (Unit 12 sub-topic checklist, CLO/SLO trace)',
    'docs/semester-1/efmp-301/unit-12/unit-teacher-notes.mdx:83-89 (practical work attributed to the guide list, case study analysis separated)',
    'specs/content/efmp-301/sources/unit-12.md:22-26 (guide-required source row)',
  ] },
  { id: 'sources', status: 'pass', evidence: [
    'specs/content/efmp-301/sources/unit-12.md:13-20 (seifert2009, who2026, khizar2019, vosniadou2001 registry rows with declared bindings)',
    'specs/content/efmp-301/sources/texts/seifert2009.md:117-135 (Chapter 2 modelling and observational learning excerpt, bound to U12-6)',
    'specs/content/efmp-301/sources/texts/khizar2019.md:12-26 (NPST public-accountability framing, bound to U12-4)',
    'specs/content/efmp-301/sources/texts/who2026.md:10-27 (environment-reshaping framing, bound to U12-2/U12-3)',
    'specs/content/efmp-301/sources/texts/vosniadou2001.md:30-33 (course-whole learning principles, bound to U12-5)',
    'logs-claude-crew-run003/repair-recheck.md (source-support comparison; no undeclared or unsupported citation found)',
  ] },
  { id: 'coverage', status: 'pass', evidence: [
    'specs/content/efmp-301/coverage/unit-12.md:6-26 (U12-1..U12-6 mapped to file and heading, plus reinforcement rows)',
    'docs/semester-1/efmp-301/unit-12/topic-01.mdx:42-118 (U12-1, U12-2, U12-3)',
    'docs/semester-1/efmp-301/unit-12/topic-02.mdx:39-110 (U12-4)',
    'docs/semester-1/efmp-301/unit-12/topic-03.mdx:42-113 (U12-5, U12-6)',
    'logs-claude-crew-run003/check--depth-gate.log (exit 0)',
  ] },
  { id: 'assessment', status: 'pass', evidence: [
    'logs-claude-crew-run003/blind-derivation.md (all 25 items solved blind; MCQ key b,a,b,d,c,a,b,d,c,c; RRQ and ERQ derivations)',
    'docs/semester-1/efmp-301/unit-12/unit-assessment.mdx:167-285 (key, model answers, rubrics)',
    'specs/content/efmp-301/content-spec.md:1404-1411 (blueprint: MCQ 4/3/3, RRQ 3/4/3, ERQ Analyze-to-Evaluate/Create)',
    'docs/semester-1/efmp-301/unit-12/unit-assessment.mdx:226-240 (no word limit; shared partial-performance anchors)',
  ] },
  { id: 'accessibility', status: 'pass', evidence: [
    'logs-claude-crew-run003/render-review.log (desktop 1280x900, narrow 360x780, A4 794 print; 0 defects, 0 clipped elements)',
    'renders-claude-crew-run003/render-inspect.json and render-inspect.log',
    'renders-claude-crew-run003/fig-U12-3-full.png and fig-U12-3-fifthrow.png (fifth row clean)',
    'renders-claude-crew-run003/fig-U12-1-full.png and fig-U12-1-dashlink.png',
    'logs-claude-crew-run003/figure-overprint-audit.log and -ci-fonts.log (0 overprints, both faces)',
    'logs-claude-crew-run003/measure-figure-text.log and -ci-fonts.log (exit 0)',
  ] },
  { id: 'readability', status: 'pass', evidence: [
    'docs/semester-1/efmp-301/unit-12/topic-01.mdx:24-118 (Larkana situation before definition; misconception callout)',
    'docs/semester-1/efmp-301/unit-12/topic-02.mdx:24-110 (marks case; four-step path)',
    'docs/semester-1/efmp-301/unit-12/topic-03.mdx:24-113 (constructed tablet case labelled; running question stated in prose)',
    'docs/semester-1/efmp-301/unit-12/index.mdx:33-46 (outcomes an HSC graduate can follow)',
  ] },
  { id: 'pedagogy', status: 'pass', evidence: [
    'docs/semester-1/efmp-301/unit-12/topic-01.mdx:120-131 (three-responses group activity, feasible in a Sindh classroom)',
    'docs/semester-1/efmp-301/unit-12/topic-02.mdx:112-121 (dilemma round with rotation)',
    'docs/semester-1/efmp-301/unit-12/topic-03.mdx:115-127 (episode-through-the-course pair activity)',
    'docs/semester-1/efmp-301/unit-12/unit-teacher-notes.mdx:50-59 (sequencing across the shared Week 16 slot)',
    'logs-claude-crew-run003/check--bloom-bands.log (exit 0)',
  ] },
];

const findings = [
  { severity: 'advisory', resolved: false, message: 'fig-U12-1: the dashed guidance-counseling link still ends at (270,360) without visibly joining the counseling box, and its label "often one programme in school" sits isolated at the lower-left (x 20-224, y 390-401) rather than beside the link. The figure is legible and the meaning is recoverable from the caption and the prose, so this does not block; a repair should join the endpoint to the box and place the label on the link. Evidence: renders-claude-crew-run003/fig-U12-1-full.png, fig-U12-1-dashlink.png; logs-claude-crew-run003/repair-recheck.md.' },
  { severity: 'advisory', resolved: false, message: 'Further Reading still uses the bare WHO, ERIC and UNESCO URLs as link text on all three topic pages (render-review.log records one advisory bare-URL link per topic page). Purpose is recoverable from the citation context. Evidence: logs-claude-crew-run003/render-review.log.' },
  { severity: 'advisory', resolved: false, message: 'sources/texts/seifert2009.md:132-133 still labels Unit 12 support with the pre-repair wording "the device is not a model" finding; the unit prose and sources/unit-12.md:17 now say the device alone cannot provide responsive relational judgement. The bound Chapter 2 support is correct, so this is a stale label in the excerpt\'s usage record, not an unsupported claim. Evidence: logs-claude-crew-run003/repair-recheck.md (A1).' },
  { severity: 'uncertain', resolved: true, message: 'Repair-session provenance is a recorded historical limitation, not an open content question: run001 records author identity claude-code:022-author-efmp-301:8b67651c, and the repair record (20261110-repair-notes.md) states plainly that no exact repair-session run ID or parent-attested identity bundle was supplied. This reviewer verified every content finding against the current committed bytes, so the gap does not affect any criterion; it is carried in the handoff for the owner rather than left open against this report. Evidence: 20261110-repair-notes.md; logs-claude-crew-run003/repair-recheck.md (R002-F4).' },
];

const report = {
  schema_version: 1,
  course_code: 'EFMP-301',
  unit_no: 12,
  stage: 'G3',
  disposition: 'pass',
  reviewer_id: 'agent:claude-crew',
  author_run_id: 'claude-code:022-author-efmp-301:8b67651c',
  reviewer_run_id: 'b7e4c2a1-6d38-4f5a-9e21-8c0d4f6a1b37',
  model: 'LongCat-2.5',
  started_at: '2026-12-13T08:05:00Z',
  completed_at: new Date().toISOString(),
  skill_digest: skillDigest(root, 'G3'),
  input_manifest: inputManifest(root, 'EFMP-301', 12, 'G3'),
  criteria,
  findings,
  commands,
  evidence_manifest,
};

writeFileSync(`${base}/agent-g3-efmp301-u12-run003.json`, JSON.stringify(report, null, 2) + '\n');
console.log('wrote report with', Object.keys(report.input_manifest).length, 'inputs and', Object.keys(report.evidence_manifest).length, 'evidence files');
