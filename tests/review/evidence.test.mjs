import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { generateKeyPairSync, sign } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { CRITERIA, COMMANDS, DRAFT_COMMANDS, rulingDigest, inputManifest, dirtyInputs, skillDigest, digest, validateReport, acceptReport, acceptProvisionalReport, acceptGateEvidence, validateAgentTrackerRow } from '../../scripts/lib/review-evidence.mjs';

/** Entry validators the manifest binds, mirroring REVIEW_ENTRY_SCRIPTS. */
const REVIEW_SCRIPTS = ['scripts/validate-content.mjs', 'scripts/check-pipeline-gate.mjs', 'scripts/check-unit-depth.mjs',
  'scripts/check-figures.mjs', 'scripts/check-no-em-dash.mjs', 'scripts/check-no-answer-keys.mjs', 'scripts/check-docs-sync.mjs'];

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'review-evidence-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const { publicKey, privateKey } = generateKeyPairSync('ed25519');
  const key = publicKey.export({type:'spki', format:'pem'});
  const write = (p, content) => { mkdirSync(dirname(join(root, p)), {recursive:true}); writeFileSync(join(root, p), content); };
  const signed = (p, value) => { const raw = JSON.stringify(value, null, 2) + '\n'; write(p, raw); write(`${p}.sig`, sign(null, Buffer.from(raw), privateKey).toString('base64')); };
  const en = 'docs/semester-1/efmp-301/unit-01/index.mdx';
  const ur = 'i18n/ur/docusaurus-plugin-content-docs/current/semester-1/efmp-301/unit-01/index.mdx';
  write(en, '---\ntranslation_status: draft\n---\nEnglish fixture.\n');
  write(ur, '---\ntranslation_status: draft\n---\nUrdu fixture.\n');
  write('docs/semester-1/efmp-301/course-overview.mdx', '---\nbilingual: true\n---\n');
  for (const path of ['specs/content/style-guide.md', 'specs/content/terminology.csv', '.specify/memory/constitution.md', 'specs/decisions/log.md', 'specs/content/efmp-301/content-spec.md', '.claude/skills/review-unit/SKILL.md', '.claude/skills/review-unit/references/g3.md', '.claude/skills/review-unit/references/g5.md', '.claude/agents/g3-reviewer.md', '.claude/agents/g5-reviewer.md']) write(path, `Synthetic test input ${path}\n`);
  write('specs/reviewers/qualification.json', '{"synthetic_fixture_only":true}\n');
  // Bound validators (each pulling one shared lib) plus a script the review never
  // cites, so the digest's narrowed scope is actually exercised.
  for (const path of REVIEW_SCRIPTS) write(path, `// synthetic ${path}\nimport { shared } from './lib/shared.mjs';\n`);
  write('scripts/lib/shared.mjs', 'export const shared = 1;\n');
  write('scripts/optimize-figure.mjs', '// unrelated to content review\n');
  // Commit, not just stage: `dirtyInputs` treats a staged-but-uncommitted change
  // as dirty, which is the whole point of the check.
  const git = (...args) => execFileSync('git', ['-C', root, '-c', 'user.email=fixture@example.invalid', '-c', 'user.name=fixture', ...args], {stdio:'ignore'});
  const track = () => { git('add', '-A'); git('commit', '-q', '--allow-empty', '-m', 'fixture'); };
  git('init', '-q');
  track();
  const registry = {schema_version:1, reviewers:[]};
  const reports = {};
  const make = (stage) => {
    const path = `specs/content/efmp-301/reviews/unit-01/${stage}/fixture.json`;
    const evidence = {};
    const commands = COMMANDS.map((name, i) => {
      const log_path = `specs/content/efmp-301/reviews/unit-01/${stage}/log-${i}.txt`;
      const data = 'Synthetic fixture command evidence, not a real content review.\n';
      write(log_path, data); evidence[log_path] = digest(data);
      return {name, exit_code:0, log_path};
    });
    const image = `specs/content/efmp-301/reviews/unit-01/${stage}/fixture.png`;
    write(image, 'synthetic test image bytes'); evidence[image] = digest('synthetic test image bytes');
    const report = {schema_version:1, course_code:'EFMP-301', unit_no:1, stage, disposition:'pass', reviewer_id:`agent:${stage.toLowerCase()}-fixture`, author_run_id:'author-fixture', reviewer_run_id:`review-${stage}`, model:'test-fixture-only', started_at:'2026-01-01T00:00:00Z', completed_at:'2026-01-01T00:00:01Z', skill_digest:skillDigest(root, stage), input_manifest:inputManifest(root,'EFMP-301',1,stage), criteria:CRITERIA[stage].map((id)=>({id,status:'pass',evidence:[`${en}#fixture`]})), commands, evidence_manifest:evidence, findings:[], ...(stage==='G5'?{g3_report:reports.G3.path}:{})};
    registry.reviewers.push({id:report.reviewer_id,enabled:true,stage,model:report.model,skill_digest:report.skill_digest,courses:['EFMP-301'],qualification:{owner:'synthetic-fixture',evidence_path:'specs/reviewers/qualification.json',evidence_sha256:digest(readFileSync(join(root,'specs/reviewers/qualification.json'))),blocking_false_passes:0,clean_passes:1,defective_cases:1}});
    signed('specs/reviewers/registry.json',registry); signed(path,report); reports[stage]={path,report};
    return reports[stage];
  };
  const g3 = make('G3');
  return {root,key,write,signed,track,registry,make,en,ur,...g3};
}

