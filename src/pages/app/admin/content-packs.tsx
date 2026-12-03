import React, { useCallback, useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import OwnerConsoleGuard from '@site/src/components/OwnerConsoleGuard';
import AppDashboardShell from '@site/src/components/AppDashboardShell';
import { PageHeader } from '@site/src/components/ui';
import { getSupabase } from '@site/src/lib/supabase';
import {
  STAGES, STATUS_LABEL, LINK_KEYS, driveFor, statusOf, progress, uploadPath, parseShorts,
  type Pack, type PackEvent, type StageDef, type StageStatus,
} from '@site/src/lib/contentPacks';

// Content Pack console (Feature 038, ADR-0040): one teaching pack per topic, twelve stages. Reads
// content_packs / content_pack_events; writes only through the admin RPCs of migration 0060. The crew
// syncs file-derived statuses with `node scripts/media/pack/pack.mjs sync`; heavy work never runs here.

const BUCKET = 'content-pack-uploads';
const STATUSES: StageStatus[] = ['todo', 'in-progress', 'waiting-owner', 'done', 'skipped'];

function NewPack({ busy, onCreate }: { busy: boolean; onCreate: (f: { course: string; unit: string; topic: string; track: string; title: string }) => void }): React.ReactElement {
  const [f, setF] = useState({ course: '', unit: '', topic: '', track: 'bed', title: '' });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  return <form className="work-panel" onSubmit={(e) => { e.preventDefault(); onCreate(f); }}>
    <h2>Start a pack</h2>
    <div className="work-form">
      <label htmlFor="np-course">Course <input id="np-course" className="input" placeholder="efmp-301" value={f.course} onChange={set('course')} required /></label>
      <label htmlFor="np-unit">Unit <input id="np-unit" className="input" inputMode="numeric" value={f.unit} onChange={set('unit')} required /></label>
      <label htmlFor="np-topic">Topic <input id="np-topic" className="input" inputMode="numeric" value={f.topic} onChange={set('topic')} required /></label>
      <label htmlFor="np-track">Track <select id="np-track" className="input" value={f.track} onChange={set('track')}><option value="bed">B.Ed</option><option value="licence">Teaching licence</option></select></label>
      <label htmlFor="np-title">Topic title <input id="np-title" className="input" value={f.title} onChange={set('title')} required /></label>
      <button className="button button--primary button--sm" type="submit" disabled={busy}>Start pack</button>
    </div>
  </form>;
}

function StagePanel({ pack, stage, busy, onStatus, files, onUpload }: {
  pack: Pack; stage: StageDef; busy: boolean; files: string[];
  onStatus: (s: StageDef, status: StageStatus, note: string) => Promise<void>;
  onUpload: (s: StageDef, file: File) => Promise<void>;
}): React.ReactElement {
  const state = pack.stages?.[stage.key];
  const status = statusOf(pack, stage.key);
  const [note, setNote] = useState(state?.note ?? '');
  const [checked, setChecked] = useState<boolean[]>(stage.checklist.map(() => false));
  const [copied, setCopied] = useState(false);
  const drive = driveFor(stage, pack);
  const copy = async () => { try { await navigator.clipboard.writeText(drive); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); } };
  return <details className="work-panel" open={status === 'waiting-owner' || status === 'in-progress'} id={`stage-${stage.key}`}>
    <summary><strong>{stage.title}</strong> <span className={`badge ${status === 'done' ? 'badge--success' : status === 'waiting-owner' ? 'badge--warning' : status === 'skipped' ? 'badge--secondary' : 'badge--info'}`}>{STATUS_LABEL[status]}</span>
      {state?.note && <span className="margin-left--sm">{state.note}</span>}</summary>
    <p>{stage.what} <em>Tool: {stage.tool}.</em></p>
    <p><code>{drive}</code> <button type="button" className="button button--sm button--link" onClick={() => void copy()}>{copied ? 'Copied' : 'Copy'}</button></p>
    <fieldset><legend>Checklist</legend>
      {stage.checklist.map((c, i) => <label key={c} className="margin-right--md" style={{ display: 'block' }}>
        <input type="checkbox" checked={checked[i]} onChange={(e) => setChecked(checked.map((v, j) => (j === i ? e.target.checked : v)))} /> {c}
      </label>)}
    </fieldset>
    <div className="work-form">
      <label htmlFor={`note-${stage.key}`}>Note <input id={`note-${stage.key}`} className="input" maxLength={2000} value={note} onChange={(e) => setNote(e.target.value)} placeholder={status === 'skipped' ? 'Why is this stage skipped?' : 'Optional'} /></label>
      {STATUSES.filter((s) => s !== status).map((s) => <button key={s} type="button" disabled={busy || (s === 'done' && !checked.every(Boolean))}
        title={s === 'done' && !checked.every(Boolean) ? 'Tick the checklist first' : undefined}
        className={`button button--sm margin-right--sm ${s === 'done' ? 'button--primary' : 'button--secondary'}`} onClick={() => void onStatus(stage, s, note)}>
        Mark {STATUS_LABEL[s].toLowerCase()}</button>)}
    </div>
    <div className="work-form">
      <label htmlFor={`file-${stage.key}`}>Upload a working file (images, PDF, slides, subtitles; no video)
        <input id={`file-${stage.key}`} type="file" accept="image/*,.pdf,.pptx,.srt,.vtt,.txt,.csv,.md,.json" disabled={busy}
          onChange={(e) => { const f = e.target.files?.[0]; if (f) void onUpload(stage, f); e.target.value = ''; }} /></label>
      {files.length > 0 && <ul>{files.map((f) => <li key={f}><code>{f.split('/').slice(2).join('/')}</code></li>)}</ul>}
    </div>
  </details>;
}

