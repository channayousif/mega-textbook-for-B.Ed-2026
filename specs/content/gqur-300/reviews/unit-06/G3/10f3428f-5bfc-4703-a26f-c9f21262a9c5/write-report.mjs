import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { skillDigest, rulingDigest } from '../../../../../../../scripts/lib/review-evidence.mjs';

const root = resolve(process.cwd());
const attempt = relative(root, resolve('specs/content/gqur-300/reviews/unit-06/G3/10f3428f-5bfc-4703-a26f-c9f21262a9c5'));
const manifest = JSON.parse(readFileSync(join(attempt, 'manifest.json'), 'utf8'));
const uuid = '10f3428f-5bfc-4703-a26f-c9f21262a9c5';
const A = `specs/content/gqur-300/reviews/unit-06/G3/${uuid}`;
const digest = (p) => createHash('sha256').update(readFileSync(resolve(root, p))).digest('hex');

const criteria = [
  { id: 'authority', status: 'pass', evidence: [
    `${A}/summary.md#criterion-evidence: authority`,
    'Scheme-and-Course-guides/extracted-text/1st 2026.txt:629-636',
    'specs/content/gqur-300/content-spec.md:488-556',
    'specs/content/gqur-300/coverage/unit-06.md',
    'docs/semester-1/gqur-300/course-overview.mdx:44-60',
  ] },
  { id: 'sources', status: 'pass', evidence: [
    `${A}/summary.md#criterion-evidence: sources`,
    'specs/content/gqur-300/sources/unit-06.md:9-22',
    'specs/content/gqur-300/sources/texts/pbs.md:12-21',
    'specs/content/gqur-300/sources/texts/mcclure2020.md:19-23',
    'specs/content/gqur-300/sources/texts/tout2020.md:21-25',
    'docs/semester-1/gqur-300/unit-06/topic-01.mdx:56-60',
    'docs/semester-1/gqur-300/unit-06/topic-01.mdx:83-85',
    'docs/semester-1/gqur-300/unit-06/topic-02.mdx:34-37',
    'docs/semester-1/gqur-300/unit-06/topic-03.mdx:50-52',
  ] },
  { id: 'coverage', status: 'pass', evidence: [
    `${A}/summary.md#criterion-evidence: coverage`,
    'specs/content/gqur-300/coverage/unit-06.md',
    'specs/content/gqur-300/concepts/unit-06.md',
    'docs/semester-1/gqur-300/unit-06/topic-01.mdx',
    'docs/semester-1/gqur-300/unit-06/topic-02.mdx',
    'docs/semester-1/gqur-300/unit-06/topic-03.mdx',
  ] },
  { id: 'assessment', status: 'pass', evidence: [
    `${A}/summary.md#criterion-evidence: assessment`,
    `${A}/logs/assessment-independent-solve.txt`,
    'docs/semester-1/gqur-300/unit-06/unit-assessment.mdx:36-146',
    'docs/semester-1/gqur-300/unit-06/unit-assessment.mdx:148-215',
  ] },
  { id: 'accessibility', status: 'pass', evidence: [
    `${A}/summary.md#criterion-evidence: accessibility`,
    `${A}/logs/rendered-input-identity.txt`,
    `${A}/renders-${uuid}/render-inspect.log`,
    `${A}/renders-${uuid}/render-inspect.json`,
    `${A}/renders-${uuid}/desktop-topic-01.png`,
    `${A}/renders-${uuid}/narrow360-topic-03.png`,
    `${A}/renders-${uuid}/desktop-unit-assessment.png`,
    `${A}/logs/measure-figure-text.txt`,
    `${A}/logs/measure-figure-text-ci-fonts.txt`,
  ] },
  { id: 'readability', status: 'pass', evidence: [
    `${A}/summary.md#criterion-evidence: readability`,
    'docs/semester-1/gqur-300/unit-06/index.mdx',
    'docs/semester-1/gqur-300/unit-06/topic-01.mdx',
    'docs/semester-1/gqur-300/unit-06/topic-02.mdx',
    'docs/semester-1/gqur-300/unit-06/topic-03.mdx',
  ] },
  { id: 'pedagogy', status: 'pass', evidence: [
    `${A}/summary.md#criterion-evidence: pedagogy`,
    'docs/semester-1/gqur-300/unit-06/unit-teacher-notes.mdx',
    'docs/semester-1/gqur-300/unit-06/topic-01.mdx:115-122',
    'docs/semester-1/gqur-300/unit-06/topic-02.mdx:80-87',
    'docs/semester-1/gqur-300/unit-06/topic-03.mdx:83-90',
  ] },
];