test('complete signed synthetic report can pass', (t) => {
  const f=fixture(t); assert.equal(acceptReport(f.root,f.path,{},f.key).stage,'G3');
});
test('content changes and added inputs invalidate evidence', (t) => {
  const f=fixture(t); f.write(f.en,'Changed content');
  assert.throws(()=>acceptReport(f.root,f.path,{},f.key),/manifest/);
});
test('committed new file cannot escape manifest coverage', (t) => {
  const f=fixture(t); f.write('docs/semester-1/efmp-301/unit-01/topic-02.mdx','New prose'); f.track();
  assert.throws(()=>acceptReport(f.root,f.path,{},f.key),/manifest/);
});
test('uncommitted working-tree file leaves the manifest reproducible', (t) => {
  const f=fixture(t); f.write('Scheme-and-Course-guides/unrelated-local.pdf','local scratch bytes');
  assert.doesNotThrow(()=>acceptReport(f.root,f.path,{},f.key));
  assert.deepEqual(dirtyInputs(f.root,'EFMP-301',1,'G3'),['Scheme-and-Course-guides/unrelated-local.pdf']);
  f.track();
  assert.deepEqual(dirtyInputs(f.root,'EFMP-301',1,'G3'),[]);
  assert.throws(()=>acceptReport(f.root,f.path,{},f.key),/manifest/);
});
test('digest binds the cited validators and their imports, not all of scripts/', (t) => {
  const f=fixture(t);
  f.write('scripts/optimize-figure.mjs','// edited, still unrelated to review\n'); f.track();
  assert.doesNotThrow(()=>acceptReport(f.root,f.path,{},f.key));
  f.write('scripts/lib/shared.mjs','export const shared = 2;\n'); f.track();
  assert.throws(()=>acceptReport(f.root,f.path,{},f.key),/manifest/);
});
test('a bound validator cannot be renamed out of the digest', (t) => {
  const f=fixture(t); rmSync(join(f.root,'scripts/check-figures.mjs')); f.track();
  assert.throws(()=>inputManifest(f.root,'EFMP-301',1,'G3'),/missing review script/);
});
test('manifest refuses a checkout git cannot enumerate', (t) => {
  const f=fixture(t); rmSync(join(f.root,'.git'),{recursive:true,force:true});
  assert.throws(()=>inputManifest(f.root,'EFMP-301',1,'G3'),/git checkout/);
});
test('exact lifecycle field is excluded but prose with same key is not', (t) => {
  const f=fixture(t); f.write(f.en,'---\ntranslation_status: reviewed\n---\nEnglish fixture.\n');
  assert.doesNotThrow(()=>acceptReport(f.root,f.path,{},f.key));
  f.write(f.en,'---\ntranslation_status: reviewed\n---\ntranslation_status: reviewed\n');
  assert.throws(()=>acceptReport(f.root,f.path,{},f.key),/manifest/);
});
test('signature spoofing fails even with otherwise valid report', (t) => {
  const f=fixture(t); const other=generateKeyPairSync('ed25519');
  f.write(`${f.path}.sig`,sign(null,readFileSync(join(f.root,f.path)),other.privateKey).toString('base64'));
  assert.throws(()=>acceptReport(f.root,f.path,{},f.key),/signature/);
});
test('unsigned or tampered registry cannot activate reviewer', (t) => {
  const f=fixture(t); f.write('specs/reviewers/registry.json',JSON.stringify(f.registry));
  assert.throws(()=>acceptReport(f.root,f.path,{},f.key),/signature/);
});
test('revoked reviewer is rejected', (t) => {
  const f=fixture(t); f.registry.reviewers[0].enabled=false; f.signed('specs/reviewers/registry.json',f.registry);
  assert.throws(()=>acceptReport(f.root,f.path,{},f.key),/qualified/);
});
test('missing trust root fails closed', (t) => {
  const f=fixture(t); assert.throws(()=>acceptReport(f.root,f.path,{},''),/not provisioned/);
});
test('changed qualification evidence is rejected', (t) => {
  const f=fixture(t); f.write('specs/reviewers/qualification.json','tampered');
  assert.throws(()=>acceptReport(f.root,f.path,{},f.key),/qualification evidence/);
});
test('same author/reviewer run cannot pass', (t) => {
  const f=fixture(t); f.report.reviewer_run_id=f.report.author_run_id;
  assert.throws(()=>validateReport(f.root,f.report),/collision/);
});
test('missing, duplicate and unverified criteria reject pass', (t) => {
  const f=fixture(t); const r=structuredClone(f.report); r.criteria.pop();
  assert.throws(()=>validateReport(f.root,r),/criteria/);
  const duplicate=structuredClone(f.report); duplicate.criteria[1].id=duplicate.criteria[0].id;
  assert.throws(()=>validateReport(f.root,duplicate),/criteria/);
  f.report.criteria[0].status='unverified';
  assert.throws(()=>validateReport(f.root,f.report),/unverified/);
});
test('skipped command and modified log reject pass', (t) => {
  const f=fixture(t); f.report.commands[0].exit_code=1;
  assert.throws(()=>validateReport(f.root,f.report),/command/);
  f.report.commands[0].exit_code=0; f.write(f.report.commands[0].log_path,'changed');
  assert.throws(()=>validateReport(f.root,f.report),/evidence file/);
});
test('unresolved uncertainty rejects pass but allows truthful escalation', (t) => {
  const f=fixture(t); f.report.findings.push({severity:'uncertain',message:'source unavailable',resolved:false});
  assert.throws(()=>validateReport(f.root,f.report),/unresolved/);
  f.report.disposition='escalate'; assert.doesNotThrow(()=>validateReport(f.root,f.report));
});
test('G5 requires current accepted G3, including English dependency', (t) => {
  const f=fixture(t); const g5=f.make('G5'); assert.doesNotThrow(()=>acceptReport(f.root,g5.path,{},f.key));
  f.registry.reviewers[0].enabled=false; f.signed('specs/reviewers/registry.json',f.registry);
  assert.throws(()=>acceptReport(f.root,g5.path,{},f.key),/qualified/);
});
test('English change invalidates G5', (t) => {
  const f=fixture(t); const g5=f.make('G5'); f.write(f.en,'changed English');
  assert.throws(()=>acceptReport(f.root,g5.path,{},f.key),/manifest/);
});
test('English-only course cannot produce G5 manifest', (t) => {
  const f=fixture(t); f.write('docs/semester-1/efmp-301/course-overview.mdx','---\nbilingual: false\n---');
  assert.throws(()=>inputManifest(f.root,'EFMP-301',1,'G5'),/inapplicable/);
});
test('arbitrary reviewer strings and agent draft certification are rejected', (t) => {
  const f=fixture(t);
  assert.doesNotThrow(()=>validateAgentTrackerRow(f.root,{reviewer:'YM',suggestion:''},'EFMP-301',1,'G3'));
  assert.throws(()=>validateAgentTrackerRow(f.root,{reviewer:'a bot',suggestion:''},'EFMP-301',1,'G3'),/initials/);
  assert.throws(()=>validateAgentTrackerRow(f.root,{reviewer:'agent:g3-fixture',suggestion:''},'EFMP-301',1,'G2'),/draft stage/);
  assert.throws(()=>validateAgentTrackerRow(f.root,{reviewer:'agent:g3-fixture',suggestion:''},'EFMP-301',1,'G3'),/evidence reference/);
});

