import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import {
  teaserNeeds, teaserTargets, limitMedia, clipsAllowed, mediaLaunchProblem, approveScript, rejectMedia, approvePublish, mediaTask, mediaHold,
  isMediaStage, MAX_AWAITING_SCRIPTS, MEDIA_STAGES, ownerLine,
} from '../../scripts/crew/media.mjs';
import { isCorpusStage } from '../../scripts/crew/planner.mjs';
import { STAGES, pickWorker } from '../../scripts/crew/workers.mjs';
import { recordClip, advanceTeaser } from '../../scripts/notebook-studio/teaser.mjs';
import { makeClips } from '../../scripts/media/teaser-clips.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
// Producer quota records go to a temp file, never the host's ~/.cache/mega-book/media-quota.json.
process.env.MEGA_BOOK_MEDIA_QUOTA_FILE = join(mkdtempSync(join(tmpdir(), 'media-quota-')), 'q.json');
const sha = (s) => createHash('sha256').update(s).digest('hex');
const item = (state, over = {}) => ({ key: 'gqur-300-ur', id: 'gqur-300', locale: 'ur', state, gates: {}, clips: [], history: [], script_sha256: 'a'.repeat(64), ...over });
const ownerGate = { verdict: 'approve', by: 'owner', date: '2026-11-21' };

test('media stages exist for the claude worker and never start or focus a course', () => {
  for (const s of MEDIA_STAGES) {
    assert.ok(STAGES[s], s);
    assert.equal(isCorpusStage(s), false, s);
  }
  // MCP-bound steps: claude, then claude_crew (same MCP servers) when claude is cooling (2026-11-25),
  // then qwen, whose ~/.qwen/settings.json carries the same three servers (2026-11-30).
  for (const s of ['teaser_clips', 'media_assemble', 'media_publish', 'studio_media', 'studio_publish']) assert.deepEqual(STAGES[s].chain, ['claude', 'claude_crew', 'qwen']);
  const until = new Date(Date.now() + 36e5).toISOString();
  const bothCooling = { claude: { state: 'cooling', until }, claude_crew: { state: 'cooling', until } };
  assert.equal(pickWorker('media_publish', { health: bothCooling, running: [] }), 'qwen');
});

test('a dry run queues teaser_script for a course with no teaser and waits for the owner at scripted', () => {
  const shaOf = () => 'a'.repeat(64);
  const r = teaserNeeds({ courses: [{ code: 'GQUR-300' }, { code: 'EFMP-305' }], items: { 'efmp-305-ur': item('scripted', { key: 'efmp-305-ur', id: 'efmp-305' }) }, shaOf });
  assert.deepEqual(r.jobs.map((j) => `${j.course} ${j.stage}`), ['GQUR-300 teaser_script']);
  assert.deepEqual(r.owner.scripts, ['efmp-305-ur']);
  // one media job at a time, finishing work before new scripts, and a cap on scripts awaiting the owner
  const added = [{ stage: 'teaser_script', course: 'A' }, { stage: 'media_assemble', course: 'B' }, { stage: 'review_en', course: 'C' }];
  assert.deepEqual(limitMedia(added, []).map((j) => j.stage), ['media_assemble', 'review_en']);
  assert.deepEqual(limitMedia(added, [{ stage: 'teaser_clips' }]).map((j) => j.stage), ['review_en']);
  assert.deepEqual(limitMedia([added[0]], [], { awaitingScripts: MAX_AWAITING_SCRIPTS }), []);
});

test('the owner approval moves a script to clips; a rejection redrafts it', () => {
  const approvals = {};
  const at = '2026-11-21T08:00:00Z';
  const it = item('scripted');
  assert.throws(() => approveScript(approvals, 'gqur-300-ur', { item: it, sha: 'b'.repeat(64), via: 'cli', at }), /does not match/);
  approveScript(approvals, 'gqur-300-ur', { item: it, sha: 'a'.repeat(64), via: 'discord', at });
  const r = teaserNeeds({ courses: [{ code: 'GQUR-300' }], items: { 'gqur-300-ur': it }, approvals, shaOf: () => 'a'.repeat(64) });
  assert.deepEqual(r.jobs.map((j) => j.stage), ['teaser_clips']);
  rejectMedia(approvals, 'gqur-300-ur', 'shot 3 is too slow', { item: it, sha: 'a'.repeat(64), via: 'discord', at: '2026-11-21T09:00:00Z' });
  const r2 = teaserNeeds({ courses: [{ code: 'GQUR-300' }], items: { 'gqur-300-ur': it }, approvals, shaOf: () => 'a'.repeat(64) });
  assert.deepEqual(r2.jobs.map((j) => [j.stage, j.note]), [['teaser_script', 'shot 3 is too slow']]);
  assert.match(mediaTask({ stage: 'teaser_script', course: 'GQUR-300', note: 'shot 3 is too slow' }), /rejected[\s\S]*rehash/);
  // once revised (new hash), the redraft is not queued again; the script waits for the owner
  const r3 = teaserNeeds({ courses: [{ code: 'GQUR-300' }], items: { 'gqur-300-ur': it }, approvals, shaOf: () => 'c'.repeat(64) });
  assert.deepEqual(r3.jobs, []);
});