const findings = [
  { severity: 'blocking', message: 'A1 ASSESSMENT / ERQ-3 and Summative mini-rubric arithmetic. VERIFIED RESOLVED: topic-03.mdx:140-142 now computes two teachers for 100 pupils as ratio 50 to 25 (100/4: two teachers become four); 100/4 = 25 is true.', resolved: true },
  { severity: 'blocking', message: 'S1 SOURCES / Tout citation traceability. VERIFIED RESOLVED: topic-02.mdx:74-77 names Tout (2020) for the task-construction point and topic-02 Further reading lists it.', resolved: true },
  { severity: 'blocking', message: 'S2 SOURCES / U6-05 coverage grounding. VERIFIED RESOLVED: the U6-05 section "Decision-making using quantitative data" now carries a McClure (2020) citation (topic-03.mdx:50-52), matching coverage/unit-06.md row U6-05.', resolved: true },
  { severity: 'advisory', message: 'S3 SOURCES / PBS Kind label. VERIFIED RESOLVED: sources/unit-06.md:10 now marks pbs curated-supplementary, matching content-spec.md:102.', resolved: true },
  { severity: 'blocking', message: 'S4 SOURCES / McClure overclaim. VERIFIED RESOLVED: the claim that McClure built the unit around exactly the indicator-reading skill is removed from U6-06; the remaining U6-05 sentence is a record-level paraphrase of sources/texts/mcclure2020.md.', resolved: true },
  { severity: 'blocking', message: 'A2 ASSESSMENT / RRQ-09 model arithmetic. VERIFIED RESOLVED: unit-assessment.mdx:186-188 now uses one class of 60 and three of 20, (60 + 3 x 20)/4 = 30, which is true; the old 80/20 form gave 35.', resolved: true },
  { severity: 'advisory', message: 'A3 ASSESSMENT / MCQ key concentration. VERIFIED RESOLVED: the key is d,b,c,a,a,d,c,c,a,b (a=3, b=2, c=3, d=2), balanced across options.', resolved: true },
  { severity: 'advisory', message: 'R1 READABILITY / budget order. VERIFIED RESOLVED: topic-01.mdx:142-144 and unit-assessment.mdx:26 both give income, fixed costs, savings (before spending), variable costs, review.', resolved: true },
  { severity: 'advisory', message: 'F1 FIGURES / fig-U6-1 prompt order. VERIFIED RESOLVED: figures/unit-06.md and the SVG both read income, fixed costs, savings, variable costs, review, matching the prose. The approved content-spec Figure plan still carries the older order (N3).', resolved: true },
  { severity: 'advisory', message: 'AU1 AUTHORITY / declared key terms. Markup and discount are now taught and defined inline (topic-01.mdx:54-56) and Claim is glossary-linked (topic-02.mdx:28). Carried: glossary.json still has no Markup, Discount or Evidence entry and Evidence is not taught as a distinct term (N1).', resolved: false },
  { severity: 'advisory', message: 'P1 PEDAGOGY / planned misconception. VERIFIED RESOLVED: "interest only ever helps the saver" is in topic-01.mdx:108-110 and in teacher-notes misconception 2.', resolved: true },
  { severity: 'advisory', message: 'C1 CONCEPT GRAPH / ERQ-04 mapping. VERIFIED RESOLVED: concepts/unit-06.md maps CON:GQUR-300-6-2 to RRQ-01, ERQ-01 and ERQ-04.', resolved: true },
  { severity: 'advisory', message: 'PR1 PROCESS / pbs excerpt outside the bound manifest. Carried, unresolved: the fresh 104-input manifest still omits sources/texts/pbs.md because citedKeysFor() only recognises keys containing a four-digit year. The excerpt was read from disk and supports the quoted figures, but a later edit would not invalidate this review (N2).', resolved: false },
  { severity: 'advisory', message: 'PR2 PROCESS / render inspection. VERIFIED RESOLVED: render-inspect ran against the production build and exited 0 with 0 defects at 1280x900, 360x780 and A4 print (12 PNGs).', resolved: true },
  { severity: 'blocking', message: 'S5 SOURCES / Steen attributions beyond bibliographic access. VERIFIED RESOLVED: all three Steen (2001) attributions (topic-01.mdx:56-60, 83-85; topic-02.mdx:34-37) carry the point-of-use disclosure "cited at bibliographic level under D-2026-0001; claims uncorroborated by local full text", and steen2001 is declared under ## Unverifiable sources with attempts, date and owner ruling.', resolved: true },
  { severity: 'uncertain', message: 'E1 ACCESSIBILITY / render inspection unavailable. VERIFIED RESOLVED: render-inspect exited 0 with 0 defects; the rendered input identity is the deployed SHA 74233ba53, whose unit and figure diff against HEAD is empty.', resolved: true },
  { severity: 'advisory', message: 'E2 PROVENANCE. Carried as advisory: this report records a real reviewer run id and the authoring commit 2a2240240, but the repository has no conversation-level author identity and no exact backend model build, and the parent handoff is the crew brief rather than a digest-bearing frozen bundle (N4).', resolved: false },
  { severity: 'advisory', message: 'E3 ASSESSMENT METHOD. VERIFIED RESOLVED as a recomputation: all 25 items were rederived and match the supplied key and models; the supplied answers were already visible during file inspection, so the log states plainly that this is not a blind pre-key solve.', resolved: true },
  { severity: 'advisory', message: 'E4 SOURCES / full text. Carried: PBS was read at full-text level from the bound excerpt; Steen (2001) and Tout (2020) remain bibliographic/record-level and are declared as such (N5).', resolved: false },
  { severity: 'advisory', message: 'N3 AUTHORITY / content-spec Figure plan. The approved content-spec.md:540-541 still lists fig-U6-1 as income, fixed costs, variable costs, savings, review, while the manifest, SVG and prose use income, fixed costs, savings, variable costs, review. Protected file; owner reconcile.', resolved: false },
  { severity: 'advisory', message: 'N6 READABILITY / fig-U6-6 example. The pupil-teacher-ratio cell says "a good average can hide a class of 80 and three of 20" (average 35), while topic-03 and RRQ-09 teach the ratio-30 example as one class of 60 and three of 20. Both are arithmetically valid, but the unit carries two different class-size examples for one idea; align them.', resolved: false },
  { severity: 'advisory', message: 'N7 PEDAGOGY / teacher-notes label. teacher-notes.mdx:73 says "MCQ-02 and RRQ-4 punish the takings-is-profit error"; MCQ-02 is the percentage-base item and MCQ-01 is the takings-is-profit trap. Minor label slip.', resolved: false },
  { severity: 'advisory', message: 'N8 PROCESS / prior desk bundle. The latest desk report 20261122T175629Z-g3-desk-a4fe2886.json binds topic-03.mdx to e4fa6c52, the digest of the original authoring commit 2a2240240, not the current bbb33fca; its S2/S4 text describes a superseded file. This report binds the current bytes.', resolved: false },
];