// ---- Art. VII.7 provisional publication + G2 gate evidence (ADR-0025) ----
//
// The whole point of this tier is that it drops the trust root and NOTHING else.
// These cases exist to keep that honest: every check `acceptReport` makes that is
// not the signature must still bite here, or "provisional" quietly becomes
// "unchecked".

/** An unsigned copy of the fixture's passing G3 report, with optional overrides. */
function unsigned(f, overrides = {}, path = 'specs/content/efmp-301/reviews/unit-01/G3/unsigned.json') {
  const report = { ...f.report, ...overrides };
  f.write(path, `${JSON.stringify(report, null, 2)}\n`);
  f.track();
  return path;
}

test('provisional acceptance takes an unsigned passing report', (t) => {
  const f = fixture(t);
  const path = unsigned(f);
  const got = acceptProvisionalReport(f.root, path, { course_code: 'EFMP-301', unit_no: 1, stage: 'G3' });
  assert.equal(got.disposition, 'pass');
  // and the signed path still refuses it, because there is no signature
  assert.throws(() => acceptReport(f.root, path, {}, f.key), /signature|ENOENT/);
});

test('provisional acceptance refuses a verdict that is not a pass', (t) => {
  const f = fixture(t);
  for (const disposition of ['revise', 'escalate']) {
    const path = unsigned(f, { disposition }, `specs/content/efmp-301/reviews/unit-01/G3/u-${disposition}.json`);
    assert.throws(() => acceptProvisionalReport(f.root, path), /does not pass/);
  }
});

test('provisional acceptance refuses placeholder run identities', (t) => {
  const f = fixture(t);
  const path = unsigned(f, { author_run_id: 'UNSUPPLIED-parent-did-not-provide-author-run-identity' });
  // `validateReport` is happy - it only checks non-empty and distinct - so this
  // case is the reason the extra check exists. Independence is the entire basis
  // for trusting a reviewer no registry has qualified.
  assert.doesNotThrow(() => validateReport(f.root, JSON.parse(readFileSync(join(f.root, path)))));
  assert.throws(() => acceptProvisionalReport(f.root, path), /placeholder/);
});

