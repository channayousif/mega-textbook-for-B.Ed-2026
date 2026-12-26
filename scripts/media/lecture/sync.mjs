#!/usr/bin/env node
/**
 * Lecture Studio sync (Feature 041): git files to the admin page, the owner's decisions and notes back.
 *
 *   node scripts/media/lecture/sync.mjs push    <key> [--dry-run]       script and titles to the page
 *   node scripts/media/lecture/sync.mjs pull    <key>                   print open notes; write script.approval.json
 *   node scripts/media/lecture/sync.mjs preview <key> <file.mp4> --round <n>   upload a small preview
 *   node scripts/media/lecture/sync.mjs checks  <key>                   what the edit engine found in the recording
 *   node scripts/media/lecture/sync.mjs reply   <note-id> "<what was done>"    close a note
 *   node scripts/media/lecture/sync.mjs clear   <key>                   delete the preview file, once approved
 *
 * Service role only, run on the host. The approval file is written only from the owner's own decision
 * on the page, for exactly the version on disk. Nothing here can publish a video.
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { place } from './edit.mjs';
import { check, load } from './script.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const BUCKET = 'lecture-previews';
const MAX_BYTES = 80 * 1024 * 1024;

/** The row for the page. Never sends `state`, `takes` or `position`: those belong to the owner. */
export const rowOf = ({ script, sha256 }) => ({
  key: script.key, title_ur: script.title_ur, title_en: script.title_en, script_sha: sha256,
  script: { key: script.key, objective_id: script.objective_id, pace_wpm: script.pace_wpm, sections: script.sections },
});

/** The approval to keep in git, or null when the newest decision is not an approval of this version. */
export function approvalFrom(decisions, sha256) {
  const newest = decisions.filter((d) => d.gate === 'script' && d.digest === sha256).sort((a, b) => b.at.localeCompare(a.at))[0];
  return newest?.action === 'approve' ? { sha256, by: 'owner', at: newest.at, decision: newest.id } : null;
}

/** What the presenter should know about the recording: files received, problems, lines to say again. */
export const checksFrom = (ingest, cut, at) => ({
  received: ingest.files.map((f) => f.name), problems: ingest.files.flatMap((f) => f.problems), retake_lines: cut?.retake_lines ?? [], ...(cut ? { at } : {}),
});

/** A test video, or one made before the last edit, never reaches the owner as a preview. */
export function previewProblem(render, sha) {
  if (render?.sample) return 'this is a test video, not a preview';
  return render && render.preview_sha256 !== sha ? 'this file is not the last render; run edit.mjs render first' : null;
}

