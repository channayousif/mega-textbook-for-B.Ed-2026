import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'group-posts-'));
process.env.FB_GROUPS_FILE = join(dir, 'groups.json');
process.env.MEGA_BOOK_ACTIONS_FILE = join(dir, 'actions.json');
const { due, groupCommand, pickLecture, readGroups, slotAt } = await import('../../scripts/social/fb-groups.mjs');

const at = (s) => Date.parse(`${s}+05:00`);
const NAME = 'Secret Teachers Group';
const lecture = { upload_key: 'lecture-c06-1-ur', youtube_id: 'x', published_at: '2026-12-29T07:00:00Z', group_texts: ['a', 'b'] };
const put = (o = {}) => writeFileSync(process.env.FB_GROUPS_FILE, JSON.stringify({ as: 'Me', groups: [{ id: '1', name: NAME, use: true, order: 1 }], pending: null, passed: {}, warning: null, ...o }));
const run = (o = {}) => { const told = []; return due({ nowMs: at('2027-01-02T15:31'), stops: {}, lectures: [lecture], isPublic: async () => true, prepare: async () => 'READY: x', tell: (m) => told.push(m), ...o }).then((r) => ({ r, told })); };
beforeEach(() => put());

test('two slots a day, outside 09:00 to 15:00', () => {
  assert.equal(slotAt(at('2027-01-02T15:29')), null);
  assert.equal(slotAt(at('2027-01-02T15:30')), '2027-01-02 15:30');
  assert.equal(slotAt(at('2027-01-02T20:00')), '2027-01-02 20:00');
  assert.equal(slotAt(at('2027-01-03T00:10')), null);
});

test('one post a slot, and the message names no group', async () => {
  const { r, told } = await run(); assert.match(r, /ready/); assert.equal(told.length, 1);
  assert.match(told[0], /press Post/); assert.ok(!told[0].includes(NAME));
  assert.equal((await run()).r, null, 'the slot is used');
  assert.match((await run({ nowMs: at('2027-01-02T20:01') })).r, /ready/);
});

test('nothing while one waits, after a warning, under a stop, or for a video that is not public', async () => {
  const prepare = async () => assert.fail('must not open Facebook');
  put({ pending: { key: 'k', id: '1', text: 0 } }); assert.equal((await run({ prepare })).r, null);
  put({ warning: { why: 'a limit', at: 'x' } }); assert.equal((await run({ prepare })).r, null);
  put(); assert.equal((await run({ prepare, stops: { social: { at: 'x' } } })).r, null);
  assert.equal((await run({ prepare, stops: { all: { at: 'x' } } })).r, null);
  assert.equal((await run({ prepare, isPublic: async () => false })).r, null);
});

test('a pacing pause keeps the slot; a broken page uses it and tells the owner once', async () => {
  const pause = await run({ prepare: async () => { throw Object.assign(new Error('wait'), { resetAt: 'x' }); } });
  assert.match(pause.r, /^hold/); assert.deepEqual(pause.told, []);
  const broken = await run({ prepare: async () => { throw new Error('Facebook asks for a sign-in'); } });
  assert.match(broken.told[0], /not prepared: Facebook asks for a sign-in/);
  assert.equal((await run()).r, null);
});

test('the newest lecture that still has a group goes first', () => {
  const old = { ...lecture, upload_key: 'old' }; const fresh = { ...lecture, upload_key: 'new', published_at: '2027-01-01T07:00:00Z' };
  assert.equal(pickLecture([old, fresh], () => ({})).upload_key, 'new');
  assert.equal(pickLecture([old, fresh], (y) => (y.upload_key === 'new' ? { stop: 'done' } : {})).upload_key, 'old');
  assert.equal(pickLecture([old], () => ({ stop: 'done' })), null);
});

test('the owner answers from a phone', () => {
  const pending = { key: lecture.upload_key, id: '1', text: 0 }; let paced = 0;
  assert.match(groupCommand('done'), /No post is waiting/);
  put({ pending }); assert.match(groupCommand('skip'), /Say why/); assert.ok(readGroups().pending);
  const skipped = groupCommand('skip selling group'); assert.match(skipped, /Passed over/); assert.ok(!skipped.includes(NAME)); assert.equal(readGroups().pending, null);
  put({ pending }); const done = groupCommand('done', { record: () => { paced += 1; } });
  assert.match(done, /Recorded as posted/); assert.ok(!done.includes(NAME)); assert.equal(paced, 1);
  put({ warning: { why: 'a limit', at: 'x' } }); assert.match(groupCommand('status'), /a limit/);
  groupCommand('resume'); assert.equal(readGroups().warning, null);
  assert.match(groupCommand('post'), /^usage/);
});

test('the heartbeat runs it with a limit, and the script presses nothing but the post box', () => {
  assert.match(readFileSync(new URL('../../scripts/crew/tick.sh', import.meta.url), 'utf8'), /^timeout \d+ node scripts\/social\/fb-groups\.mjs due \|\| /m);
  const src = readFileSync(new URL('../../scripts/social/fb-groups.mjs', import.meta.url), 'utf8');
  assert.deepEqual([...src.matchAll(/\.press\(([^,)]*)/g)].map((m) => m[1]), ['box']);
});