const commands = [
  { name: 'prepare', exit_code: 0, log_path: `${A}/logs/prepare.txt` },
  { name: 'input-verification', exit_code: 0, log_path: `${A}/logs/input-verification.txt` },
  { name: 'rendered-input-identity', exit_code: 0, log_path: `${A}/logs/rendered-input-identity.txt` },
  { name: 'validate:content', exit_code: 0, log_path: `${A}/logs/validate-content.txt` },
  { name: 'check:depth-gate', exit_code: 0, log_path: `${A}/logs/check-depth-gate.txt` },
  { name: 'check:figures', exit_code: 0, log_path: `${A}/logs/check-figures.txt` },
  { name: 'check:no-em-dash', exit_code: 0, log_path: `${A}/logs/check-no-em-dash.txt` },
  { name: 'check:no-answer-keys', exit_code: 0, log_path: `${A}/logs/check-no-answer-keys.txt` },
  { name: 'check:docs-sync', exit_code: 0, log_path: `${A}/logs/check-docs-sync.txt` },
  { name: 'check:content', exit_code: 0, log_path: `${A}/logs/check-content.txt` },
  { name: 'measure-figure-text', exit_code: 0, log_path: `${A}/logs/measure-figure-text.txt` },
  { name: 'measure-figure-text-ci-fonts', exit_code: 0, log_path: `${A}/logs/measure-figure-text-ci-fonts.txt` },
  { name: 'render-review', exit_code: 0, log_path: `${A}/renders-${uuid}/render-inspect.log` },
];

const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const p = join(dir, name);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const evidence_manifest = {};
for (const file of walk(resolve(root, attempt))) {
  const rel = relative(root, file).split('\\').join('/');
  if (rel.endsWith('.json') && rel === `${A}/report.json`) continue;
  evidence_manifest[rel] = digest(rel);
}

const report = {
  schema_version: 1,
  course_code: 'GQUR-300',
  unit_no: 6,
  stage: 'G3',
  disposition: 'pass',
  reviewer_id: 'agent:claude-crew',
  author_run_id: 'commit:2a2240240',
  reviewer_run_id: uuid,
  model: 'LongCat-2.5 (Claude Code 2.1.346; exact backend build unavailable)',
  started_at: '2026-12-13T15:50:00.000Z',
  completed_at: new Date().toISOString(),
  skill_digest: skillDigest(root, 'G3'),
  reviewed_commit: '7dceeac73f4ae2ab4fcdcb9aff26179b2f380267',
  supersedes: 'specs/content/gqur-300/reviews/unit-06/G3/20261122T175629Z-g3-desk-a4fe2886.json (latest G3 report; blocking findings A1, S1, S2, S4, A2 and S5 verified resolved against current bytes)',
  limitations: 'Advisory review under a crew brief: no conversation-level author identity, no exact backend model build, and the parent handoff is the brief rather than a digest-bearing frozen bundle. The supplied assessment answers were already visible during file inspection, so the solve is a recomputation, not a blind pre-key solve. sources/texts/pbs.md is outside the bound manifest (N2).',
  rulings: { 'D-2026-0001': rulingDigest(root, 'D-2026-0001') },
  input_manifest: manifest.input_manifest,
  criteria,
  findings,
  commands,
  evidence_manifest,
};

writeFileSync(join(attempt, 'report.json'), JSON.stringify(report, null, 2) + '\n');
writeFileSync(join(attempt, 'commands.json'), JSON.stringify(commands, null, 2) + '\n');
console.log('wrote report with', Object.keys(evidence_manifest).length, 'evidence files and', criteria.length, 'criteria');
