// Feature 031: publish an approved update post. The card goes to the public Supabase storage
// bucket `social-cards` (Instagram and Facebook fetch images by URL; no media in git), then each
// platform is posted and recorded. A platform that fails is retried on the next publish; one that
// succeeded is never posted again. The service-role key stays on this server and is never printed.
//
// Feature 040 (FR-009, #1097): each platform post is an outward action with a durable ID,
// `social.post:<post id>:<platform>`, in the action ledger (scripts/media/actions.mjs). The intent is
// written before the call. If a run dies mid-call, the next publish finds the intent, reports the
// platform as `unknown` and does not post again until someone checks the platform and settles it with
// `node scripts/social/updates.mjs resolve <id> <platform> <post-id|none>`.
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { update } from '../media/ledger.mjs';
import { PaceHold, DAILY_SLOT } from '../media/pacing.mjs';
import * as actions from '../media/actions.mjs';
import { LEDGER, loadLedger, captionFor, altText } from './updates.mjs';
import { postImage } from '../notebook-studio/social-post.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const BUCKET = 'social-cards';

function env() {
  const vars = { ...process.env };
  for (const f of [join(ROOT, '.env.local'), join(homedir(), 'mega_book_for_B.Ed', '.env.local')]) {
    if (!existsSync(f)) continue;
    for (const line of readFileSync(f, 'utf8').split('\n')) {
      const m = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());
      if (m && !vars[m[1]]) vars[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
    break;
  }
  const url = (vars.SUPABASE_URL || vars.DOCUSAURUS_SUPABASE_URL || '').replace(/\/$/, '');
  const key = vars.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('SUPABASE_URL/DOCUSAURUS_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are needed to upload the card');
  return { url, key };
}

/** The public address a card gets in the bucket. */
export const publicUrl = (base, id) => `${base}/storage/v1/object/public/${BUCKET}/${id}.jpg`;

export async function uploadCard(file, id) {
  const { url, key } = env();
  const h = { Authorization: `Bearer ${key}`, apikey: key };
  const b = await fetch(`${url}/storage/v1/bucket`, { method: 'POST', headers: { ...h, 'Content-Type': 'application/json' }, body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true }) });
  if (!b.ok && b.status !== 409 && !/already exists/i.test(await b.text())) throw new Error(`could not create bucket ${BUCKET}: ${b.status}`);
  const r = await fetch(`${url}/storage/v1/object/${BUCKET}/${id}.jpg`, { method: 'POST', headers: { ...h, 'Content-Type': 'image/jpeg', 'x-upsert': 'true' }, body: readFileSync(file) });
  if (!r.ok) throw new Error(`card upload -> ${r.status} ${(await r.text()).slice(0, 200)}`);
  const pub = publicUrl(url, id);
  const check = await fetch(pub, { method: 'HEAD' });
  if (!check.ok) throw new Error(`card is not public at ${pub} (${check.status})`);
  return pub;
}

/**
 * True when a failed post certainly changed nothing, so the next run may post again: a pace hold
 * (thrown before any call), a 4xx refusal, or a setup error raised before the first request.
 * Anything else (a network drop, a 5xx, a timeout) may have posted, so the outcome stays unknown.
 */
export function refusedBeforeEffect(e) {
  if (e instanceof PaceHold) return true;
  const m = String(e?.message ?? '');
  return / -> 4\d\d\b/.test(m) || /not supported on|no linked Instagram|not connected|no token|run .*connect/i.test(m);
}

export const actionKey = (id, platform) => `${id}:${platform}`;

export async function publishPost(id, platforms, { post = postImage, actionsFile = actions.ACTIONS_FILE() } = {}) {
  const p = loadLedger().posts.find((x) => x.id === id);
  if (!p) throw new Error(`no post ${id}`);
  if (p.state !== 'approved' && p.state !== 'posted') throw new Error(`${id} is ${p.state}: only an approved post is published`);
  if (!p.card) throw new Error(`${id} has no card: run render first`);
  const file = p.card.replace(/^~/, homedir());
  const imageUrl = p.card_url ?? await uploadCard(file, id);
  const results = {};
  for (const platform of platforms) {
    if (p.platforms?.[platform]?.state === 'posted') { results[platform] = 'already posted'; continue; }
    const args = { file, imageUrl, caption: captionFor(p, platform), altText: altText(p), ...(p.kind === 'content' ? { slot: DAILY_SLOT } : {}) }; // before the intent: a bad draft throws here, nothing sent
    const a = actions.begin('social.post', actionKey(id, platform), { post: id, platform }, { file: actionsFile });
    if (a.state === 'done') { results[platform] = { ...a.record.outcome, state: 'posted' }; continue; }
    if (a.state === 'unknown') {
      results[platform] = { state: 'unknown', error: `an earlier attempt (${a.record.at}) never reported back: check ${platform}, then run updates.mjs resolve ${id} ${platform} <post-id|none>` };
      continue;
    }
    try {
      const r = await post(platform, args);
      actions.finish(a.id, { post_id: r.post_id ?? null, url: r.url ?? null }, { file: actionsFile });
      results[platform] = r;
    } catch (e) {
      const error = e.message.slice(0, 300);
      if (refusedBeforeEffect(e)) {
        actions.abandon(a.id, error, { file: actionsFile });
        results[platform] = { state: 'failed', error };
      } else {
        // The intent stays open: the post may have gone out. The next run holds this platform.
        results[platform] = { state: 'unknown', error };
      }
    }
  }
  return update(LEDGER, (L) => {
    const q = L.posts.find((x) => x.id === id);
    q.card_url = imageUrl;
    q.platforms = { ...(q.platforms ?? {}) };
    for (const [k, v] of Object.entries(results)) if (typeof v === 'object') q.platforms[k] = { ...v, at: new Date().toISOString() };
    if (platforms.every((k) => q.platforms[k]?.state === 'posted')) q.state = 'posted';
    return { id, state: q.state, platforms: q.platforms };
  });
}

/**
 * Settles a platform whose earlier attempt never reported back, after someone looked at the platform:
 * a post id (found) records it as posted; `none` frees the platform for the next publish.
 */
export function resolvePlatform(id, platform, found, { actionsFile = actions.ACTIONS_FILE() } = {}) {
  const aid = actions.actionId('social.post', actionKey(id, platform));
  const rec = actions.get(aid, actionsFile);
  if (rec?.state !== 'intent') throw new Error(`${aid} is ${rec?.state ?? 'not in the ledger'}: only an unknown outcome is resolved`);
  const outcome = found && found !== 'none' ? { post_id: found, url: null } : null;
  actions.resolve(aid, outcome, { file: actionsFile });
  return update(LEDGER, (L) => {
    const q = L.posts.find((x) => x.id === id);
    if (!q) throw new Error(`no post ${id}`);
    q.platforms = { ...(q.platforms ?? {}) };
    q.platforms[platform] = outcome ? { state: 'posted', ...outcome, reconciled: true, at: new Date().toISOString() } : { state: 'failed', error: 'not found on the platform', at: new Date().toISOString() };
    return { id, platform, state: q.platforms[platform].state };
  });
}
