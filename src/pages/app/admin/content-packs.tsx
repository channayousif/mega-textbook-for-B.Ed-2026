import React, { useCallback, useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import OwnerConsoleGuard from '@site/src/components/OwnerConsoleGuard';
import AppDashboardShell from '@site/src/components/AppDashboardShell';
import { PageHeader } from '@site/src/components/ui';
import { getSupabase } from '@site/src/lib/supabase';
import {
  STAGES, STATUS_LABEL, LINK_KEYS, driveFor, statusOf, progress, uploadPath, parseShorts,
  REVIEW_PREFIX, fileName, displayName, fileKind, cutsSummary, clock,
  GATE_OF_STAGE, gateKey, standingDecision, ownerWaiting, decisionLine,
  type Pack, type PackEvent, type StageDef, type StageStatus, type Candidate,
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


type Viewer = { urls: Record<string, string>; captions: Record<string, string> };

async function readText(path: string): Promise<string> {
  const db = await getSupabase(); if (!db) return '';
  const { data, error } = await db.storage.from(BUCKET).download(path);
  if (error || !data) throw new Error(error?.message ?? 'could not read the file');
  return data.text();
}

/** A JSON file the owner judges, in words where we know its shape. */
function JsonView({ name, value }: { name: string; value: unknown }): React.ReactElement {
  const v = (value ?? {}) as Record<string, unknown>;
  if (name === 'cuts.json') return <ul>{cutsSummary(v).map((l) => <li key={l}>{l}</li>)}</ul>;
  if (name === 'script.approval.json') return <p>Approved by <strong>{String(v.by)}</strong> on {String(v.at ?? '').slice(0, 10)}. Any later edit to the script needs a new approval.</p>;
  if (name === 'highlights.json') {
    const cs = (v.candidates ?? []) as Candidate[];
    return <div className="table-scroll" tabIndex={0} role="region" aria-label="Short candidates"><table>
      <thead><tr><th>Short</th><th>Time</th><th>Hook and text</th><th>Why</th><th>Approved</th></tr></thead>
      <tbody>{cs.map((c) => <tr key={c.id}><td>{c.id}</td><td>{clock(c.start)} to {clock(c.end)} ({Math.round(c.duration ?? c.end - c.start)} s)</td>
        <td><strong>{c.hook}</strong><br />{c.text}</td><td>{(c.reasons ?? []).join(', ')}{c.score != null ? ` (score ${c.score})` : ''}</td><td>{c.approved ? 'Yes' : 'No'}</td></tr>)}</tbody>
    </table></div>;
  }
  return <pre style={{ whiteSpace: 'pre-wrap', maxHeight: '28rem', overflow: 'auto' }}>{JSON.stringify(value, null, 2)}</pre>;
}

/** One file: images and stills inline, text and JSON readable on demand, PDFs opened in a new tab. */
function FileView({ path, viewer, open }: { path: string; viewer: Viewer; open: boolean }): React.ReactElement {
  const kind = fileKind(path);
  const name = displayName(path);
  const caption = viewer.captions[fileName(path)];
  const url = viewer.urls[path];
  const [text, setText] = useState<string | null>(null);
  const [err, setErr] = useState('');
  const load = () => { if (text === null && (kind === 'text' || kind === 'json')) readText(path).then(setText, (e: Error) => setErr(e.message)); };
  useEffect(() => { if (open) load(); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  if (kind === 'image') return <figure className="margin-bottom--md" style={{ maxWidth: '32rem' }}>
    {url ? <a href={url} target="_blank" rel="noreferrer"><img src={url} alt={caption ?? name} loading="lazy" style={{ width: '100%', border: '1px solid var(--ifm-color-emphasis-300)' }} /></a> : <code>{name}</code>}
    <figcaption><small>{caption ?? name}</small></figcaption></figure>;
  if (kind === 'pdf' || kind === 'other') return <p>{url ? <a href={url} target="_blank" rel="noreferrer">Open {name}</a> : <code>{name}</code>}{caption ? ` (${caption})` : ''}</p>;
  let body: React.ReactNode = err ? <p className="text--danger">{err}</p> : text === null ? <p>Loading...</p> : null;
  if (text !== null && !err) {
    if (kind === 'json') { let parsed: unknown = null; try { parsed = JSON.parse(text); } catch { parsed = text; } body = <JsonView name={name} value={parsed} />; }
    else body = <pre style={{ whiteSpace: 'pre-wrap', maxHeight: '36rem', overflow: 'auto', fontFamily: 'inherit' }}>{text}</pre>;
  }
  return <details className="margin-bottom--sm" open={open} onToggle={(e) => { if ((e.target as HTMLDetailsElement).open) load(); }}>
    <summary><code>{name}</code>{caption ? ` (${caption})` : ''}</summary>{body}</details>;
}

function StageFiles({ files, viewer, waiting }: { files: string[]; viewer: Viewer; waiting: boolean }): React.ReactElement | null {
  const shown = files.filter((f) => !f.endsWith(`${REVIEW_PREFIX}captions.json`));
  if (!shown.length) return <p><em>No files yet. They appear here after the crew runs <code>pack.mjs sync</code>.</em></p>;
  const review = shown.filter((f) => fileName(f).startsWith(REVIEW_PREFIX));
  const own = shown.filter((f) => !fileName(f).startsWith(REVIEW_PREFIX));
  const order = (f: string) => ['json', 'text', 'image', 'pdf', 'other'].indexOf(fileKind(f));
  const sorted = [...review].sort((a, b) => order(a) - order(b) || a.localeCompare(b));
  // Open what the owner must judge: the script, the cut points and the Short candidates.
  const auto = (f: string) => waiting && /review-(script\.md|cuts\.json|highlights\.json)$/.test(f);
  return <div className="margin-top--sm"><h4>What this stage made</h4>
    {sorted.map((f) => <FileView key={f} path={f} viewer={viewer} open={auto(f)} />)}
    {own.length > 0 && <><h4>Your uploads</h4>{own.map((f) => <FileView key={f} path={f} viewer={viewer} open={false} />)}</>}
  </div>;
}

type GateItem = { item_key: string; digest: string; details: { course: string; unit: number; topic: number; gate: 'script' | 'cuts' | 'shorts'; candidates?: Candidate[] } };
type GateDecisionRow = { id: string; item_key: string; action: string; note: string | null; status: string; result: string | null; digest: string; decided_at: string };
const GATE_WORDS = { script: 'the script', cuts: 'the cut points', shorts: 'the Shorts you tick' };

/** Stages still waiting for the owner: no standing decision, and no queued or applied decision on the live gate item. */
function stillWaiting(p: Pack, gates: GateItem[], decisions: GateDecisionRow[]): StageDef[] {
  return ownerWaiting(p, decisions).filter((s) => {
    const gate = GATE_OF_STAGE[s.key];
    const g = gate ? gates.find((x) => x.item_key === gateKey(gate, p)) : undefined;
    const d = g ? decisions.find((x) => x.item_key === g.item_key) : undefined;
    return !(g && d && d.digest === g.digest && ['queued', 'applied'].includes(d.status));
  });
}

/** A decision the owner already made: what it was, where the crew is with it, and a way to change it. */
function DecidedBox({ d, onChange }: { d: GateDecisionRow; onChange?: () => void }): React.ReactElement {
  return <div className={`alert ${d.action === 'approve' ? 'alert--success' : 'alert--info'} margin-vert--md`} role="status">
    <strong>{d.action === 'approve' ? 'Approved' : 'Changes requested'}</strong>{d.note ? `: ${d.note}` : ''}. {decisionLine(d)}
    {d.result && <><br /><small>Crew: {d.result}</small></>}
    {onChange && <><br /><button type="button" className="button button--link button--sm" onClick={onChange}>Change my decision</button></>}
  </div>;
}

/** The owner's decision on a waiting gate: recorded through the Decisions route, applied by the crew. */
function GateDecision({ item, decision, busy, onDecide }: {
  item: GateItem; decision: GateDecisionRow | undefined; busy: boolean;
  onDecide: (item: GateItem, action: 'approve' | 'reject', note: string, ids: string[]) => Promise<void>;
}): React.ReactElement {
  const g = item.details.gate;
  const [note, setNote] = useState('');
  const [ids, setIds] = useState<string[]>([]);
  const [changing, setChanging] = useState(false);
  const current = decision && decision.digest === item.digest ? decision : undefined;
  const standing = current && ['queued', 'applied'].includes(current.status) ? current : undefined;
  if (standing && !changing) return <DecidedBox d={standing} onChange={() => setChanging(true)} />;
  return <div className="alert alert--secondary margin-vert--md">
    <h4>Your decision</h4>
    {current && !standing && <p role="status"><strong>{current.status === 'refused' ? 'The crew could not apply your last decision' : 'Your last decision was withdrawn'}</strong>{current.result ? `: ${current.result}` : '.'} Decide again below.</p>}
    {standing && <p><small>You already decided. A new decision replaces it.</small></p>}
    {g === 'shorts' && <fieldset><legend>Shorts worth making</legend>
      {(item.details.candidates ?? []).map((c) => <label key={c.id} style={{ display: 'block' }}>
        <input type="checkbox" checked={ids.includes(c.id)} onChange={(e) => setIds(e.target.checked ? [...ids, c.id] : ids.filter((x) => x !== c.id))} />{' '}
        <strong>{c.id}</strong> ({clock(c.start)} to {clock(c.end)}) {c.hook}</label>)}
    </fieldset>}
    <div className="work-form">
      <label htmlFor={`gate-note-${item.item_key}`}>Note (needed to reject: what must change)
        <textarea id={`gate-note-${item.item_key}`} className="input" rows={2} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <button type="button" className="button button--primary button--sm margin-right--sm" disabled={busy || (g === 'shorts' && ids.length === 0)}
        onClick={() => void onDecide(item, 'approve', note, ids)}>Approve {GATE_WORDS[g]}</button>
      <button type="button" className="button button--secondary button--sm" disabled={busy || note.trim().length < 3}
        title={note.trim().length < 3 ? 'Write what must change first' : undefined}
        onClick={() => void onDecide(item, 'reject', note, [])}>Reject with this note</button>
    </div>
    <p><small>You decide on the version shown above. If the file changes before the crew applies your decision, the crew refuses it and asks again.</small></p>
  </div>;
}

/**
 * Shown when a stage waits for the owner but no decision is open on this page. Either the owner
 * already decided (here, or by a crew command, which this page cannot see) and a pack job has yet to
 * record it, or the crew has not listed the decision yet (owner, 2026-12-12: the old line promised
 * buttons that never came for a decision made by command).
 */
const NO_OPEN_DECISION = 'No decision is open here right now. If you already decided this stage, on this page or by a crew command, the next pack job records it; pack video jobs run one at a time, from 15:00 PKT. If you have not decided it, the buttons appear after the crew\'s next check (every 15 minutes).';

function StagePanel({ pack, stage, busy, onStatus, files, viewer, onUpload, gate, gateDecision, standing, onDecide }: {
  pack: Pack; stage: StageDef; busy: boolean; files: string[]; viewer: Viewer;
  gate?: GateItem; gateDecision?: GateDecisionRow; standing?: GateDecisionRow;
  onDecide: (item: GateItem, action: 'approve' | 'reject', note: string, ids: string[]) => Promise<void>;
  onStatus: (s: StageDef, status: StageStatus, note: string) => Promise<void>;
  onUpload: (s: StageDef, file: File) => Promise<void>;
}): React.ReactElement {
  const state = pack.stages?.[stage.key];
  const status = statusOf(pack, stage.key);
  const decided = Boolean(standing) || (gateDecision && gate && gateDecision.digest === gate.digest && ['queued', 'applied'].includes(gateDecision.status));
  const [note, setNote] = useState(state?.note ?? '');
  const [checked, setChecked] = useState<boolean[]>(stage.checklist.map(() => false));
  const [copied, setCopied] = useState(false);
  const drive = driveFor(stage, pack);
  const copy = async () => { try { await navigator.clipboard.writeText(drive); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); } };
  return <details className="work-panel" open={status === 'waiting-owner' || status === 'in-progress'} id={`stage-${stage.key}`}>
    <summary><strong>{stage.title}</strong> <span className={`badge ${status === 'done' ? 'badge--success' : status === 'waiting-owner' && !decided ? 'badge--warning' : status === 'skipped' ? 'badge--secondary' : 'badge--info'}`}>{status === 'waiting-owner' && decided ? 'Decided, crew working' : STATUS_LABEL[status]}</span>
      {state?.note && <span className="margin-left--sm">{state.note}</span>}</summary>
    <p>{stage.what} <em>Tool: {stage.tool}.</em></p>
    <StageFiles files={files} viewer={viewer} waiting={status === 'waiting-owner'} />
    {gate && <GateDecision item={gate} decision={gateDecision} busy={busy} onDecide={onDecide} />}
    {!gate && standing && <DecidedBox d={standing} />}
    {!gate && !standing && status === 'waiting-owner' && GATE_OF_STAGE[stage.key] && <p className="alert alert--info" role="status">{NO_OPEN_DECISION}</p>}
    <details className="margin-top--md"><summary>Manual controls (only when the crew cannot do this stage)</summary>
    <p><small>The crew sets these statuses from the pack files on every sync, so a manual change lasts only until then.</small></p>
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
    </div>
    </details>
  </details>;
}

function PackView({ pack, events, files, viewer, busy, onStatus, onLink, onWatermark, onUpload, gates, gateDecisions, onDecide }: {
  pack: Pack; events: PackEvent[]; files: string[]; viewer: Viewer; busy: boolean;
  gates: GateItem[]; gateDecisions: GateDecisionRow[];
  onDecide: (item: GateItem, action: 'approve' | 'reject', note: string, ids: string[]) => Promise<void>;
  onStatus: (s: StageDef, status: StageStatus, note: string) => Promise<void>;
  onLink: (key: string, value: unknown) => Promise<void>;
  onWatermark: (v: string) => Promise<void>;
  onUpload: (s: StageDef, file: File) => Promise<void>;
}): React.ReactElement {
  const pr = progress(pack);
  const [links, setLinks] = useState<Record<string, string>>(() => Object.fromEntries(LINK_KEYS.map((k) => {
    const v = pack.links?.[k]; return [k, Array.isArray(v) ? v.join('\n') : typeof v === 'string' ? v : ''];
  })));
  const gateFor = (key: string) => gates.find((g) => g.details.course === pack.course && g.details.unit === pack.unit && g.details.topic === pack.topic && g.details.gate === GATE_OF_STAGE[key]);
  const decisionFor = (g?: GateItem) => (g ? gateDecisions.find((d) => d.item_key === g.item_key) : undefined);
  const waiting = stillWaiting(pack, gates, gateDecisions);
  const decidedStages = STAGES.filter((s) => statusOf(pack, s.key) === 'waiting-owner' && !waiting.includes(s));
  return <section aria-labelledby="pack-title" id={`pack-${pack.course}-${pack.unit}-${pack.topic}`}>
    <h2 id="pack-title">{pack.course.toUpperCase()} {pack.unit}.{pack.topic} · {pack.title}</h2>
    <p><strong>{pr.done} of 12</strong> stages done or skipped{pr.next ? <>; next: <a style={{ textDecoration: 'underline' }} href={`#stage-${pr.next.key}`}>{pr.next.title}</a></> : '; pack complete'}.
      {waiting.length > 0 && <> <strong>{waiting.length}</strong> waiting for you.</>}</p>
    {waiting.map((s) => <div key={s.key} className="alert alert--warning margin-bottom--md" role="status">
      <strong>Waiting for you: {s.title}.</strong> {pack.stages?.[s.key]?.note} {gateFor(s.key) ? <><a href={`#stage-${s.key}`}>Check the files and decide</a> in the stage below.</> : <>{NO_OPEN_DECISION}</>}
    </div>)}
    {decidedStages.map((s) => { const d = standingDecision(pack, s.key, gateDecisions) ?? decisionFor(gateFor(s.key)); return d ? <div key={s.key} className="alert alert--info margin-bottom--md" role="status">
      <strong>{s.title}:</strong> {decisionLine(d)}</div> : null; })}
    {STAGES.map((s) => <StagePanel key={s.key} pack={pack} stage={s} busy={busy} onStatus={onStatus} onUpload={onUpload} viewer={viewer} gate={gateFor(s.key)} gateDecision={decisionFor(gateFor(s.key))} standing={standingDecision(pack, s.key, gateDecisions)} onDecide={onDecide}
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
  const [viewer, setViewer] = useState<Viewer>({ urls: {}, captions: {} });
  const [gates, setGates] = useState<GateItem[]>([]);
  const [gateDecisions, setGateDecisions] = useState<GateDecisionRow[]>([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    const db = await getSupabase(); if (!db) return;
    const { data, error: e } = await db.from('content_packs').select('*').order('updated_at', { ascending: false });
    if (e) { setError(e.message); return; }
    setPacks((data ?? []) as Pack[]); setLoaded(true);
    const [q, dec] = await Promise.all([
      db.from('owner_queue').select('item_key,digest,details').eq('kind', 'pack_gate'),
      db.from('owner_decisions').select('id,item_key,action,note,status,result,digest,decided_at').eq('kind', 'pack_gate').order('decided_at', { ascending: false }).limit(100),
    ]);
    setGates((q.data ?? []) as GateItem[]); setGateDecisions((dec.data ?? []) as GateDecisionRow[]);
    // Open the pack a Decisions link points at (#pack-<course>-<unit>-<topic>).
    const m = /^#pack-([a-z]{2,6}-\d{3})-(\d+)-(\d+)$/.exec(window.location.hash);
    const hit = m && (data ?? []).find((p: Pack) => p.course === m[1] && p.unit === Number(m[2]) && p.topic === Number(m[3]));
    if (hit) setSelected((cur) => cur ?? hit.id);
  }, []);
  const loadPack = useCallback(async (id: string) => {
    const db = await getSupabase(); if (!db) return;
    const [ev, ls] = await Promise.all([
      db.from('content_pack_events').select('*').eq('pack_id', id).order('at', { ascending: false }).limit(60),
      Promise.all(STAGES.map((s) => db.storage.from(BUCKET).list(`${id}/${s.key}`, { limit: 50 }))),
    ]);
    if (ev.error) setError(ev.error.message); else setEvents((ev.data ?? []) as PackEvent[]);
    const all = ls.flatMap((r, i) => (r.data ?? []).map((o) => `${id}/${STAGES[i].key}/${o.name}`));
    setFiles(all);
    const signable = all.filter((f) => ['image', 'pdf', 'other'].includes(fileKind(f)));
    const urls: Record<string, string> = {};
    if (signable.length) {
      const { data: signed } = await db.storage.from(BUCKET).createSignedUrls(signable, 3600);
      for (const x of signed ?? []) if (x.path && x.signedUrl) urls[x.path] = x.signedUrl;
    }
    let captions: Record<string, string> = {};
    const capPath = `${id}/intake/${REVIEW_PREFIX}captions.json`;
    if (all.includes(capPath)) { try { captions = JSON.parse(await readText(capPath)) as Record<string, string>; } catch { captions = {}; } }
    setViewer({ urls, captions });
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
    <PageHeader title="Content packs" icon="jobs" lead="One teaching pack per topic: a long-form lesson, Shorts cut from it, a slide deck, a mind map and an infographic. Each stage shows the files it made (script, cut points with stills, Short candidates, images), what to run and a checklist. Video work runs on the crew host and Gemini, never here." />
    {error && <div className="alert alert--danger" role="alert">{error}</div>}
    {notice && <div className="alert alert--success" role="status">{notice}</div>}
    {loaded && (() => {
      const queue = packs.flatMap((p) => stillWaiting(p, gates, gateDecisions).map((s) => ({ p, s })));
      return <div className="work-panel"><h2>Waiting for your decision</h2>
        {queue.length === 0 ? <p>Nothing waits for you. Decisions you made are with the crew.</p> : <ol>
          {queue.map(({ p, s }) => <li key={`${p.id}-${s.key}`}><strong>{p.course.toUpperCase()} {p.unit}.{p.topic}</strong> {p.title}: {s.title.replace(/^\d+\.\s*/, '')}{' '}
            <button type="button" className="button button--sm button--primary margin-left--sm" onClick={() => { setSelected(p.id); window.setTimeout(() => document.getElementById(`stage-${s.key}`)?.scrollIntoView({ behavior: 'smooth' }), 400); }}>Review and decide</button></li>)}
        </ol>}</div>;
    })()}
    {loaded && <div className="table-scroll" tabIndex={0} role="region" aria-label="Packs"><table>
      <thead><tr><th>Topic</th><th>Progress</th><th>Next</th><th /></tr></thead>
      <tbody>{packs.length === 0 && <tr><td colSpan={4}>No packs yet. Start one below, or run <code>pack.mjs sync</code> on the crew host.</td></tr>}
        {packs.map((p) => { const pr = progress(p); const w = stillWaiting(p, gates, gateDecisions).length; const decided = pr.waiting - w; return <tr key={p.id}>
          <td>{p.course.toUpperCase()} {p.unit}.{p.topic} · {p.title}</td><td>{pr.done}/12{w ? ` · ${w} waiting for you` : ''}{decided > 0 ? ` · ${decided} decided, crew working` : ''}</td>
          <td>{pr.next?.title ?? 'Complete'}</td>
          <td><button type="button" className="button button--sm button--secondary" onClick={() => setSelected(p.id)} aria-pressed={selected === p.id}>Open</button></td>
        </tr>; })}</tbody>
    </table></div>}
    {pack && <PackView key={pack.id} pack={pack} events={events} files={files} viewer={viewer} busy={busy} gates={gates} gateDecisions={gateDecisions}
      onDecide={async (item, action, note, ids) => { await run(action === 'approve' ? 'Approval recorded: the crew picks it up within a few minutes' : 'Rejection recorded: the crew revises it with your note',
        async () => (await getSupabase())!.rpc('record_owner_decision', { p_item_key: item.item_key, p_action: action, p_note: note.trim() || null, p_payload: item.details.gate === 'shorts' && action === 'approve' ? { approve: ids } : {} })); }}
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