test('provisional acceptance refuses unfilled template run identities', (t) => {
  const f = fixture(t);
  for (const id of ['AGY_CONVERSATION_ID', 'RUN_ID', 'REVIEWER_RUN_ID']) {
    const path = unsigned(f, { reviewer_run_id: id }, `specs/content/efmp-301/reviews/unit-01/G3/tpl-${id}.json`);
    assert.throws(() => acceptProvisionalReport(f.root, path), /placeholder/);
  }
  // Real identity shapes stay accepted.
  for (const id of ['3f2b9c1e-7a4d-4e2a-9b1c-0d8e6f5a4b3c', 'commit:bb21d67', 'agent:g3-reviewer-run-42']) {
    const path = unsigned(f, { reviewer_run_id: id }, `specs/content/efmp-301/reviews/unit-01/G3/ok-${id.replace(/[^a-z0-9]/gi, '')}.json`);
    assert.doesNotThrow(() => acceptProvisionalReport(f.root, path));
  }
});

test('provisional acceptance refuses a zero-duration review', (t) => {
  const f = fixture(t);
  const path = unsigned(f, { started_at: '2026-10-04T21:38:05.923Z', completed_at: '2026-10-04T21:38:05.923Z' });
  assert.doesNotThrow(() => validateReport(f.root, JSON.parse(readFileSync(join(f.root, path)))));
  assert.throws(() => acceptProvisionalReport(f.root, path), /zero-duration/);
});

test('provisional acceptance goes stale when the reviewed content changes', (t) => {
  const f = fixture(t);
  const path = unsigned(f);
  f.write(f.en, '---\ntranslation_status: draft\n---\nEnglish fixture, edited after review.\n');
  f.track();
  assert.throws(() => acceptProvisionalReport(f.root, path), /manifest/);
});

/** Deterministic G2 evidence over DRAFT_COMMANDS, with optional damage. */
function gateEvidence(f, { drop = null, tamper = false } = {}) {
  const evidence = {};
  const commands = [];
  for (const name of DRAFT_COMMANDS) {
    if (name === drop) continue;
    const log_path = `specs/content/efmp-301/reviews/unit-01/G2/${name.replace(/:/g, '-')}.txt`;
    const data = `$ npm run ${name}\nexit_code=0\n`;
    f.write(log_path, data);
    evidence[log_path] = digest(data);
    commands.push({ name, exit_code: 0, log_path });
  }
  const path = 'specs/content/efmp-301/reviews/unit-01/G2/gates.json';
  f.write(path, `${JSON.stringify({ schema_version: 1, course_code: 'EFMP-301', unit_no: 1, stage: 'G2',
    input_manifest: inputManifest(f.root, 'EFMP-301', 1, 'G3'), commands, evidence_manifest: evidence }, null, 2)}\n`);
  if (tamper) f.write(commands[0].log_path, 'rewritten after the manifest was built\n');
  f.track();
  return path;
}

test('G2 gate evidence needs every draft command to have actually passed', (t) => {
  const f = fixture(t);
  assert.doesNotThrow(() => acceptGateEvidence(f.root, gateEvidence(f), 'EFMP-301', 1));
  assert.throws(() => acceptGateEvidence(f.root, gateEvidence(f, { drop: 'check:depth-gate' }), 'EFMP-301', 1),
    /missing successful command\/log: check:depth-gate/);
  assert.throws(() => acceptGateEvidence(f.root, gateEvidence(f, { tamper: true }), 'EFMP-301', 1),
    /evidence file changed/);
});

test('tracker routes each reference form to the matching evidence check', (t) => {
  const f = fixture(t);
  const provisionalPath = unsigned(f);
  const gatesPath = gateEvidence(f);
  // `status` is required since ADR-0026: it must agree with the kind of evidence
  // referenced, so the helper derives the correct one and the pairing rules are
  // asserted explicitly below.
  const statusFor = (suggestion) => (suggestion.startsWith('provisional:') ? '🟡' : '✅');
  const row = (reviewer, suggestion, status = statusFor(suggestion)) => ({ reviewer, suggestion, status });

  // provisional: on G3 accepts the unsigned report
  assert.doesNotThrow(() => validateAgentTrackerRow(f.root, row('agent:g3-fixture', `provisional:${provisionalPath}`), 'EFMP-301', 1, 'G3'));
  // auto:gates closes a draft stage, and ONLY a draft stage. G4 is the one that mattered:
  // acceptGateEvidence proves the ENGLISH draft gates passed and binds the G3 English input
  // manifest, so a `G4 ur-translation` row pointing at the unit's existing G2 file would have
  // certified a translation with evidence that never looked at any Urdu. check-pipeline-gate
  // validates G4 (stagePrefix.slice(0,2)), so this was reachable, not theoretical.
  assert.doesNotThrow(() => validateAgentTrackerRow(f.root, row('auto:gates', `gates:${gatesPath}`), 'EFMP-301', 1, 'G2'));
  for (const stage of ['G3', 'G4', 'G5']) {
    assert.throws(() => validateAgentTrackerRow(f.root, row('auto:gates', `gates:${gatesPath}`), 'EFMP-301', 1, stage),
      /certifies G2 only/, `gate evidence must not close ${stage}`);
  }
  // Status must agree with the reference kind. Before ADR-0026 this function never
  // read `row.status`, so a `✅` beside a `provisional:` reference validated, the
  // unit counted as certified and the banner vanished - Art. VII.7 says "never a
  // done mark", and it was one character away.
  assert.throws(() => validateAgentTrackerRow(f.root, row('agent:g3-fixture', `provisional:${provisionalPath}`, '✅'), 'EFMP-301', 1, 'G3'),
    /provisional evidence requires status/);
  assert.throws(() => validateAgentTrackerRow(f.root, row('agent:g3-fixture', `review:${f.path}`, '🟡'), 'EFMP-301', 1, 'G3'),
    /review evidence requires status/);
  assert.throws(() => validateAgentTrackerRow(f.root, row('auto:gates', `gates:${gatesPath}`, '🟡'), 'EFMP-301', 1, 'G2'),
    /gate evidence requires status/);

  // an agent identity still cannot certify a draft stage
  assert.throws(() => validateAgentTrackerRow(f.root, row('agent:g3-fixture', `provisional:${provisionalPath}`), 'EFMP-301', 1, 'G2'),
    /draft stage/);
  // a bare token is not the automated identity; only the explicit `auto:` form is
  assert.throws(() => validateAgentTrackerRow(f.root, row('gates', `gates:${gatesPath}`), 'EFMP-301', 1, 'G2'), /initials/);
  assert.throws(() => validateAgentTrackerRow(f.root, row('auto:anything', `gates:${gatesPath}`), 'EFMP-301', 1, 'G2'), /unknown automated/);
  // and a provisional reference still may not point outside the unit and stage
  assert.throws(() => validateAgentTrackerRow(f.root, row('agent:g3-fixture', `provisional:${provisionalPath}`), 'EFMP-301', 2, 'G3'), /path must match/);
});

