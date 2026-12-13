/**
 * Build the EFMP-304 Unit 2 G3 report JSON from the prepared manifest and the
 * evidence files this run actually wrote. Hashes the exact bytes it cites, so
 * `review-evidence.mjs validate` can re-verify them.
 *
 * Local review scratch, run on demand, never a gate.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const { inputManifest, skillDigest } = await import(
  pathToFileURL(resolve(root, 'scripts/lib/review-evidence.mjs')).href
);

const unitDir = 'specs/content/efmp-304/reviews/unit-02';
const logs = `${unitDir}/G3/logs-claude-crew-run001`;
const renders = `${unitDir}/G3/renders-claude-crew-run001`;
const run = `${unitDir}/G3/crew-run001`;
const reportPath = `${unitDir}/G3/agent-g3-efmp304-u02-crew-run001.json`;
const deployedSha = '029228026eff3f92d4f12032ec6a2fa2aa0dc6b';
const headSha = '245ed1349b4010c06f2fabf575be43a924e50537';
const startedAt = process.env.REVIEW_STARTED_AT || new Date().toISOString();

const sha256 = (p) => createHash('sha256').update(readFileSync(resolve(root, p))).digest('hex');
const walk = (dir) => readdirSync(resolve(root, dir)).flatMap((name) => {
  const p = `${dir}/${name}`;
  return statSync(resolve(root, p)).isDirectory() ? walk(p) : [p];
});

// Verify the prepared manifest still equals a fresh computation before citing it.
const prepared = JSON.parse(readFileSync(resolve(root, `${logs}/manifest.json`), 'utf8'));
const fresh = inputManifest(root, 'EFMP-304', 2, 'G3');
const same = JSON.stringify(Object.fromEntries(Object.entries(prepared.input_manifest).sort()))
  === JSON.stringify(Object.fromEntries(Object.entries(fresh).sort()));
const skillSame = prepared.skill_digest === skillDigest(root, 'G3');
writeFileSync(resolve(root, `${logs}/manifest-verification.log`),
  `prepared manifest.json inputs: ${Object.keys(prepared.input_manifest).length}\n`
  + `fresh inputManifest inputs: ${Object.keys(fresh).length}\n`
  + `input_manifest identical: ${same}\nskill_digest identical: ${skillSame}\n`
  + `deployed input identity: ${deployedSha}\nreviewed HEAD: ${headSha}\n`);
if (!same || !skillSame) throw new Error('prepared manifest does not match the current inputs');

const evidenceFiles = [...walk(logs), ...walk(renders), ...walk(run)].sort();
const evidenceManifest = Object.fromEntries(evidenceFiles.map((p) => [p, sha256(p)]));

const criteria = [
  { id: 'authority', status: 'pass', evidence: [
    'Scheme-and-Course-guides/extracted-text/2nd 2026.txt:686-691 (guide Unit 2 leaves 2.1-2.5)',
    'specs/content/efmp-304/content-spec.md:339-431 (approved Unit 2 spec, U2-01..U2-08)',
    'specs/content/efmp-304/coverage/unit-02.md:14-35 (every leaf mapped to a topic heading)',
    'docs/semester-2/efmp-304/unit-02/topic-01.mdx:43,99; topic-02.mdx:49,102; topic-03.mdx:52; topic-04.mdx:44,69,131 (taught headings)',
  ] },
  { id: 'sources', status: 'pass', evidence: [
    'specs/content/efmp-304/sources/unit-02.md:15-50 (bindings, Bassham 2026-11-03 attempt, Qin/Malone/Yu-Zenker limits)',
    'specs/content/efmp-304/sources/texts/vancleave2016.md:11-27 (verified locators 1.1-1.9, 3.1, 3.3, 3.4, 4.3.6)',
    'specs/content/efmp-304/sources/texts/qin2016.md:12-26 (sixteen-student Turkish EFL study, qualified)',
    'docs/semester-2/efmp-304/unit-02/topic-01.mdx:41,85,135-142,251-261; topic-03.mdx:54; topic-04.mdx:53,257-261 (point-of-use source use)',
    'logs-claude-crew-run001/repair-recheck.md (finding-by-finding source verification)',
  ] },
  { id: 'coverage', status: 'pass', evidence: [
    'specs/content/efmp-304/coverage/unit-02.md:14-50 (U2-01..U2-08 taught and reinforced)',
    'docs/semester-2/efmp-304/unit-02/unit-assessment.mdx:55-182 (10 MCQ, 10 RRQ, 5 ERQ across 2.1-2.4)',
    'logs-claude-crew-run001/check--depth-gate.log (exit 0)',
    'logs-claude-crew-run001/check--concept-graph.log (exit 0)',
  ] },
  { id: 'assessment', status: 'pass', evidence: [
    'logs-claude-crew-run001/blind-derivation.md (all 25 items solved blind; no discrepancy with the key/models)',
    'docs/semester-2/efmp-304/unit-02/unit-assessment.mdx:184-233 (bounded Answers and marking guidance)',
    'specs/content/efmp-304/content-spec.md:424-431 (blueprint bands and per-topic minimums)',
    'logs-claude-crew-run001/check--bloom-bands.log (exit 0)',
  ] },
  { id: 'accessibility', status: 'pass', evidence: [
    `renders-claude-crew-run001/render-inspect.json and render-inspect.log (desktop 1280x900, narrow 360x780, A4 794 print; 0 clipped elements; 0 document overflow)`,
    'logs-claude-crew-run001/render-probe.log (fig-U2-4 and fig-U2-8 load after scroll: complete=true, naturalWidth 287)',
    'logs-claude-crew-run001/render-probe-360.log (every 360px scroller tabindex=0, role=region, aria-label)',
    `renders-claude-crew-run001/probe-topic-02-fig-U2-4.png and probe-topic-04-fig-U2-8.png (figures render contained)`,
    'logs-claude-crew-run001/measure-figure-text.log and measure-figure-text-ci-fonts.log (exit 0)',
  ] },
  { id: 'readability', status: 'pass', evidence: [
    'docs/semester-2/efmp-304/unit-02/topic-01.mdx:23-169 (classroom situation, definitions, worked example, misconceptions)',
    'docs/semester-2/efmp-304/unit-02/topic-02.mdx:23-143 (triangle and question test taught from one fact in three letters)',
    'docs/semester-2/efmp-304/unit-02/topic-04.mdx:94-129 (letter analysed slowly; unstated premises modelled honestly)',
    'docs/semester-2/efmp-304/unit-02/index.mdx:37-47 (outcomes an HSC graduate can follow)',
  ] },
  { id: 'pedagogy', status: 'pass', evidence: [
    'docs/semester-2/efmp-304/unit-02/topic-01.mdx:171-190 (cause-or-case pair activity, feasible in a Sindh staffroom)',
    'docs/semester-2/efmp-304/unit-02/topic-02.mdx:145-165 (three-letters group activity)',
    'docs/semester-2/efmp-304/unit-02/topic-03.mdx:144-166 (four-types activity with rotation)',
    'docs/semester-2/efmp-304/unit-02/unit-assessment.mdx:49-182 (summative 10/10/5 with models and rubrics)',
    'logs-claude-crew-run001/check--bloom-bands.log (exit 0)',
  ] },
];

const findings = [
  { severity: 'advisory', resolved: false, message: 'docs/semester-2/efmp-304/course-overview.mdx:7-9,21 still states the GECE default 60/40, while the guide\'s PROPOSED ASSESSMENT CRITERIA (Scheme-and-Course-guides/extracted-text/2nd 2026.txt:743-756) gives 30 formative / 70 summative and this unit and the content-spec use 30/70. Course-level dependency outside Unit 2\'s edit scope; refer to the course owner. Evidence: logs-claude-crew-run001/repair-recheck.md.' },
  { severity: 'advisory', resolved: false, message: 'The ## Further reading entries on all four topic pages use the DOI/URL as the link text (render-review.log records three bare-URL links on topic-01 and two on topic-04). Purpose is recoverable from the surrounding citation. Evidence: renders-claude-crew-run001/render-inspect.log.' },
  { severity: 'advisory', resolved: false, message: 'specs/content/efmp-304/sources/unit-02.md:39-48 groups malone2003 and qin2016 under "## Unverifiable sources" although the same file lists both as verified open-access bindings whose full text was retrieved. The per-entry notes are honest about their limits; the heading overstates. Evidence: specs/content/efmp-304/sources/unit-02.md:21-50.' },
  { severity: 'advisory', resolved: true, message: 'scripts/render-inspect.mjs exited 1 with two "visible image did not load" flags (fig-U2-4 on topic-02, fig-U2-8 on topic-04). Both figures carry loading="lazy" and sit below the fold (top 3912px and 5259px against a 900px viewport); the targeted probe scrolled each into view and both then reported complete=true with naturalWidth 287 and shown=true. The assets are served, so this is a measurement-timing artifact, not a content defect. Evidence: logs-claude-crew-run001/render-probe.log; renders-claude-crew-run001/probe-topic-02-fig-U2-4.png; probe-topic-04-fig-U2-8.png.' },
  { severity: 'uncertain', resolved: true, message: 'Provenance is a recorded host limitation, not an open content question: the parent supplied no authoring-session run identity, so the report binds the reviewed state as commit:245ed1349b4010c06f2fabf575be43a924e50537 and the reviewer run as its own identity. Every content finding was verified against the current committed bytes, and the rendered input is the production build at deployed SHA 029228026eff3f92d4f12032ec6a2fa2aa0dc6b (diff against HEAD empty). Evidence: logs-claude-crew-run001/manifest-verification.log; logs-claude-crew-run001/render-review.log.' },
];

const commands = [
  { name: 'validate:content', exit_code: 0, log_path: `${logs}/validate--content.log` },
  { name: 'check:depth-gate', exit_code: 0, log_path: `${logs}/check--depth-gate.log` },
  { name: 'check:figures', exit_code: 0, log_path: `${logs}/check--figures.log` },
  { name: 'check:no-em-dash', exit_code: 0, log_path: `${logs}/check--no-em-dash.log` },
  { name: 'check:no-answer-keys', exit_code: 0, log_path: `${logs}/check--no-answer-keys.log` },
  { name: 'check:docs-sync', exit_code: 0, log_path: `${logs}/check--docs-sync.log` },
  { name: 'render-review', exit_code: 0, log_path: `${logs}/render-review.log` },
  { name: 'check:concept-graph', exit_code: 0, log_path: `${logs}/check--concept-graph.log` },
  { name: 'check:bloom-bands', exit_code: 0, log_path: `${logs}/check--bloom-bands.log` },
  { name: 'check:source-floor', exit_code: 0, log_path: `${logs}/check--source-floor.log` },
  { name: 'check:svg-style', exit_code: 0, log_path: `${logs}/check--svg-style.log` },
  { name: 'figures:variants:check', exit_code: 0, log_path: `${logs}/figures--variants--check.log` },
  { name: 'measure-figure-text', exit_code: 0, log_path: `${logs}/measure-figure-text.log` },
  { name: 'measure-figure-text-ci-fonts', exit_code: 0, log_path: `${logs}/measure-figure-text-ci-fonts.log` },
  { name: 'render-inspect', exit_code: 1, log_path: `${renders}/render-inspect.log` },
  { name: 'render-probe', exit_code: 0, log_path: `${logs}/render-probe.log` },
  { name: 'render-probe-360', exit_code: 0, log_path: `${logs}/render-probe-360.log` },
  { name: 'build:content-status', exit_code: 0, log_path: `${logs}/build-content-status.log` },
  { name: 'check:content', exit_code: 0, log_path: `${logs}/check-content.log` },
  { name: 'prepare-manifest', exit_code: 0, log_path: `${logs}/prepare.log` },
  { name: 'manifest-verify', exit_code: 0, log_path: `${logs}/manifest-verification.log` },
];

for (const c of commands) if (!evidenceManifest[c.log_path]) throw new Error(`command log not in evidence: ${c.log_path}`);

const report = {
  schema_version: 1,
  course_code: 'EFMP-304',
  unit_no: 2,
  stage: 'G3',
  disposition: 'pass',
  reviewer_id: 'agent:claude-crew',
  author_run_id: `commit:${headSha}`,
  reviewer_run_id: process.env.REVIEWER_RUN_ID || 'g3-review:efmp-304-u02-claude-crew-run001',
  model: 'LongCat-2.5',
  started_at: startedAt,
  completed_at: new Date().toISOString(),
  skill_digest: prepared.skill_digest,
  input_manifest: prepared.input_manifest,
  criteria,
  findings,
  commands,
  evidence_manifest: evidenceManifest,
};

writeFileSync(resolve(root, reportPath), JSON.stringify(report, null, 2) + '\n');
console.log(`wrote ${reportPath}`);
console.log(`evidence files: ${evidenceFiles.length}`);
