// Cross-posting queue (owner, 2026-12-12, D-2026-0111): candidates, owner decisions, 5 h spacing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { candidatesFrom, syncState, decide, nextPost, pageUrl, GAP_MS, KEY_RE } from '../../scripts/social/crossposts.mjs';
import { buildOwnerQueue, commandFor } from '../../scripts/crew/owner-queue.mjs';

const courses = [{ code: 'EFMP-301', title_en: 'Educational Psychology', semester: 1 }, { code: 'EFMP-406', title_en: 'Contemporary Literacies', semester: 7 }];
const yes = () => true;
const teaser = (key, state = 'public', crossposts = {}) => ({ key, id: key, locale: 'ur', state, youtube_id: `yt-${key}`, encoded_file: `/m/${key}.mp4`, crossposts });
const studio = { course: 'EFMP-301', unit: 4, items: [
  { key: 't1-en-video', kind: 'video', state: 'placed', topic: 1, locale: 'en', title: 'Attention', youtube_id: 'N1budjAfItU', encoded_file: '/m/t1.mp4' },
  { key: 't1-en-audio-p1', kind: 'audio', state: 'placed', topic: 1, locale: 'en', youtube_id: 'x', encoded_file: '/m/a.mp4' },
  { key: 't2-en-video', kind: 'video', state: 'qa3-pass', topic: 2, locale: 'en', youtube_id: 'y', encoded_file: '/m/t2.mp4' },
] };
const cands = () => candidatesFrom({ teasers: [teaser('efmp-406-ur'), teaser('efmp-301-ur', 'public', { instagram: {}, facebook: {}, tiktok: {}, linkedin: {} }), teaser('efmp-407-ur', 'qa3-pass')],
  studioLedgers: [studio], courses, teaserMeta: () => ({ caption: 'c', title: 't' }), exists: yes });

test('candidates: public teaser Shorts to four platforms, public Studio lessons to two', () => {
  const c = cands();
  assert.deepEqual(c.map((x) => x.key), ['teaser:efmp-406-ur', 'studio:efmp-301-4:t1-en-video']);
  assert.deepEqual(c[0].platforms, ['instagram', 'facebook', 'tiktok', 'linkedin']);
  assert.deepEqual(c[1].platforms, ['facebook', 'linkedin']);
  assert.equal(c[1].vertical, false);
  assert.match(c[1].caption, /EFMP-301 Educational Psychology, Unit 4/);
  assert.match(c[1].caption, /https:\/\/textbook\.com\.pk\/semester-1\/efmp-301\/unit-04\/topic-01/);
  assert.ok(c.every((x) => KEY_RE.test(x.key)));
});

test('a platform the teaser ledger already records counts as posted', () => {
  const c = candidatesFrom({ teasers: [teaser('efmp-302-ur', 'public', { instagram: {}, facebook: {}, tiktok: {} })], courses, teaserMeta: () => ({ caption: 'c' }), exists: yes });
  const s = syncState({ items: {} }, c, '2026-12-12T00:00:00Z');
  assert.equal(s.items['teaser:efmp-302-ur'].platforms.instagram.state, 'posted');
  assert.equal(s.items['teaser:efmp-302-ur'].platforms.linkedin.state, 'waiting');
});

test('nothing posts until the owner approves; then one platform, 5 h after its last post', () => {
  let s = syncState({ items: {} }, cands(), '2026-12-12T00:00:00Z');
  const t0 = Date.parse('2026-12-12T10:00:00Z');
  assert.equal(nextPost(s, t0), null);
  s = decide(s, 'studio:efmp-301-4:t1-en-video', 'approve', { via: 'web', now: '2026-12-12T09:00:00Z' });
  assert.deepEqual(nextPost(s, t0), { key: 'studio:efmp-301-4:t1-en-video', platform: 'facebook' });
  // Facebook posted 2 h ago (a daily card): the queue moves on to LinkedIn instead.
  assert.deepEqual(nextPost(s, t0, (p) => (p === 'facebook' ? t0 - 2 * 3600e3 : 0)), { key: 'studio:efmp-301-4:t1-en-video', platform: 'linkedin' });
  // After posting to Facebook, the next Facebook post waits GAP_MS.
  s.items['studio:efmp-301-4:t1-en-video'].platforms.facebook = { state: 'posted', at: new Date(t0).toISOString() };
  s = decide(s, 'teaser:efmp-406-ur', 'approve', { now: '2026-12-12T09:30:00Z' });
  const soon = t0 + GAP_MS - 60e3;
  const n = nextPost(s, soon, (p) => (p === 'linkedin' ? soon : 0));
  assert.deepEqual(n, { key: 'teaser:efmp-406-ur', platform: 'instagram' });
  assert.notEqual(nextPost(s, soon, () => soon)?.platform, 'facebook');
});

test('a rejection needs a note, and a decided item cannot be decided again', () => {
  const s = syncState({ items: {} }, cands(), 'now');
  assert.throws(() => decide(s, 'teaser:efmp-406-ur', 'reject', { now: 'x' }), /say why/);
  const r = decide(s, 'teaser:efmp-406-ur', 'reject', { note: 'old branding', now: 'x' });
  assert.equal(r.items['teaser:efmp-406-ur'].state, 'rejected');
  assert.throws(() => decide(r, 'teaser:efmp-406-ur', 'approve', { now: 'x' }), /already rejected/);
});

test('proposed cross-posts reach the owner queue with a key the database accepts', () => {
  const s = syncState({ items: {} }, cands(), '2026-12-12T00:00:00Z');
  const q = buildOwnerQueue({ board: {}, decisions: { items: [] }, crossposts: Object.values(s.items) });
  const items = q.filter((i) => i.kind === 'crosspost');
  assert.equal(items.length, 2);
  for (const i of items) assert.match(i.item_key, /^[a-z0-9_-]+(:[A-Za-z0-9#_-]+)?$/); // owner_queue item_key check (0059)
  const lesson = items.find((i) => i.details.key === 'studio:efmp-301-4:t1-en-video');
  assert.equal(commandFor({ action: 'post' }, lesson), 'crew crosspost studio:efmp-301-4:t1-en-video');
  assert.equal(commandFor({ action: 'reject', note: 'wrong cut' }, lesson), 'crew reject-crosspost studio:efmp-301-4:t1-en-video wrong cut');
});

test('page addresses use the semester and the Urdu prefix', () => {
  assert.equal(pageUrl('EFMP-406', 7, 2, 3, 'ur'), 'https://textbook.com.pk/ur/semester-7/efmp-406/unit-02/topic-03');
  assert.equal(pageUrl('ZZZZ-100', undefined, 1, 1, 'en'), 'https://textbook.com.pk');
});