/**
 * ADR-0027 boundary tests.
 *
 * The 27 mutation tests above prove that a change INSIDE the bound set is caught.
 * They are structurally blind to a NARROWING of that set, because they contain no
 * fixture for the files being removed - so they would pass just as happily if the
 * binding were narrowed to nothing. These pin the boundary itself: what must still
 * invalidate, and what must now stop invalidating.
 */
test('unit-scoped binding: a sibling unit does not invalidate this unit', (t) => {
  const f = fixture(t);
  const spec = 'specs/content/efmp-301/content-spec.md';
  f.write(spec, [
    '# EFMP-301', '', 'Shared preamble.', '',
    '## Reading list', '', '| Key | Citation |', '|---|---|', '| alpha2020 | A |', '',
    '## Unit 1: One', '', 'Unit 1 body.', '',
    '## Unit 2: Two', '', 'Unit 2 body.', '',
  ].join('\n'));
  f.write('specs/content/efmp-301/coverage/unit-01.md', 'U1-01 alpha2020\n');
  f.write('specs/content/efmp-301/coverage/unit-02.md', 'U2-01 beta2021\n');
  f.write('specs/content/efmp-301/sources/texts/alpha2020.md', 'excerpt A\n');
  f.write('specs/content/efmp-301/sources/texts/beta2021.md', 'excerpt B\n');
  f.track();

  const base = JSON.stringify(inputManifest(f.root, 'EFMP-301', 1, 'G3'));
  const at = (p) => JSON.stringify(inputManifest(f.root, 'EFMP-301', 1, 'G3')) !== base;

  // (1) a sibling unit's own governance file
  f.write('specs/content/efmp-301/coverage/unit-02.md', 'U2-01 beta2021 edited\n');
  f.track();
  assert.equal(at(), false, "a sibling unit's coverage file must not invalidate this unit");

  // (2) a sibling unit's section of the shared spec
  f.write(spec, readFileSync(join(f.root, spec), 'utf8').replace('Unit 2 body.', 'Unit 2 body, edited.'));
  f.track();
  assert.equal(at(), false, "a sibling unit's spec section must not invalidate this unit");

  // (3) an excerpt this unit does NOT cite
  f.write('specs/content/efmp-301/sources/texts/beta2021.md', 'excerpt B edited\n');
  f.track();
  assert.equal(at(), false, 'an uncited excerpt must not invalidate this unit');

  // (4) a SHARED part of the spec still must
  f.write(spec, readFileSync(join(f.root, spec), 'utf8').replace('Shared preamble.', 'Shared preamble, edited.'));
  f.track();
  assert.equal(at(), true, 'a shared spec section MUST invalidate every unit');
});

test('unit-scoped binding: this unit\'s own inputs still invalidate', (t) => {
  const f = fixture(t);
  const spec = 'specs/content/efmp-301/content-spec.md';
  f.write(spec, ['# EFMP-301', '', 'Preamble.', '', '## Unit 1: One', '', 'Body.', '', '## Unit 2: Two', '', 'Two.', ''].join('\n'));
  f.write('specs/content/efmp-301/coverage/unit-01.md', 'U1-01 alpha2020\n');
  f.write('specs/content/efmp-301/sources/texts/alpha2020.md', 'excerpt A\n');
  f.track();
  const base = JSON.stringify(inputManifest(f.root, 'EFMP-301', 1, 'G3'));
  const changed = () => JSON.stringify(inputManifest(f.root, 'EFMP-301', 1, 'G3')) !== base;

  f.write('specs/content/efmp-301/coverage/unit-01.md', 'U1-01 alpha2020 edited\n');
  f.track();
  assert.equal(changed(), true, "this unit's own coverage file MUST invalidate it");

  f.write(spec, readFileSync(join(f.root, spec), 'utf8').replace('Body.', 'Body, edited.'));
  f.track();
  assert.equal(changed(), true, "this unit's own spec section MUST invalidate it");

  f.write('specs/content/efmp-301/sources/texts/alpha2020.md', 'excerpt A edited\n');
  f.track();
  assert.equal(changed(), true, 'an excerpt this unit cites MUST invalidate it');
});

