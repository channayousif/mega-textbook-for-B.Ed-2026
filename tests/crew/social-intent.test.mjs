// Feature 040 (FR-009, #1097): each social platform post writes an intent before the call, so a
// crash mid-post never leads to a second public post.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'social-intent-'));
process.env.SOCIAL_LEDGER = join(dir, 'updates.json');
const actionsFile = join(dir, 'actions.json');
const card = join(dir, 'card.jpg');
writeFileSync(card, 'jpg');

const { publishPost, resolvePlatform, refusedBeforeEffect } = await import('../../scripts/social/publish.mjs');
const actions = await import('../../scripts/media/actions.mjs');
const { PaceHold } = await import('../../scripts/media/pacing.mjs');

function seed(id) {
  const L = { config: { pilot: true }, posts: [{ id, kind: 'weekly', state: 'approved', card, card_url: 'https://example.test/c.jpg', headline: { en: 'New', ur: 'نیا' }, highlights: [{ en: 'A unit', ur: 'ایک یونٹ' }], link: '/docs/x' }] };
  writeFileSync(process.env.SOCIAL_LEDGER, JSON.stringify(L));
}
const ledgerPost = (id) => JSON.parse(readFileSync(process.env.SOCIAL_LEDGER, 'utf8')).posts.find((p) => p.id === id);

test('a successful post records done, and a rerun never posts again', async () => {
  seed('p1');
  let calls = 0;
  const post = async () => { calls++; return { state: 'posted', post_id: 'fb_1', url: 'https://facebook.test/fb_1' }; };
  const r = await publishPost('p1', ['facebook'], { post, actionsFile });
  assert.equal(r.platforms.facebook.state, 'posted');
  assert.equal(actions.get('social.post:p1:facebook', actionsFile).state, 'done');
  // Even if the post ledger lost the platform state, the action ledger stops a repeat.
  seed('p1');
  const again = await publishPost('p1', ['facebook'], { post, actionsFile });
  assert.equal(calls, 1);
  assert.equal(again.platforms.facebook.post_id, 'fb_1');
});

test('a refusal frees the platform; a pace hold too', async () => {
  seed('p2');
  const refuse = async () => { throw new Error('POST https://graph.facebook.com/x -> 400 {"message":"bad"}'); };
  const r = await publishPost('p2', ['facebook'], { post: refuse, actionsFile });
  assert.equal(r.platforms.facebook.state, 'failed');
  assert.equal(actions.get('social.post:p2:facebook', actionsFile).state, 'failed');
  const ok = await publishPost('p2', ['facebook'], { post: async () => ({ state: 'posted', post_id: 'fb_2' }), actionsFile });
  assert.equal(ok.platforms.facebook.state, 'posted');
  assert.equal(refusedBeforeEffect(new PaceHold('social.facebook', 'held', null)), true);
});

test('a crash mid-post leaves the outcome unknown and holds the platform until resolved', async () => {
  seed('p3');
  const drop = async () => { throw new TypeError('fetch failed'); };
  const r = await publishPost('p3', ['linkedin'], { post: drop, actionsFile });
  assert.equal(r.platforms.linkedin.state, 'unknown');
  assert.equal(actions.get('social.post:p3:linkedin', actionsFile).state, 'intent');
  let calls = 0;
  const held = await publishPost('p3', ['linkedin'], { post: async () => { calls++; return { state: 'posted' }; }, actionsFile });
  assert.equal(calls, 0);
  assert.equal(held.platforms.linkedin.state, 'unknown');
  assert.match(held.platforms.linkedin.error, /resolve p3 linkedin/);
  assert.equal(actions.unresolved(actionsFile).some((a) => a.id === 'social.post:p3:linkedin'), true);

  const settled = resolvePlatform('p3', 'linkedin', 'urn:li:share:9', { actionsFile });
  assert.equal(settled.state, 'posted');
  assert.equal(ledgerPost('p3').platforms.linkedin.reconciled, true);
  assert.equal(actions.get('social.post:p3:linkedin', actionsFile).state, 'done');
  assert.throws(() => resolvePlatform('p3', 'linkedin', 'none', { actionsFile }), /only an unknown outcome/);
});

test('resolving as not found lets the next publish post', async () => {
  seed('p4');
  await publishPost('p4', ['instagram'], { post: async () => { throw new Error('POST https://graph.facebook.com/x -> 502 {}'); }, actionsFile });
  assert.equal(actions.get('social.post:p4:instagram', actionsFile).state, 'intent');
  resolvePlatform('p4', 'instagram', 'none', { actionsFile });
  const r = await publishPost('p4', ['instagram'], { post: async () => ({ state: 'posted', post_id: 'ig_4' }), actionsFile });
  assert.equal(r.platforms.instagram.state, 'posted');
});
