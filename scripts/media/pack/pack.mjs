#!/usr/bin/env node
// One content pack, end to end: where it stands and what to run next (Feature 038, ADR-0040).
//
//   node scripts/media/pack/pack.mjs status <course> <unit> <topic>      # the twelve stages and the next step
//   node scripts/media/pack/pack.mjs sync <course> <unit> <topic>        # copy stage statuses to content_packs and upload the files behind them for the console
//   node scripts/media/pack/pack.mjs approve-script <course> <unit> <topic> --by "<role>"   # owner gate
//
// Status is derived from files, so it never drifts from what exists: text artefacts in
// specs/studio/packs/<course>/unit-NN/topic-NN/ and media in ~/studio-media/packs/<course>/unit-NN/topic-NN/.
// The admin page shows the synced statuses; the owner's own choices on that page (cut and highlight
// confirmations, uploads) are written by its RPCs. Do not import this file from any content gate.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, mediaDir, specDir, parseTopic, pad2 } from './paths.mjs';
import { checkMetadata } from './metadata.mjs';
import { reviewPlan, fsView, uploadReview } from './review.mjs';

export const STAGES = ['intake', 'angle', 'script', 'notebooklm', 'flow', 'longform', 'shorts', 'static', 'metadata', 'qa', 'publish', 'learn'];

const sha = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');
const json = (file) => { try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return null; } };
const mp4s = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => /^short-\d{2}\.mp4$/.test(f)) : []);

/**
 * Stage statuses from what exists. Pure over a `has(path)`/`read(path)` view, so tests can fake a pack.
 * Returns [{ stage, status, note, next }], status in todo | in-progress | waiting-owner | done | skipped.
 */