function PackView({ pack, events, files, busy, onStatus, onLink, onWatermark, onUpload }: {
  pack: Pack; events: PackEvent[]; files: string[]; busy: boolean;
  onStatus: (s: StageDef, status: StageStatus, note: string) => Promise<void>;
  onLink: (key: string, value: unknown) => Promise<void>;
  onWatermark: (v: string) => Promise<void>;
  onUpload: (s: StageDef, file: File) => Promise<void>;
}): React.ReactElement {
  const pr = progress(pack);
  const [links, setLinks] = useState<Record<string, string>>(() => Object.fromEntries(LINK_KEYS.map((k) => {
    const v = pack.links?.[k]; return [k, Array.isArray(v) ? v.join('\n') : typeof v === 'string' ? v : ''];
  })));
  return <section aria-labelledby="pack-title">
    <h2 id="pack-title">{pack.course.toUpperCase()} {pack.unit}.{pack.topic} · {pack.title}</h2>
    <p><strong>{pr.done} of 12</strong> stages done or skipped{pr.next ? <>; next: <a href={`#stage-${pr.next.key}`}>{pr.next.title}</a></> : '; pack complete'}.
      {pr.waiting > 0 && <> <strong>{pr.waiting}</strong> waiting for you.</>}</p>
    {STAGES.map((s) => <StagePanel key={s.key} pack={pack} stage={s} busy={busy} onStatus={onStatus} onUpload={onUpload}
      files={files.filter((f) => f.split('/')[1] === s.key)} />)}
    <div className="work-panel"><h3>Links</h3>
      <div className="work-form">
        {LINK_KEYS.map((k) => <label key={k} htmlFor={`link-${k}`}>{k === 'shorts' ? 'Shorts (one https link per line)' : k === 'playlist' ? 'Playlist id' : `${k} (https)`}
          {k === 'shorts'
            ? <textarea id={`link-${k}`} className="input" rows={3} value={links[k]} onChange={(e) => setLinks({ ...links, [k]: e.target.value })} />
            : <input id={`link-${k}`} className="input" value={links[k]} onChange={(e) => setLinks({ ...links, [k]: e.target.value })} />}
          <button type="button" className="button button--sm button--secondary margin-left--sm" disabled={busy}
            onClick={() => void onLink(k, links[k].trim() ? (k === 'shorts' ? parseShorts(links[k]) : links[k].trim()) : null)}>Save</button>
        </label>)}
      </div>
      <h3>Flow watermark</h3>
      <p>Record how visible watermarks were handled: only the official setting or regenerating is allowed.</p>
      <select className="input" aria-label="Flow watermark status" value={pack.watermark_toggle ?? ''} disabled={busy} onChange={(e) => e.target.value && void onWatermark(e.target.value)}>
        <option value="">Not recorded</option><option value="off-official">Turned off with the official setting</option>
        <option value="not-available">Setting not available on this plan</option><option value="regenerated">Regenerated on a plan without it</option>
      </select>
    </div>
    {events.length > 0 && <div className="work-panel"><h3>History</h3>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Pack history"><table>
        <thead><tr><th>When</th><th>Stage</th><th>Change</th></tr></thead>
        <tbody>{events.slice(0, 30).map((e) => <tr key={e.id}><td>{new Date(e.at).toLocaleString()}</td><td>{e.stage ?? '-'}</td>
          <td>{e.action}{e.detail && Object.keys(e.detail).length ? `: ${Object.entries(e.detail).map(([k, v]) => `${k} ${typeof v === 'string' ? v : JSON.stringify(v)}`).join(', ')}` : ''}</td></tr>)}</tbody>
      </table></div></div>}
  </section>;
}

