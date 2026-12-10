import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { actionId, begin, finish, abandon, resolve, unresolved, get } from '../../scripts/media/actions.mjs';
import { publishGate, publicStatus, matchUpload, UPLOADS_PLAYLIST } from '../../scripts/media/youtube.mjs';

const file = () => join(mkdtempSync(join(tmpdir(), 'actions-')), 'actions.json');

test('an action happens once: intent, outcome, then done forever', () => {
  const f = file();
  const b = begin('youtube.upload', 'efmp-301-4:t3-en-video', { title: 'T3' }, { file: f, nowMs: 1000 });
  assert.deepEqual(b, { state: 'new', id: 'youtube.upload:efmp-301-4:t3-en-video' });
  assert.equal(get(b.id, f).state, 'intent');
  finish(b.id, { youtube_id: 'abc123' }, { file: f });
  const again = begin('youtube.upload', 'efmp-301-4:t3-en-video', {}, { file: f });
  assert.equal(again.state, 'done');
  assert.deepEqual(again.record.outcome, { youtube_id: 'abc123' });
});

test('a crash after the intent leaves an unknown outcome that must be resolved before a retry', () => {
  const f = file();
  const b = begin('youtube.publish', 'teaser:efmp-406-ur', {}, { file: f, nowMs: Date.parse('2026-12-10T12:00:00Z') });
  assert.equal(begin('youtube.publish', 'teaser:efmp-406-ur', {}, { file: f }).state, 'unknown');
  assert.deepEqual(unresolved(f).map((r) => r.id), [b.id]);
  // Not found at the provider: failed, so the next begin starts a fresh attempt.
  resolve(b.id, null, { file: f });
  const retry = begin('youtube.publish', 'teaser:efmp-406-ur', {}, { file: f });
  assert.equal(retry.state, 'new');
  assert.equal(get(b.id, f).attempts, 2);
  // Found: done with the provider's outcome, marked reconciled.
  resolve(b.id, { youtube_id: 'DQxspPM4QmE' }, { file: f });
  assert.deepEqual(get(b.id, f).outcome, { youtube_id: 'DQxspPM4QmE', reconciled: true });
  assert.deepEqual(unresolved(f), []);
});

test('abandon releases a call that never took effect; ids reject spaces', () => {
  const f = file();
  const b = begin('social.linkedin', 'post-2026-12-10', {}, { file: f });
  abandon(b.id, 'refused before posting', { file: f });
  assert.equal(get(b.id, f).state, 'failed');
  assert.equal(begin('social.linkedin', 'post-2026-12-10', {}, { file: f }).state, 'new');
  assert.throws(() => actionId('youtube.upload', 'has space'), /bad action id/);
});

test('publishGate needs the owner approval for that exact item', () => {
  const approvals = {
    'efmp-406-ur': { publish: { at: 'x', via: 'web', youtube_id: 'DQxspPM4QmE' } },
    'efmp-407-ur': { script: {} },
    studio: { 'EFMP-301#4': { keys: ['t3-en-video'], except: ['t2-en-video'] } },
  };
  assert.deepEqual(publishGate(approvals, { teaser: 'efmp-406-ur' }, 'DQxspPM4QmE'), { ok: true, key: 'teaser:efmp-406-ur' });
  assert.match(publishGate(approvals, { teaser: 'efmp-406-ur' }, 'OTHER123').why, /approved DQxspPM4QmE/);
  assert.match(publishGate(approvals, { teaser: 'efmp-407-ur' }, 'x').why, /no "crew publish efmp-407-ur"/);
  assert.deepEqual(publishGate(approvals, { studio: 'EFMP-301#4:t3-en-video' }, 'v1'), { ok: true, key: 'studio:efmp-301-4:t3-en-video' });
  assert.match(publishGate(approvals, { studio: 'EFMP-301#4:t2-en-video' }, 'v1').why, /not among the items the owner approved/);
  assert.match(publishGate(approvals, { studio: 'EFMP-301#5:t1-en-video' }, 'v1').why, /no "crew approve-studio EFMP-301 5"/);
  assert.match(publishGate(approvals, {}, 'v1').why, /name the approval/);
});

test('publicStatus keeps every writable field and drops publishAt', () => {
  const cur = { uploadStatus: 'processed', privacyStatus: 'private', publishAt: '2026-12-11T00:00:00Z', license: 'youtube', embeddable: true, publicStatsViewable: true, madeForKids: false, selfDeclaredMadeForKids: false, containsSyntheticMedia: true };
  assert.deepEqual(publicStatus(cur), { privacyStatus: 'public', embeddable: true, license: 'youtube', publicStatsViewable: true, selfDeclaredMadeForKids: false, containsSyntheticMedia: true });
});

test('matchUpload finds the reconciled upload by exact title after the intent', () => {
  const items = [
    { snippet: { title: 'Topic 3 (EN)', publishedAt: '2026-12-09T10:00:00Z', resourceId: { videoId: 'old1' } } },
    { snippet: { title: 'Topic 3 (EN)', publishedAt: '2026-12-10T12:05:00Z', resourceId: { videoId: 'new1' } } },
  ];
  assert.deepEqual(matchUpload(items, 'Topic 3 (EN)', '2026-12-10T12:00:00Z'), { youtube_id: 'new1' });
  assert.equal(matchUpload(items, 'Topic 4 (EN)', '2026-12-10T12:00:00Z'), null);
  assert.equal(UPLOADS_PLAYLIST, 'UU7cQfkGkdNABCiyjmV5ZaFQ');
});