function client() {
  const env = Object.fromEntries(readFileSync(join(ROOT, '.env.local'), 'utf8').split('\n').map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].replace(/^"|"$/g, '')]));
  const url = env.DOCUSAURUS_SUPABASE_URL; const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('.env.local needs DOCUSAURUS_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  return async (method, path, body, headers = {}) => {
    const raw = Buffer.isBuffer(body);
    const res = await fetch(`${url}${path}`, { method, headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': raw ? 'video/mp4' : 'application/json', Prefer: 'return=representation', ...headers }, body: raw || body === undefined ? body : JSON.stringify(body) });
    const text = await res.text();
    if (!res.ok) throw new Error(`${method} ${path.split('?')[0]}: HTTP ${res.status} ${text.slice(0, 200)}`);
    return text ? JSON.parse(text) : null;
  };
}
async function find(api, key) {
  const [row] = await api('GET', `/rest/v1/lectures?key=eq.${key}&select=*`);
  if (!row) throw new Error(`${key} is not on the page yet; run push first`);
  return row;
}
const log = (api, id, action, detail) => api('POST', '/rest/v1/lecture_events', { lecture_id: id, action, detail });

async function main([cmd, key, ...rest]) {
  if (cmd === 'reply') {
    if (!/^[0-9a-f-]{36}$/.test(key ?? '') || !rest[0]) throw new Error('usage: sync.mjs reply <note-id> "<what was done>"');
    const done = await client()('PATCH', `/rest/v1/lecture_notes?id=eq.${key}`, { resolved_at: new Date().toISOString(), reply: rest[0] });
    console.log(done.length ? 'closed' : 'no such note'); return;
  }
  const l = load(key);
  if (cmd === 'push') {
    const problems = check(l.script, l.page);
    if (problems.length) throw new Error(`the script is not ready:\n  - ${problems.join('\n  - ')}`);
    if (rest.includes('--dry-run')) { console.log(JSON.stringify({ ...rowOf(l), script: '(script)' }, null, 2)); return; }
    const api = client();
    const [had] = await api('GET', `/rest/v1/lectures?key=eq.${key}&select=id,script_sha`);
    const row = rowOf(l);
    let id = had?.id;
    if (had) await api('PATCH', `/rest/v1/lectures?id=eq.${id}`, row);
    else {
      const [last] = await api('GET', '/rest/v1/lectures?select=position&order=position.desc&limit=1');
      [{ id }] = await api('POST', '/rest/v1/lectures', { ...row, position: (last?.position ?? 0) + 10 });
    }
    if (had?.script_sha !== l.sha256) await log(api, id, 'script-pushed', { digest: l.sha256 });
    console.log(`${key} is on the page (${l.sha256.slice(0, 12)})`);
  } else if (cmd === 'pull') {
    const api = client(); const row = await find(api, key);
    const [notes, decisions] = await Promise.all([
      api('GET', `/rest/v1/lecture_notes?lecture_id=eq.${row.id}&resolved_at=is.null&order=at`), api('GET', `/rest/v1/lecture_decisions?lecture_id=eq.${row.id}&order=at.desc`)]);
    const approval = approvalFrom(decisions, l.sha256);
    if (approval) writeFileSync(join(dirname(l.file), 'script.approval.json'), `${JSON.stringify(approval, null, 2)}\n`);
    console.log(JSON.stringify({ key, script_approved: !!approval, latest: decisions.slice(0, 3).map((d) => ({ gate: d.gate, action: d.action, note: d.note, this_version: [l.sha256, row.preview?.sha].includes(d.digest) })),
      notes: notes.map((n) => ({ id: n.id, kind: n.kind, ref: n.ref, body: n.body })), takes: row.takes }, null, 2));
  } else if (cmd === 'checks') {
    const ingest = join(place(key).work, 'ingest.json'); const file = join(dirname(l.file), 'edit.json');
    if (!existsSync(ingest)) throw new Error('nothing received yet; run edit.mjs ingest first');
    const cut = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null;
    if (cut?.sample) throw new Error('the cut list is from a test run');
    const checks = checksFrom(JSON.parse(readFileSync(ingest, 'utf8')), cut?.script_sha256 === l.sha256 ? cut : null, new Date().toISOString());
    const api = client(); const row = await find(api, key);
    await api('PATCH', `/rest/v1/lectures?id=eq.${row.id}`, { checks });
    await log(api, row.id, 'recording-checked', { retake_lines: checks.retake_lines, problems: checks.problems.length });
    console.log(`${key}: ${checks.received.length} file(s), ${checks.problems.length} problem(s), ${checks.retake_lines.length} line(s) to repeat`);
  } else if (cmd === 'preview') {
    const file = rest[0]; const round = Number(rest[rest.indexOf('--round') + 1]);
    if (!file || !rest.includes('--round') || !(round >= 1)) throw new Error('usage: sync.mjs preview <key> <file.mp4> --round <n>');
    if (statSync(file).size > MAX_BYTES) throw new Error('the preview is over 80 MB; make a smaller copy');
    const body = readFileSync(file); const sha = createHash('sha256').update(body).digest('hex');
    const made = join(place(key).out, 'render.json'); const wrong = previewProblem(existsSync(made) ? JSON.parse(readFileSync(made, 'utf8')) : null, sha);
    if (wrong) throw new Error(wrong);
    const duration = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' }));
    const api = client(); const row = await find(api, key); const path = `${row.id}/${sha}.mp4`;
    await api('POST', `/storage/v1/object/${BUCKET}/${path}`, body, { 'x-upsert': 'true' });
    await api('PATCH', `/rest/v1/lectures?id=eq.${row.id}`, { preview: { path, sha, round, duration_s: Math.round(duration), at: new Date().toISOString() } });
    if (row.preview?.path && row.preview.path !== path) await api('DELETE', `/storage/v1/object/${BUCKET}`, { prefixes: [row.preview.path] });
    await log(api, row.id, 'preview-uploaded', { digest: sha, round });
    console.log(`preview round ${round} is on the page`);
  } else if (cmd === 'clear') {
    const api = client(); const row = await find(api, key);
    if (!row.preview?.path) { console.log('no preview file'); return; }
    const [newest] = await api('GET', `/rest/v1/lecture_decisions?lecture_id=eq.${row.id}&gate=eq.preview&digest=eq.${row.preview.sha}&order=at.desc&limit=1`);
    if (newest?.action !== 'approve') throw new Error('the preview is not approved, so its file stays');
    await api('DELETE', `/storage/v1/object/${BUCKET}`, { prefixes: [row.preview.path] });
    await api('PATCH', `/rest/v1/lectures?id=eq.${row.id}`, { preview: { ...row.preview, path: null } });
    console.log('preview file deleted');
  } else throw new Error('usage: sync.mjs push|pull|checks|preview|clear <key> | reply <note-id> "<text>"');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exitCode = 1; });