function ContentPacks(): React.ReactElement {
  const [packs, setPacks] = useState<Pack[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [events, setEvents] = useState<PackEvent[]>([]);
  const [files, setFiles] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    const db = await getSupabase(); if (!db) return;
    const { data, error: e } = await db.from('content_packs').select('*').order('updated_at', { ascending: false });
    if (e) { setError(e.message); return; }
    setPacks((data ?? []) as Pack[]); setLoaded(true);
  }, []);
  const loadPack = useCallback(async (id: string) => {
    const db = await getSupabase(); if (!db) return;
    const [ev, ls] = await Promise.all([
      db.from('content_pack_events').select('*').eq('pack_id', id).order('at', { ascending: false }).limit(60),
      Promise.all(STAGES.map((s) => db.storage.from(BUCKET).list(`${id}/${s.key}`, { limit: 50 }))),
    ]);
    if (ev.error) setError(ev.error.message); else setEvents((ev.data ?? []) as PackEvent[]);
    setFiles(ls.flatMap((r, i) => (r.data ?? []).map((o) => `${id}/${STAGES[i].key}/${o.name}`)));
  }, []);
  useEffect(() => { void load(); }, [load]);
  useEffect(() => { if (selected) void loadPack(selected); }, [selected, loadPack]);

  const run = async (label: string, fn: () => Promise<{ error: { message: string } | null }>) => {
    setBusy(true); setError(''); setNotice('');
    const { error: e } = await fn();
    setBusy(false);
    if (e) { setError(e.message); return false; }
    setNotice(label); await load(); if (selected) await loadPack(selected);
    return true;
  };
  const pack = packs.find((p) => p.id === selected) ?? null;

  return <div className="app-page-body"><p><Link to="/app/admin/">Admin dashboard</Link></p>
    <PageHeader title="Content packs" icon="jobs" lead="One teaching pack per topic: a long-form lesson, Shorts cut from it, a slide deck, a mind map and an infographic. Each stage shows what to run, a checklist and a place for working files. Video work runs on the crew host and Gemini, never here." />
    {error && <div className="alert alert--danger" role="alert">{error}</div>}
    {notice && <div className="alert alert--success" role="status">{notice}</div>}
    {loaded && <div className="table-scroll" tabIndex={0} role="region" aria-label="Packs"><table>
      <thead><tr><th>Topic</th><th>Progress</th><th>Next</th><th /></tr></thead>
      <tbody>{packs.length === 0 && <tr><td colSpan={4}>No packs yet. Start one below, or run <code>pack.mjs sync</code> on the crew host.</td></tr>}
        {packs.map((p) => { const pr = progress(p); return <tr key={p.id}>
          <td>{p.course.toUpperCase()} {p.unit}.{p.topic} · {p.title}</td><td>{pr.done}/12{pr.waiting ? ` · ${pr.waiting} waiting for you` : ''}</td>
          <td>{pr.next?.title ?? 'Complete'}</td>
          <td><button type="button" className="button button--sm button--secondary" onClick={() => setSelected(p.id)} aria-pressed={selected === p.id}>Open</button></td>
        </tr>; })}</tbody>
    </table></div>}
    {pack && <PackView pack={pack} events={events} files={files} busy={busy}
      onStatus={async (s, status, note) => { await run(`${s.title}: ${STATUS_LABEL[status]}`, async () => (await getSupabase())!.rpc('set_content_pack_stage', { p_pack: pack.id, p_stage: s.key, p_status: status, p_note: note.trim() || null })); }}
      onLink={async (key, value) => { await run(`Saved ${key}`, async () => (await getSupabase())!.rpc('set_content_pack_link', { p_pack: pack.id, p_key: key, p_value: value })); }}
      onWatermark={async (v) => { await run('Watermark status recorded', async () => (await getSupabase())!.rpc('set_content_pack_watermark', { p_pack: pack.id, p_value: v })); }}
      onUpload={async (s, file) => {
        if (/^video\//.test(file.type)) { setError('Video files stay on the crew host and YouTube, not here.'); return; }
        await run(`Uploaded ${file.name}`, async () => { const db = (await getSupabase())!; const { error: e } = await db.storage.from(BUCKET).upload(uploadPath(pack.id, s.key, file.name), file, { contentType: file.type || undefined }); return { error: e }; });
      }} />}
    <NewPack busy={busy} onCreate={(f) => { void run(`Started ${f.course} ${f.unit}.${f.topic}`, async () => (await getSupabase())!.rpc('create_content_pack', {
      p_course: f.course.trim().toLowerCase(), p_unit: Number(f.unit), p_topic: Number(f.topic), p_track: f.track, p_title: f.title.trim() })); }} />
  </div>;
}

export default function AdminContentPacksPage(): React.ReactElement {
  return <Layout title="Content packs">
    <AppDashboardShell><OwnerConsoleGuard><ContentPacks /></OwnerConsoleGuard></AppDashboardShell>
  </Layout>;
}