test('unit-scoped binding: a spec with no recognisable unit heading binds whole', (t) => {
  const f = fixture(t);
  const spec = 'specs/content/efmp-301/content-spec.md';
  // EFMP-301's real spec has no `## Unit 1` heading. Unknown structure must fail
  // toward binding MORE, never less.
  f.write(spec, ['# EFMP-301', '', '> a blockquote, then straight to sub-headings', '', '### Sub-topic checklist', '', 'rows', ''].join('\n'));
  f.track();
  const base = JSON.stringify(inputManifest(f.root, 'EFMP-301', 1, 'G3'));
  f.write(spec, readFileSync(join(f.root, spec), 'utf8') + '\nappended anywhere\n');
  f.track();
  assert.notEqual(JSON.stringify(inputManifest(f.root, 'EFMP-301', 1, 'G3')), base,
    'with no unit heading the whole spec must be bound');
});

test('unit-scoped binding: a course file naming no unit stays bound to every unit', (t) => {
  const f = fixture(t);
  f.write('specs/content/efmp-301/content-spec.md', ['# EFMP-301', '', '## Unit 1: One', '', 'Body.', ''].join('\n'));
  // The escape-hatch case: prose must not be able to hide by living somewhere
  // unenumerated under the course directory.
  f.write('specs/content/efmp-301/style-notes.md', 'shared guidance\n');
  f.track();
  const base = JSON.stringify(inputManifest(f.root, 'EFMP-301', 1, 'G3'));
  f.write('specs/content/efmp-301/style-notes.md', 'shared guidance, edited\n');
  f.track();
  assert.notEqual(JSON.stringify(inputManifest(f.root, 'EFMP-301', 1, 'G3')), base,
    'an unenumerated course file must still be bound');
});

/**
 * The decision register is cited per-ruling rather than bound whole (G-2026-18).
 * Both halves must hold or the change is a weakening: a cited ruling that changes
 * MUST invalidate, and an unrelated entry MUST NOT.
 */
test('rulings: a cited decision that changes invalidates the report that cited it', (t) => {
  const f = fixture(t);
  f.write('specs/decisions/log.md', [
    '# Gate Decision Log', '',
    '## D-2026-0001 - first', '', '- **Status:** confirmed', '- Body one.', '',
    '## D-2026-0002 - second', '', '- **Status:** confirmed', '- Body two.', '',
  ].join('\n'));
  f.track();

  const cited = rulingDigest(f.root, 'D-2026-0001');
  const report = { ...f.report, rulings: { 'D-2026-0001': cited } };
  assert.doesNotThrow(() => validateReport(f.root, report), 'an unchanged cited ruling must validate');

  // An UNRELATED entry is appended - the case that turned CI red.
  f.write('specs/decisions/log.md', readFileSync(join(f.root, 'specs/decisions/log.md'), 'utf8')
    + '\n## D-2026-0003 - unrelated\n\n- **Status:** confirmed\n- Body three.\n');
  f.track();
  assert.doesNotThrow(() => validateReport(f.root, report),
    'an unrelated new decision must NOT invalidate a report that never cited it');

  // The CITED entry changes.
  f.write('specs/decisions/log.md', readFileSync(join(f.root, 'specs/decisions/log.md'), 'utf8')
    .replace('- Body one.', '- Body one, materially revised.'));
  f.track();
  assert.throws(() => validateReport(f.root, report), /D-2026-0001 has changed/,
    'a changed cited ruling MUST invalidate the report that rested on it');
});

test('rulings: citing a decision that is not in the register is rejected', (t) => {
  const f = fixture(t);
  f.write('specs/decisions/log.md', '# Gate Decision Log\n\n## D-2026-0001 - only\n\n- Body.\n');
  f.track();
  assert.throws(() => validateReport(f.root, { ...f.report, rulings: { 'D-2026-0099': 'x'.repeat(64) } }),
    /cited but not in the register/);
  assert.throws(() => validateReport(f.root, { ...f.report, rulings: { 'not-a-code': 'x'.repeat(64) } }),
    /invalid decision code/);
});


// --- G-2026-19: Urdu figure variants bind by what the stage's locale renders ---
//
// Translating a unit used to invalidate its ENGLISH review, because
// `manifestRoots` binds the whole figure directory at every stage. These pin
// both halves of the fix: the Urdu variants stop invalidating G3, and the
// blind spot that narrowing could have opened stays closed.

const FIGDIR = 'static/img/figures/efmp-301/unit-01';