export function derive({ spec, media, has, read, list }) {
  const s = {};
  const set = (stage, status, note = '', next = '') => { s[stage] = { stage, status, note, next }; };
  const t = { course: '', unit: 0, topic: 0, ...(read(join(spec, 'topic.json')) ?? {}) };
  const ref = `${t.course} ${t.unit} ${t.topic}`;
  set('intake', has(join(spec, 'topic.json')) ? 'done' : 'todo', '', 'node scripts/media/pack/intake.mjs <course> <unit> <topic>');
  set('angle', has(join(spec, 'angle.md')) ? 'done' : 'todo', '', 'write angle.md with specs/studio/prompts/pack/angle.md');
  const appr = read(join(spec, 'script.approval.json'));
  if (!has(join(spec, 'script.md'))) set('script', 'todo', '', 'write script.md with specs/studio/prompts/pack/script.md');
  else if (!appr) set('script', 'waiting-owner', 'script written, not approved', `node scripts/media/pack/pack.mjs approve-script ${ref} --by "curriculum owner"`);
  else if (appr.sha256 !== read(join(spec, 'script.md'), 'sha')) set('script', 'waiting-owner', 'script changed after approval', `re-approve: node scripts/media/pack/pack.mjs approve-script ${ref} --by "curriculum owner"`);
  else set('script', 'done', `approved by ${appr.by}`);
  const nlm = ['overview.mp4', 'deck.pdf', 'mindmap.png', 'infographic.png'].filter((f) => has(join(media, 'notebooklm', f)));
  set('notebooklm', nlm.length === 4 ? 'done' : nlm.length ? 'in-progress' : 'todo', `${nlm.length}/4 NotebookLM artifacts`, 'generate with specs/studio/prompts/pack/notebooklm-steering.md into notebooklm/{overview.mp4,deck.pdf,mindmap.png,infographic.png}');
  const packCfg = read(join(spec, 'pack.json')) ?? {};
  if (packCfg.flow === 'skip') set('flow', 'skipped', packCfg.flow_reason ?? 'Gemini assembly makes the scenes');
  else set('flow', has(join(spec, 'shots.csv')) ? 'done' : 'todo', '', 'optional: Flow shots per specs/studio/flow/prompt-formula.md, or set "flow": "skip" in pack.json');
  const cuts = read(join(spec, 'cuts.json'));
  if (has(join(media, 'longform.mp4'))) set('longform', 'done');
  else if (has(join(media, 'longform.gemini.mp4'))) set('longform', 'in-progress', 'Gemini assembly done; brand frame next', `node scripts/media/pack/frame.mjs ${join(media, 'longform.gemini.mp4')} --out ${join(media, 'longform.mp4')}`);
  else if (cuts && !cuts.confirmed_by) set('longform', 'waiting-owner', 'confirm the NotebookLM cut points', `node scripts/media/pack/debrand.mjs confirm ${join(spec, 'cuts.json')} --by "curriculum owner"`);
  else if (!cuts && has(join(media, 'notebooklm', 'overview.mp4'))) set('longform', 'todo', 'detect cut points', `node scripts/media/pack/debrand.mjs detect ${join(media, 'notebooklm', 'overview.mp4')} --out ${join(spec, 'cuts.json')}`);
  else if (cuts?.confirmed_by) set('longform', 'in-progress', 'trim, then assemble with Gemini', `node scripts/media/pack/debrand.mjs render ${join(spec, 'cuts.json')} --out ${join(media, 'narration.mp4')}; then gemini-task.mjs with the pack-lesson skill`);
  else set('longform', 'todo', 'needs the NotebookLM overview first');
  const hl = read(join(spec, 'highlights.json'))?.candidates ?? [];
  const approved = hl.filter((h) => h.approved);
  const made = list(join(media, 'shorts')).length;
  if (!hl.length) set('shorts', 'todo', '', `node scripts/media/pack/highlights.mjs <words.json> --script ${join(spec, 'script.md')} --out ${join(spec, 'highlights.json')}`);
  else if (!approved.length) set('shorts', 'waiting-owner', `${hl.length} candidates, none approved`, 'approve Shorts on /app/admin/content-packs or set "approved": true in highlights.json');
  else set('shorts', made >= approved.length ? 'done' : 'in-progress', `${made}/${approved.length} Shorts made`, 'shorts-check.mjs plan, then reframe or Gemini pack-short, then frame.mjs, into shorts/short-NN.mp4; then shorts-check.mjs run');
  const statics = ['deck.pdf', 'mindmap.webp', 'infographic.webp'].filter((f) => has(join(ROOT, 'static', 'studio', t.course || 'x', `unit-${pad2(t.unit)}`, `topic-${pad2(t.topic)}`, f.replace('.', '.en.'))));
  set('static', statics.length === 3 ? 'done' : statics.length ? 'in-progress' : 'todo', `${statics.length}/3 static assets placed`, 'optimise deck PDF, mind map and infographic into static/studio/<course>/unit-NN/topic-NN/*.en.*');
  const meta = read(join(spec, 'metadata.json'));
  if (!meta) set('metadata', 'todo', '', `node scripts/media/pack/metadata.mjs draft ${ref} --words <words.json>`);
  else { const p = checkMetadata(meta); set('metadata', p.length ? 'in-progress' : 'done', p.length ? `${p.length} problem(s): ${p[0]}` : 'all checks pass', p.length ? `node scripts/media/pack/metadata.mjs check ${join(spec, 'metadata.json')}` : ''); }
  const qa = read(join(spec, 'qa.json'));
  set('qa', qa?.verdict === 'pass' ? 'done' : qa ? 'in-progress' : 'todo', qa?.notes ?? '', 'run the QA checklist (spec 038 stage 10) and write qa.json');
  const links = read(join(spec, 'links.json'));
  // With an uploads record the stage ends when every video is public; packs from before it ended at the lesson's link.
  const up = Object.values(read(join(spec, 'uploads.json'))?.items ?? {}); const out = up.filter((x) => x.published_at).length;
  const live = Boolean(links?.longform) && out === up.length;
  set('publish', live ? 'done' : up.length ? 'in-progress' : 'todo', live ? 'long-form linked' : up.length ? `${up.length} uploaded private, ${out} public` : '', `node scripts/media/pack/publish.mjs next ${ref}`);
  set('learn', has(join(spec, 'performance.csv')) ? 'done' : 'todo', '', 'paste 7- and 28-day analytics into performance.csv');
  return STAGES.map((k) => s[k]);
}

/**
 * A video file counts as made only when ffprobe can read its duration. An encode killed mid-write
 * leaves a file with no moov atom, which used to mark the stage done (EFMP-301 4.1 longform.mp4,
 * 2026-12-12). Without ffprobe on the host the file is taken as it is.
 */