test('a changed script voids the approval everywhere', () => {
  const ap = { script: { sha256: 'a'.repeat(64), at: 'x', via: 'cli' } };
  assert.equal(clipsAllowed(item('scripted'), ap, 'a'.repeat(64)).ok, true);
  const v = clipsAllowed(item('scripted'), ap, 'b'.repeat(64));
  assert.equal(v.ok, false);
  assert.equal(v.void, true);
  assert.equal(clipsAllowed(item('script-approved', { gates: { script: ownerGate } }), {}, 'b'.repeat(64)).void, true);
  assert.equal(mediaLaunchProblem({ stage: 'teaser_clips' }, { item: item('scripted'), approval: ap, currentSha: 'b'.repeat(64) }) !== null, true);
  const r = teaserNeeds({ courses: [{ code: 'GQUR-300' }], items: { 'gqur-300-ur': item('script-approved', { gates: { script: ownerGate } }) }, shaOf: () => 'b'.repeat(64) });
  assert.deepEqual([r.jobs, r.owner.voided], [[], ['gqur-300-ur']]);
  // the teaser ledger itself refuses too
  const L = { items: [item('scripted')] };
  assert.throws(() => advanceTeaser(L, 'gqur-300-ur', 'script-approved', { gates: { script: { ...ownerGate, by: 'claude' } } }, { ledgers: [] }), /only the owner/);
  assert.throws(() => advanceTeaser(L, 'gqur-300-ur', 'script-approved', { gates: { script: ownerGate } }, { ledgers: [], currentSha: 'b'.repeat(64) }), /no longer matches/);
  advanceTeaser(L, 'gqur-300-ur', 'script-approved', { gates: { script: ownerGate } }, { ledgers: [], currentSha: 'a'.repeat(64) });
  assert.throws(() => recordClip(L, 'gqur-300-ur', 1, { artifact_id: 'x', model: 'veo_lite', credits: 10 }, new Date(), { currentSha: 'b'.repeat(64) }), /changed after the owner approved/);
});

function tempRepo(state, gates = {}) {
  const root = mkdtempSync(join(tmpdir(), 'media-stage-'));
  mkdirSync(join(root, 'specs/studio/teasers'), { recursive: true });
  mkdirSync(join(root, 'specs/studio/recipes'), { recursive: true });
  for (const f of ['teaser@1.json', 'teaser@2.json']) copyFileSync(join(ROOT, 'specs/studio/recipes', f), join(root, 'specs/studio/recipes', f));
  const script = JSON.parse(readFileSync(join(ROOT, 'specs/studio/teasers/efmp-301.json'), 'utf8'));
  const text = JSON.stringify({ ...script, id: 'gqur-300', recipe: { name: 'teaser', version: 2 } }, null, 1);
  writeFileSync(join(root, 'specs/studio/teasers/gqur-300.json'), text);
  writeFileSync(join(root, 'specs/studio/teasers/media-teasers.json'), JSON.stringify({ items: [item(state, { script_sha256: sha(text), gates })] }));
  return root;
}