test('an unreferenced .ur.svg does not bind to the English G3', (t) => {
  const f = fixture(t);
  const before = Object.keys(inputManifest(f.root, 'EFMP-301', 1, 'G3')).length;
  f.write(`${FIGDIR}/fig-U1-1.ur.svg`, '<svg/>');
  f.write(`${FIGDIR}/fig-U1-1.ur.dark.svg`, '<svg/>');
  f.track();
  const after = inputManifest(f.root, 'EFMP-301', 1, 'G3');
  assert.equal(Object.keys(after).length, before, 'translating must not enlarge the English manifest');
  assert.ok(!Object.keys(after).some((k) => k.includes('.ur.')), 'no Urdu asset may be bound at G3');
});

test('an English .svg binds at G3 even when nothing references it', (t) => {
  // The conservative direction. Over-binding costs a cycle; under-binding is a
  // blind spot, so a stray English asset still invalidates.
  const f = fixture(t);
  f.write(`${FIGDIR}/fig-U1-9.svg`, '<svg/>');
  f.track();
  assert.ok(Object.keys(inputManifest(f.root, 'EFMP-301', 1, 'G3')).includes(`${FIGDIR}/fig-U1-9.svg`));
});

test('a .ur.svg an ENGLISH page renders does bind at G3', (t) => {
  // The independent assessment's objection to the cruder fix: nothing stops an
  // English carrier pointing src at a .ur.svg, and if one does, the English
  // review inspected it, so it must stay bound.
  const f = fixture(t);
  f.write('docs/semester-1/efmp-301/unit-01/index.mdx',
    '---\ntranslation_status: draft\n---\n<Figure id="fig-U1-2" src="/img/figures/efmp-301/unit-01/fig-U1-2.ur.svg" alt="x" />\n');
  f.write(`${FIGDIR}/fig-U1-2.ur.svg`, '<svg/>');
  f.track();
  assert.ok(Object.keys(inputManifest(f.root, 'EFMP-301', 1, 'G3')).includes(`${FIGDIR}/fig-U1-2.ur.svg`),
    'a rendered Urdu asset must bind to the locale that renders it');
});

test('G5 binds the .ur.svg its Urdu page renders, plus the derived dark twin', (t) => {
  // Figure.tsx derives x.dark.svg from x.svg and the browser fetches it, so it
  // is rendered without appearing in the MDX and must be bound with it.
  const f = fixture(t);
  f.write('i18n/ur/docusaurus-plugin-content-docs/current/semester-1/efmp-301/unit-01/index.mdx',
    '---\ntranslation_status: draft\n---\n<Figure id="fig-U1-3" src="/img/figures/efmp-301/unit-01/fig-U1-3.ur.svg" alt="x" />\n');
  f.write(`${FIGDIR}/fig-U1-3.ur.svg`, '<svg/>');
  f.write(`${FIGDIR}/fig-U1-3.ur.dark.svg`, '<svg/>');
  f.track();
  const g5 = Object.keys(inputManifest(f.root, 'EFMP-301', 1, 'G5'));
  assert.ok(g5.includes(`${FIGDIR}/fig-U1-3.ur.svg`), 'G5 binds what the Urdu page renders');
  assert.ok(g5.includes(`${FIGDIR}/fig-U1-3.ur.dark.svg`), 'and the dark twin it derives');
  assert.ok(!Object.keys(inputManifest(f.root, 'EFMP-301', 1, 'G3')).includes(`${FIGDIR}/fig-U1-3.ur.svg`),
    'while G3, which does not read the Urdu page, does not');
});

test('editing a bound .ur.svg still invalidates the G5 that inspected it', (t) => {
  const f = fixture(t);
  f.write('i18n/ur/docusaurus-plugin-content-docs/current/semester-1/efmp-301/unit-01/index.mdx',
    '---\ntranslation_status: draft\n---\n<Figure id="fig-U1-4" src="/img/figures/efmp-301/unit-01/fig-U1-4.ur.svg" alt="x" />\n');
  f.write(`${FIGDIR}/fig-U1-4.ur.svg`, '<svg>original</svg>');
  f.track();
  const before = inputManifest(f.root, 'EFMP-301', 1, 'G5')[`${FIGDIR}/fig-U1-4.ur.svg`];
  f.write(`${FIGDIR}/fig-U1-4.ur.svg`, '<svg>tampered</svg>');
  f.track();
  assert.notEqual(inputManifest(f.root, 'EFMP-301', 1, 'G5')[`${FIGDIR}/fig-U1-4.ur.svg`], before,
    'a bound asset changing must change the manifest');
});

/**
 * Per-course catalog binding (owner ruling 2026-11-02). `catalog/courses.json` was
 * bound whole, so adding a course made every reviewed unit's evidence stale. These
 * pin both sides of the narrowing: other courses stop invalidating, this course's
 * own entry (and the catalog's shared structure) still does, and unknown shapes
 * fall back to binding the whole file.
 */