export function playable(file, run = execFileSync) {
  try {
    const d = Number(String(run(process.env.FFMPEG_DIR ? join(process.env.FFMPEG_DIR, 'ffprobe') : 'ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })).trim());
    return Number.isFinite(d) && d > 0;
  } catch (e) {
    return e?.code === 'ENOENT';
  }
}

export function view(course, unit, topic) {
  const spec = specDir(course, unit, topic); const media = mediaDir(course, unit, topic);
  return {
    spec, media,
    has: (p) => existsSync(p) && (!p.endsWith('.mp4') || playable(p)),
    read: (p, as) => (as === 'sha' ? (existsSync(p) ? sha(p) : null) : json(p)),
    list: (d) => mp4s(d),
  };
}

/** The first stage that is not done or skipped, with its next command. */
export const nextStep = (stages) => stages.find((x) => !['done', 'skipped'].includes(x.status)) ?? null;

async function sync(course, unit, topic, stages) {
  const env = Object.fromEntries(readFileSync(join(ROOT, '.env.local'), 'utf8').split('\n').map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].replace(/^"|"$/g, '')]));
  const url = env.DOCUSAURUS_SUPABASE_URL; const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('.env.local needs DOCUSAURUS_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  const t = json(join(specDir(course, unit, topic), 'topic.json')) ?? {};
  const now = new Date().toISOString();
  const row = { course, unit, topic, track: t.track ?? 'bed', title: t.title ?? `${course} ${unit}.${topic}`,
    stages: Object.fromEntries(stages.map((x) => [x.stage, { status: x.status, at: now, note: x.note || undefined }])) };
  const res = await fetch(`${url}/rest/v1/content_packs?on_conflict=course,unit,topic`, { method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=representation' }, body: JSON.stringify(row) });
  if (!res.ok) throw new Error(`sync failed: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
  const [saved] = await res.json();
  if (!saved?.id) throw new Error('sync: the content_packs row came back without an id');
  // The files behind each stage, so the console can show them (review.mjs).
  const put = async (path, body, type) => {
    const r = await fetch(`${url}/storage/v1/object/content-pack-uploads/${path.split('/').map(encodeURIComponent).join('/')}`, { method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': type, 'x-upsert': 'true' }, body });
    if (!r.ok) throw new Error(`upload ${path}: HTTP ${r.status} ${(await r.text()).slice(0, 200)}`);
  };
  return uploadReview(saved.id, reviewPlan(fsView(specDir(course, unit, topic), mediaDir(course, unit, topic))), put);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, ...a] = process.argv.slice(2);
  const opt = (n) => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : undefined; };
  try {
    const { course, unit, topic } = parseTopic(a.filter((x, i) => !x.startsWith('--') && !(a[i - 1] ?? '').startsWith('--')));
    const v = view(course, unit, topic);
    if (cmd === 'status' || cmd === 'sync') {
      const stages = derive(v);
      for (const x of stages) console.log(`${x.status.padEnd(13)} ${x.stage.padEnd(10)} ${x.note}`);
      const n = nextStep(stages);
      console.log(n ? `\nnext: ${n.stage}: ${n.next || n.note}` : '\npack complete');
      if (cmd === 'sync') { const r = await sync(course, unit, topic, stages); console.log(`synced to content_packs; ${r.uploaded} review file(s) for the console${r.skipped.length ? `; skipped ${r.skipped.map((x) => `${x.name} (${x.why})`).join(', ')}` : ''}`); }
    } else if (cmd === 'approve-script') {
      const by = opt('--by');
      if (!by || /^[A-Z]{2,3}$/.test(by)) throw new Error('--by "<role>" is required (a role, never initials)');
      const file = join(v.spec, 'script.md');
      if (!existsSync(file)) throw new Error('no script.md yet');
      writeFileSync(join(v.spec, 'script.approval.json'), `${JSON.stringify({ by, at: new Date().toISOString(), sha256: sha(file) }, null, 2)}\n`);
      console.log(`script approved by ${by} (sha256 recorded; any later edit needs a new approval)`);
    } else { console.error('usage: pack.mjs status|sync|approve-script <course> <unit> <topic> [--by "<role>"]'); process.exit(2); }
  } catch (e) { console.error(`pack: ${e.message}`); process.exit(1); }
}