test('no generate call happens before the owner approved the current script', async () => {
  let calls = 0;
  const impls = { 'gflow.video': async () => { calls++; return { status: 'ok', file: '/dev/null', sha256: 'e'.repeat(64), credits: 10, model: 'veo_lite', source: 'generated', mediaId: 'm' }; } };
  await assert.rejects(makeClips('gqur-300', { root: tempRepo('scripted'), impls, qa: false, log: () => {} }), /owner's script approval/);
  await assert.rejects(makeClips('gqur-300', { root: tempRepo('script-approved', { script: { ...ownerGate, by: 'claude' } }), impls, qa: false, log: () => {} }), /different script/);
  assert.equal(calls, 0);
  const root = tempRepo('script-approved', { script: ownerGate });
  let n = 0;
  impls['gflow.video'] = async (job, part) => { calls++; return { status: 'ok', file: '/dev/null', sha256: String(++n).repeat(64).slice(0, 64), credits: 10, model: 'veo_lite', source: 'generated', mediaId: `m${part}` }; };
  const r = await makeClips('gqur-300', { root, impls, qa: false, log: () => {}, shots: [1, 2] });
  assert.equal(calls, 2);
  assert.deepEqual(r.made.map((m) => m.status), ['ok', 'ok']);
  const L = JSON.parse(readFileSync(join(root, 'specs/studio/teasers/media-teasers.json'), 'utf8'));
  assert.deepEqual(L.items[0].clips.map((c) => [c.shot, c.media_id, c.source]), [[1, 'm1', 'generated'], [2, 'm2', 'generated']]);
});

test('a producer hold stops the run with a MEDIA-HOLD line the crew can read', async () => {
  const root = tempRepo('script-approved', { script: ownerGate });
  const lines = [];
  const r = await makeClips('gqur-300', { root, qa: false, log: (l) => lines.push(l), impls: { 'gflow.video': async () => ({ status: 'quota', resetAt: '2099-01-01T00:00:00Z', reason: 'RateLimitError' }) } });
  assert.equal(r.stop, 'quota');
  assert.deepEqual(mediaHold(lines.join('\n')), { kind: 'quota', resetAt: '2099-01-01T00:00:00.000Z', reason: 'RateLimitError' });
});

test('the crew never publishes: only an owner-approved media_publish may, and no code sets public', () => {
  for (const stage of MEDIA_STAGES.filter((s) => !['media_publish', 'studio_publish'].includes(s))) {
    const t = mediaTask({ stage, course: 'GQUR-300', unit: 1 });
    assert.match(t, /Never make a video public/, stage);
    assert.doesNotMatch(t, /privacy_status public/, stage);
  }
  assert.throws(() => mediaTask({ id: 'x', stage: 'media_publish', course: 'GQUR-300' }), /owner's crew publish/);
  assert.throws(() => mediaTask({ id: 'x', stage: 'studio_publish', course: 'EFMP-301', unit: 4 }), /owner's crew approve-studio/);
  assert.match(mediaTask({ stage: 'media_publish', course: 'GQUR-300', publish: { at: '2026-11-21T10:00:00Z', via: 'discord', youtube_id: 'abc' } }), /youtube\.mjs publish abc --teaser gqur-300-ur`/);
  assert.equal(mediaLaunchProblem({ stage: 'media_publish' }, { item: item('qa3-pass'), approval: {} }), 'no owner publish approval');
  const approvals = {};
  assert.throws(() => approvePublish(approvals, 'gqur-300-ur', { item: item('uploaded-private'), via: 'cli', at: 'x' }), /only a checked private Short/);
  approvePublish(approvals, 'gqur-300-ur', { item: item('qa3-pass', { youtube_id: 'abc' }), via: 'cli', at: 'x' });
  const r = teaserNeeds({ courses: [{ code: 'GQUR-300' }], items: { 'gqur-300-ur': item('qa3-pass') }, approvals, shaOf: () => 'a'.repeat(64) });
  assert.deepEqual(r.jobs.map((j) => j.stage), ['media_publish']);
  // No crew or media module sets a video public in code, except the governed door
  // (scripts/media/youtube.mjs, Feature 040), which checks the owner's recorded approval first.
  const DOOR = join(ROOT, 'scripts/media/youtube.mjs');
  const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
  for (const f of [...walk(join(ROOT, 'scripts/crew')), ...walk(join(ROOT, 'scripts/media'))].filter((x) => x.endsWith('.mjs') && x !== DOOR)) {
    assert.doesNotMatch(readFileSync(f, 'utf8'), /privacy_?[sS]tatus['"]?\s*[:=]\s*['"]public/, f);
  }
  const door = readFileSync(DOOR, 'utf8');
  const pub = door.slice(door.indexOf('export async function publish('));
  assert.ok(pub.indexOf('publishGate(') > 0 && pub.indexOf('publishGate(') < pub.indexOf("method: 'PUT'"), 'publish() checks the owner approval before the PUT');
  assert.match(pub.slice(pub.indexOf('publishGate('), pub.indexOf("method: 'PUT'")), /if \(!g\.ok\) throw/);
});

test('media stage names are recognised', () => {
  assert.equal(isMediaStage('teaser_clips'), true);
  assert.equal(isMediaStage('illustrate'), false);
});

test('an approved Short scheduled in YouTube gets no publish job and shows as scheduled', () => {
  const at = '2026-11-22T10:00:00+05:00';
  const r = teaserNeeds({ courses: [{ code: 'GQUR-300' }], items: { 'gqur-300-ur': item('approved', { gates: { owner: { verdict: 'approve', by: 'owner' } }, scheduled_publish_at: at }) }, shaOf: () => 'a'.repeat(64) });
  assert.deepEqual(r.jobs, []);
  assert.deepEqual(r.owner.scheduled, [`gqur-300-ur ${at}`]);
  assert.match(ownerLine(r.owner), /scheduled to go public: gqur-300-ur/);
  const unscheduled = teaserNeeds({ courses: [{ code: 'GQUR-300' }], items: { 'gqur-300-ur': item('approved') }, shaOf: () => 'a'.repeat(64) });
  assert.deepEqual(unscheduled.jobs.map((j) => j.stage), ['media_publish']);
});

test('content packs: one job per pack phase up to the owner gate, scoped to the pack (Feature 038)', async () => {
  const { packNeeds, PACK_STAGES, mediaTask, mediaScope } = await import('../../scripts/crew/media.mjs');
  const st = (open, status = 'todo') => ['intake', 'angle', 'script', 'notebooklm', 'flow', 'longform', 'shorts', 'static', 'metadata', 'qa', 'publish', 'learn']
    .map((s, i, all) => ({ stage: s, status: i < all.indexOf(open) ? 'done' : s === open ? status : 'todo' }));
  const r = packNeeds([
    { course: 'efmp-301', unit: 4, topic: 1, stages: st('angle') },
    { course: 'efmp-301', unit: 4, topic: 2, stages: st('script', 'waiting-owner') },
    { course: 'gqur-300', unit: 1, topic: 1, stages: st('longform', 'in-progress') },
    { course: 'gqur-300', unit: 2, topic: 1, stages: st('qa') },
    { course: 'gqur-300', unit: 3, topic: 1, stages: st('publish'), hasLinks: true },
  ]);
  assert.deepEqual(r.jobs.map((j) => `${j.course} ${j.unit}.${j.topic} ${j.stage} ${j.step}`), ['EFMP-301 4.1 pack_prep angle', 'GQUR-300 1.1 pack_make longform', 'GQUR-300 3.1 pack_finish publish']);
  assert.equal(r.owner.length, 2);
  assert.match(r.owner[0], /efmp-301 4\.2: script/);
  for (const s of PACK_STAGES) assert.equal(isCorpusStage(s), false);
  const t = mediaTask({ course: 'EFMP-301', unit: 4, topic: 1, stage: 'pack_make' });
  assert.match(t, /pack\.mjs status efmp-301 4 1/);
  assert.match(t, /Never approve the script/);
  assert.match(t, /PRIVATE/);
  assert.match(mediaScope({ course: 'EFMP-301', unit: 4, topic: 1, stage: 'pack_make' }), /specs\/studio\/packs\/efmp-301\/unit-04\/topic-01\//);
});

test('pack_prep writes text in the text slots; pack_make and pack_finish hold a notebook lane', async () => {
  const { stageLanes } = await import('../../scripts/crew/resources.mjs');
  assert.equal(stageLanes('pack_prep'), null);
  assert.deepEqual(stageLanes('pack_make'), ['notebook', 'notebook2']);
  assert.deepEqual(stageLanes('pack_finish'), ['notebook', 'notebook2']);
});

test('limitMedia: pack script drafts run side by side, pack video phases one at a time', () => {
  const prep = (topic) => ({ stage: 'pack_prep', course: 'GENG-300', unit: 1, topic });
  const make = (course, topic) => ({ stage: 'pack_make', course, unit: 1, topic });
  assert.equal(limitMedia([prep(2), prep(3)], []).length, 2);
  assert.equal(limitMedia([make('GENG-300', 1), make('GENG-300', 3)], []).length, 1);
  assert.equal(limitMedia([make('GENG-300', 1)], [make('EFMP-301', 1)]).length, 0);
  assert.equal(limitMedia([prep(3)], [make('EFMP-301', 1)]).length, 1);
});

test('the licence track is a teaser target when licence/index.mdx exists, and waits for the owner like a course', () => {
  const root = '/repo';
  const has = (p) => p === join(root, 'licence', 'index.mdx');
  const t = teaserTargets([{ code: 'GQUR-300' }], root, has);
  assert.deepEqual(t.map((c) => c.code), ['GQUR-300', 'LICENCE']);
  // not added twice, and not added without the licence index
  assert.deepEqual(teaserTargets(t, root, has).map((c) => c.code), ['GQUR-300', 'LICENCE']);
  assert.deepEqual(teaserTargets([{ code: 'GQUR-300' }], root, () => false).map((c) => c.code), ['GQUR-300']);
  const shaOf = () => 'a'.repeat(64);
  const r = teaserNeeds({ courses: t, items: { 'licence-ur': item('scripted', { key: 'licence-ur', id: 'licence' }), 'gqur-300-ur': item('public', { key: 'gqur-300-ur', id: 'gqur-300' }) }, shaOf });
  assert.deepEqual(r.owner.scripts, ['licence-ur']);
  // with no ledger item it is drafted like any course
  const r2 = teaserNeeds({ courses: t, items: { 'gqur-300-ur': item('public', { key: 'gqur-300-ur', id: 'gqur-300' }) }, shaOf });
  assert.deepEqual(r2.jobs.map((j) => `${j.course} ${j.stage} ${j.key}`), ['LICENCE teaser_script licence-ur']);
});

test('licence heading scripts are teaser targets only when their script file exists', () => {
  const root = '/repo';
  const files = new Set([join(root, 'licence', 'index.mdx'), join(root, 'specs', 'studio', 'teasers', 'licence-b.json'), join(root, 'specs', 'studio', 'teasers', 'licence-d.json')]);
  const t = teaserTargets([{ code: 'GQUR-300' }], root, (p) => files.has(p));
  assert.deepEqual(t.map((c) => c.code), ['GQUR-300', 'LICENCE', 'LICENCE-B', 'LICENCE-D']);
  assert.deepEqual(teaserTargets(t, root, (p) => files.has(p)).map((c) => c.code), ['GQUR-300', 'LICENCE', 'LICENCE-B', 'LICENCE-D']);
  const r = teaserNeeds({ courses: t, items: { 'licence-b-ur': item('scripted', { key: 'licence-b-ur', id: 'licence-b' }) }, shaOf: () => 'a'.repeat(64) });
  assert.ok(r.owner.scripts.includes('licence-b-ur'));
});

test('the draft brief follows the current recipe (teaser@5) and the assemble brief covers pip screenshots', () => {
  const draft = mediaTask({ stage: 'teaser_script', course: 'LICENCE-C' });
  assert.match(draft, /teaser@5/);
  assert.match(draft, /8 to 10 shots/);
  assert.match(draft, /narration_roman/);
  assert.match(draft, /subscribe line/);
  assert.match(draft, /"heading": "c"/);
  assert.match(draft, /licence-c\.json/);
  assert.doesNotMatch(draft, /5, 6 or 7 shots/);
  const asm = mediaTask({ stage: 'media_assemble', course: 'GQUR-300' });
  assert.match(asm, /scripts\/media\/screenshot\.mjs gqur-300/);
  assert.match(asm, /--pip-dir ~\/studio-media\/teasers\/gqur-300\/shots/);
  assert.match(asm, /8 to 10 for teaser@5/);
  // a course draft carries no licence-heading text
  assert.doesNotMatch(mediaTask({ stage: 'teaser_script', course: 'GQUR-300' }), /"heading"/);
});

test('a remake asked on a finished unit still gets a job', async () => {
  const { studioNeeds } = await import('../../scripts/crew/media.mjs');
  const units = [{ course: 'EFMP-301', unit: 4, items: [{ key: 'a', state: 'qa3-pass', kind: 'video' }] }];
  assert.equal(studioNeeds(units).jobs.filter((j) => j.stage === 'studio_media').length, 0);
  const { jobs, owner } = studioNeeds(units, { approvals: { studioRejects: { 'EFMP-301#4': { a: { note: 'redo' } } } } });
  assert.deepEqual(jobs.map((j) => [j.course, j.unit, j.stage]), [['EFMP-301', 4, 'studio_media']]);
  assert.deepEqual(owner.watch, []);
});