test('per-course catalog binding: other courses do not invalidate, this course does', (t) => {
  const f = fixture(t);
  const cat = 'catalog/courses.json';
  const catalog = {
    _note: 'fixture',
    semesters: [
      { number: 1, priority: 1, courses: [{ code: 'EFMP-301', title_en: 'One' }, { code: 'GENG-300', title_en: 'English' }] },
      { number: 3, priority: 3, courses: [] },
    ],
    tracks: [{ id: 'licence', title_en: 'Licence', courses: [] }],
  };
  const put = (c) => { f.write(cat, `${JSON.stringify(c, null, 2)}\n`); f.track(); };
  put(catalog);
  const base = JSON.stringify(inputManifest(f.root, 'EFMP-301', 1, 'G3'));
  assert.ok(JSON.parse(base)[cat], 'the catalog must stay bound');
  const changed = () => JSON.stringify(inputManifest(f.root, 'EFMP-301', 1, 'G3')) !== base;
  const clone = () => JSON.parse(JSON.stringify(catalog));

  // must NOT invalidate
  let c = clone(); c.semesters[1].courses.push({ code: 'EFMP-406', title_en: 'New' }); put(c);
  assert.equal(changed(), false, 'adding a course to another semester must not invalidate');
  c = clone(); c.semesters[0].courses.push({ code: 'GICT-300', title_en: 'ICT' }); put(c);
  assert.equal(changed(), false, 'adding a course to this semester must not invalidate');
  c = clone(); c.semesters[0].courses[1].title_en = 'English, renamed'; put(c);
  assert.equal(changed(), false, "editing another course's entry must not invalidate");
  c = clone(); c.tracks[0].courses.push({ code: 'LICE-101' }); put(c);
  assert.equal(changed(), false, 'adding a licence course must not invalidate');

  // MUST invalidate
  c = clone(); c.semesters[0].courses[0].title_en = 'One, renamed'; put(c);
  assert.equal(changed(), true, "editing this course's own entry MUST invalidate");
  c = clone(); c.semesters[0].courses[0].bilingual = false; put(c);
  assert.equal(changed(), true, "changing this course's bilingual flag MUST invalidate");
  c = clone(); c.semesters[1].courses.push(c.semesters[0].courses.shift()); put(c);
  assert.equal(changed(), true, 'moving this course to another semester MUST invalidate');
  c = clone(); c.semesters[0].priority = 9; put(c);
  assert.equal(changed(), true, "editing this course's semester fields MUST invalidate");
  c = clone(); c._note = 'edited'; put(c);
  assert.equal(changed(), true, 'editing top-level catalog fields MUST invalidate');
  c = clone(); c.semesters[0].courses.shift(); put(c);
  assert.equal(changed(), true, 'removing this course MUST invalidate');
});

test('per-course catalog binding: unknown structure binds the whole file', (t) => {
  const f = fixture(t);
  const cat = 'catalog/courses.json';
  const at = (text) => { f.write(cat, text); f.track(); return inputManifest(f.root, 'EFMP-301', 1, 'G3')[cat]; };
  const whole = (text) => digest(Buffer.from(text));
  const missing = `${JSON.stringify({ semesters: [{ number: 1, courses: [{ code: 'GENG-300' }] }] })}\n`;
  assert.equal(at(missing), whole(missing), 'a course absent from the catalog binds the whole file');
  const broken = '{ "semesters": [ \n';
  assert.equal(at(broken), whole(broken), 'unparseable JSON binds the whole file');
  const odd = `${JSON.stringify({ semesters: { one: [] } })}\n`;
  assert.equal(at(odd), whole(odd), 'an unexpected shape binds the whole file');
  const ok = `${JSON.stringify({ semesters: [{ number: 1, courses: [{ code: 'EFMP-301' }, { code: 'GENG-300' }] }] })}\n`;
  assert.notEqual(at(ok), whole(ok), 'a well-formed catalog is projected, not hashed whole');
});

test('a human row that cites a report must cite a passing one for that unit (#821)', (t) => {
  const f = fixture(t);
  const path = 'specs/content/efmp-301/reviews/unit-01/G3/desk.json';
  const report = { course_code: 'EFMP-301', unit_no: 1, stage: 'G3', reviewer_id: 'YM', disposition: 'pass' };
  const check = (suggestion = `review:${path}`) => validateAgentTrackerRow(f.root, { reviewer: 'YM', status: '✅', suggestion }, 'EFMP-301', 1, 'G3');
  assert.throws(() => check(), /not found/);
  f.write(path, JSON.stringify(report));
  assert.doesNotThrow(() => check());
  f.write(path, JSON.stringify({ ...report, disposition: 'revise' }));
  assert.throws(() => check(), /does not pass/);
  f.write(path, JSON.stringify({ ...report, unit_no: 2 }));
  assert.throws(() => check(), /unit_no mismatch/);
  assert.throws(() => check('review:specs/content/efmp-301/reviews/unit-02/G3/desk.json'), /match unit and stage/);
  assert.doesNotThrow(() => check('Content gate passed 2026-08-30'), 'rows older than the review desk stand');
});

test('the licence page contract is not an input of a B.Ed unit (ADR-0027 amendment, G-2026-71)', (t) => {
  const f = fixture(t);
  f.write('contracts/licence-page.schema.json', '{}\n');
  f.write('contracts/unit-frontmatter.schema.json', '{}\n');
  f.track();
  const inputs = Object.keys(inputManifest(f.root, 'EFMP-301', 1, 'G3'));
  assert.ok(!inputs.includes('contracts/licence-page.schema.json'));
  assert.ok(inputs.includes('contracts/unit-frontmatter.schema.json'), 'every other contract stays bound');
});
