import React, { useCallback, useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import OwnerConsoleGuard from '@site/src/components/OwnerConsoleGuard';
import AppDashboardShell from '@site/src/components/AppDashboardShell';
import { PageHeader } from '@site/src/components/ui';
import { getSupabase } from '@site/src/lib/supabase';
import {
  ACTION_LABEL, STALE_MINUTES, LOG_PAGE, actionReady, approvedWeek, commandPreview, filterLog, groupCards, itemComments, kindLabel, logPage, minutesSince, noteFor, optionText, payloadFor, decidedElsewhere, planDay, splitGroups, planTime, statusText, weekCards, weekMark, weekPayload,
  type Action, type Card, type DecisionRow, type QueueItem, type Remake, type SceneComment,
} from '@site/src/lib/ownerDecisions';
import { whereIs, type Decision as LectureDecision, type Lecture } from '@site/src/lib/lectureStudio';

type Form = { note: string; except: string[]; answer: string; scenes: Record<number, string>; items: Record<string, string> };
const emptyForm = (): Form => ({ note: '', except: [], answer: '', scenes: {}, items: {} });

// Underlined so a link inside crew-written text is not told apart by colour alone (axe link-in-text-block).
function ExtLink({ href, children }: { href: string; children: React.ReactNode }): React.ReactElement {
  return <a href={href} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>{children}</a>;
}

/**
 * The scenes of a teaser, each with a comment box under it while a decision can be taken. Stacked
 * blocks, not a table: on a phone a table cut off the spoken line and the comment boxes.
 */
function SceneList({ item, form, setForm, canComment }: { item: QueueItem; form: Form; setForm: (f: Form) => void; canComment: boolean }): React.ReactElement | null {
  const d = item.details;
  const locale = d.locale === 'en' ? 'en' : 'ur';
  if (!d.shots?.length) return null;
  return <ol style={{ listStyle: 'none', padding: 0 }} aria-label="Scenes">{d.shots.map((s: any) => <li key={s.n} className="margin-bottom--md" style={{ borderTop: '1px solid var(--ifm-color-emphasis-300)', paddingTop: '0.5rem' }}>
    <strong>Shot {s.n} {s.beat}</strong>
    <div>What we see: {s.visual}</div>
    <div>Spoken line ({locale}):</div>
    <p className="margin-bottom--sm" dir={locale === 'ur' ? 'rtl' : 'ltr'} lang={locale}>{s.line}</p>
    {canComment && <label style={{ display: 'block' }}>Comment on shot {s.n}
      <textarea className="input" style={{ display: 'block', width: '100%' }} rows={2} maxLength={300} dir="auto" value={form.scenes[s.n] ?? ''}
        onChange={(e) => setForm({ ...form, scenes: { ...form.scenes, [s.n]: e.target.value } })} /></label>}
  </li>)}</ol>;
}

/** The scene or item comments stored with a decision. */
function SceneNotes({ payload }: { payload?: { scenes?: SceneComment[]; remakes?: Remake[] } }): React.ReactElement | null {
  const lines = [...(payload?.scenes ?? []).map((s) => [`Shot ${s.n}`, s.comment]), ...(payload?.remakes ?? []).map((r) => [r.key, r.comment])];
  if (!lines.length) return null;
  return <ul>{lines.map(([label, comment]) => <li key={label} dir="auto">{label}: {comment}</li>)}</ul>;
}

/** The finished videos of a pack, played from private links that end after two hours. */
function PackVideos({ videos }: { videos: { label: string; path: string }[] }): React.ReactElement {
  const [urls, setUrls] = useState<Record<string, string> | null>(null);
  const [error, setError] = useState('');
  async function open(): Promise<void> {
    setError('');
    const db = await getSupabase(); if (!db) return;
    const { data, error: e } = await db.storage.from('lecture-previews').createSignedUrls(videos.map((v) => v.path), 7200);
    if (e || !data) { setError(e?.message ?? 'The videos could not be opened.'); return; }
    setUrls(Object.fromEntries(data.filter((d) => d.signedUrl).map((d) => [d.path ?? '', d.signedUrl])));
  }
  if (!urls) return <p><button className="button button--sm button--primary" onClick={() => void open()}>Show the lesson and {videos.length - 1} Short{videos.length === 2 ? '' : 's'}</button>{error && <span role="alert"> {error}</span>}</p>;
  return <>{videos.map((v) => <div key={v.path} className="margin-bottom--md"><strong>{v.label}</strong>
    {urls[v.path] ? <video src={urls[v.path]} controls playsInline preload="none" aria-label={v.label} style={{ display: 'block', width: '100%', maxWidth: v.label === 'Lesson' ? 720 : 300, minHeight: 160, background: '#000' }} /> : <p>This video is not ready.</p>}</div>)}</>;
}

/** What the owner needs to see to decide, per kind. */
function Details({ item, form, setForm, canComment }: { item: QueueItem; form: Form; setForm: (f: Form) => void; canComment: boolean }): React.ReactElement | null {
  const d = item.details;
  if (item.kind === 'teaser_script') return <>
    <p className="margin-bottom--sm">Recipe {d.recipe ?? 'unknown'}; QG0 {d.qg0 ?? 'not run'}.</p>
    <SceneList item={item} form={form} setForm={setForm} canComment={canComment} />
    {d.sources?.length > 0 && <p>Sources: {d.sources.map((s: string) => <code key={s}>{s}</code>).reduce((a: React.ReactNode[], c: React.ReactNode, i: number) => (i ? [...a, ', ', c] : [c]), [])}</p>}
  </>;
  if (item.kind === 'short') return <>
    {d.texts ? <dl>{d.texts.map((t: any) => <React.Fragment key={t.label}><dt>{t.label}</dt><dd dir="auto" style={{ whiteSpace: 'pre-wrap' }}>{t.text}</dd></React.Fragment>)}</dl> : d.notes?.length > 0 ? <><p><strong>Review notes</strong></p><ul>{d.notes.map((n: string, i: number) => <li key={i}>{n}</li>)}</ul></> : <p>No review notes.</p>}
    {d.qa1 && <p>QG1: {d.qa1}</p>}
    <SceneList item={item} form={form} setForm={setForm} canComment={canComment} />
  </>;
  if (item.kind === 'studio_unit' || item.kind === 'studio_progress') {
    return <>
      <ul style={{ listStyle: 'none', padding: 0 }} aria-label="Items">{(d.items ?? []).map((it: any) => <li key={it.key} className="margin-bottom--md" style={{ borderTop: '1px solid var(--ifm-color-emphasis-300)', paddingTop: '0.5rem' }}>
        <strong>{it.title}</strong> <code>{it.key}</code> {it.kind} {it.locale}
        <div>{it.url ? <ExtLink href={it.url}>Open on YouTube</ExtLink> : 'no link'}</div>
        {it.qa2 && <div>Check notes: {it.qa2}{it.urdu_flag ? ` (${it.urdu_flag})` : ''}</div>}
        {it.asked && <div className="alert alert--info margin-bottom--sm" dir="auto">Remake requested: {it.asked}</div>}
        {canComment && item.kind === 'studio_unit' && <label style={{ display: 'block' }}>
          <input type="checkbox" aria-label={`Keep ${it.key} private`} checked={form.except.includes(it.key)}
            onChange={(e) => setForm({ ...form, except: e.target.checked ? [...form.except, it.key] : form.except.filter((k) => k !== it.key) })} /> Keep private</label>}
        {canComment && <label style={{ display: 'block' }}>Comment on {it.key} (asks for a remake)
          <textarea className="input" style={{ display: 'block', width: '100%' }} rows={2} maxLength={500} dir="auto" value={form.items[it.key] ?? ''}
            onChange={(e) => setForm({ ...form, items: { ...form.items, [it.key]: e.target.value } })} /></label>}
      </li>)}</ul>
      {item.kind === 'studio_progress' && d.making?.length > 0 && <p>Still being made: {d.making.map((m: any) => `${m.key} (${m.state})`).join(', ')}.</p>}
    </>;
  }
  if (item.kind === 'social_post') return <>
    {d.headline && <p><strong>{d.headline}</strong></p>}
    <ul>{(d.highlights ?? []).map((h: any, i: number) => <li key={i}>{h.en}{h.link && <> (<ExtLink href={h.link}>page</ExtLink>)</>}<br /><span dir="rtl" lang="ur">{h.ur}</span></li>)}</ul>
  </>;
  if (item.kind === 'crosspost' && d.drafts) return <ul>{d.drafts.map((x: any) => <li key={x.youtube_id}><ExtLink href={`https://youtu.be/${x.youtube_id}`}>{x.title}</ExtLink></li>)}</ul>;
  if (item.kind === 'crosspost') return <>
    <p>{d.kind === 'short' ? 'Short' : 'Lesson'} ({d.course}, {d.locale === 'ur' ? 'Urdu' : 'English'}) for: <strong>{(d.platforms ?? []).join(', ')}</strong>. TikTok saves a draft in the app for you to post.</p>
    <details><summary>Caption</summary><pre style={{ whiteSpace: 'pre-wrap' }} dir="auto">{d.caption}</pre></details>
  </>;
  if (item.kind === 'crew_question') return <>
    {d.files?.length > 0 && <p>Protected files: {d.files.map((f: string) => <code key={f}>{f} </code>)}</p>}
    {d.what && <p>This is about: {d.what}.</p>}
    {canComment && d.options?.length > 0 && <fieldset><legend>Your answer</legend>
      {(d.options ?? []).map((o: string) => <label key={o} style={{ display: 'block' }}>
        <input type="radio" name={`answer-${item.item_key}`} id={`answer-${item.item_key}-${o}`} checked={form.answer === o} onChange={() => setForm({ ...form, answer: o })} /> {optionText(o)}
      </label>)}
    </fieldset>}
  </>;
  if (item.kind === 'external') return (d.lines ?? []).length > 0 ? <ul>{d.lines.map((l: string, i: number) => <li key={i} dir="auto">{l}</li>)}</ul> : null;
  if (item.kind === 'pack_gate' && item.actions.length === 0) return null;
  if (item.kind === 'pack_gate' && d.gate === 'qa') return <>
    {d.videos?.length > 0 && <PackVideos videos={d.videos} />}
    <p className="margin-bottom--sm"><strong>Look for:</strong></p><ul>{(d.checks ?? []).map((c: string) => <li key={c}>{c}</li>)}</ul>
    {(d.titles?.length > 0 || d.summary) && <details><summary>Title and description</summary>{d.titles?.length > 0 && <ol>{d.titles.map((t: string) => <li key={t}>{t}</li>)}</ol>}{d.summary && <p>{d.summary}</p>}</details>}
  </>;
  if (item.kind === 'pack_gate' && d.gate === 'publish') return <ol>{(d.items ?? []).map((v: any) => <li key={v.id} className="margin-bottom--sm"><ExtLink href={v.url}>{v.title}</ExtLink>
    <details><summary>Description</summary><p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{v.description}</p></details></li>)}</ol>;
  if (item.kind === 'pack_gate') return <p><a className="button button--sm button--primary" href={`/app/admin/content-packs#pack-${String(d.course)}-${String(d.unit)}-${String(d.topic)}`}>Open and decide</a></p>;
  if (item.kind === 'g3') return <p>{d.count} unit(s), for example {(d.units ?? []).slice(0, 6).map((u: any) => `${u.course} U${u.unit}`).join(', ')}.<br /><a className="button button--sm button--primary margin-top--sm" href="/app/admin/g3-signoff">Open the G3 sign-off desk</a></p>;
  return null;
}

/** Lectures are decided in the Lecture Studio, beside the script or the preview; this only points there. */
function LecturesWaiting(): React.ReactElement | null {
  const [waiting, setWaiting] = useState<{ key: string; title: string; next: string }[]>([]);
  useEffect(() => { void (async () => {
    const db = await getSupabase(); if (!db) return;
    const [a, b] = await Promise.all([db.from('lectures').select('*').order('position'), db.from('lecture_decisions').select('*').order('at', { ascending: false }).limit(500)]);
    setWaiting(((a.data ?? []) as Lecture[]).map((l) => ({ l, p: whereIs(l, (b.data ?? []) as LectureDecision[]) }))
      .filter(({ p }) => p.turn === 'you').map(({ l, p }) => ({ key: l.key, title: l.title_en, next: p.next })));
  })(); }, []);
  if (!waiting.length) return null;
  return <div className="work-panel"><h2>Lecture Studio</h2><ul>{waiting.map((w) => <li key={w.key}>
    <a href={`/app/admin/lecture-studio#${w.key}`} style={{ textDecoration: 'underline' }}>{w.key.toUpperCase()} {w.title}</a>: {w.next}</li>)}</ul></div>;
}

function DecisionCard({ card, busy, onDecide, onWithdraw }: {
  card: Card; busy: boolean;
  onDecide: (item: QueueItem, action: Action, form: Form) => Promise<boolean>;
  onWithdraw: (id: string) => Promise<void>;
}): React.ReactElement {
  const { item, decision, canDecide } = card;
  const [form, setForm] = useState<Form>(emptyForm);
  const [copied, setCopied] = useState('');
  const needsNote = item.actions.includes('reject');
  const remakes = itemComments(form, item);
  const hasShots = (item.kind === 'teaser_script' || item.kind === 'short') && (item.details.shots?.length ?? 0) > 0;
  const previewAction = item.actions.find((a) => actionReady(a, form, item)) ?? item.actions[0];
  async function copy(): Promise<void> {
    const text = previewAction ? commandPreview(previewAction, form, item) : '';
    try { await navigator.clipboard.writeText(text); setCopied('Copied'); } catch { setCopied(text); }
  }
  return <article className="work-panel" id={item.item_key.replace(/[^a-z0-9-]/gi, '-')}>
    <h3>{item.title}</h3>
    {item.summary && <p>{item.summary}</p>}
    {!decidedElsewhere(item) && item.links.length > 0 && <p>{item.links.map((l) => <span key={l.url} className="margin-right--md"><ExtLink href={l.url}>{l.label}</ExtLink></span>)}</p>}
    <Details item={item} form={form} setForm={setForm} canComment={canDecide} />
    {decision && <div className={`alert alert--${decision.status === 'refused' ? 'danger' : decision.status === 'applied' ? 'success' : 'info'}`} role="status">
      <strong>{ACTION_LABEL[decision.action]}</strong>{decision.note ? `: ${decision.note}` : ''}. {statusText(decision)}
      <SceneNotes payload={decision.payload} />
      {decision.result && <><br /><span>Crew: {decision.result}</span></>}
      {decision.status === 'queued' && <><br /><button className="button button--sm button--secondary margin-top--sm" disabled={busy} onClick={() => void onWithdraw(decision.id)}>Withdraw</button></>}
    </div>}
    {canDecide && !decidedElsewhere(item) && <div className="work-form">
      {needsNote && <label htmlFor={`note-${item.item_key}`}>{hasShots ? 'General note (to reject, write here or under a scene)' : item.kind === 'pack_gate' ? 'Note (needed to send it back: what must change)' : 'Note (needed to reject: what must change)'}
        <textarea className="input" id={`note-${item.item_key}`} rows={2} maxLength={1000} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /></label>}
      {item.kind === 'crew_question' && <label htmlFor={`note-${item.item_key}`}>Note (optional)
        <input className="input" id={`note-${item.item_key}`} maxLength={1000} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /></label>}
      {hasShots && Object.values(form.scenes).some((c) => c.trim()) && <p>Reject sends your scene comments. To approve or publish, clear them first.</p>}
      {remakes.length > 0 && <p>{remakes.length} item(s) will be remade with your comments.{item.kind === 'studio_unit' ? ' To approve the unit, clear the comments first.' : ''}</p>}
      <div>
        {item.actions.map((a) => <button key={a} className={`button button--sm margin-right--sm ${a === 'reject' || a === 'remake' ? 'button--secondary' : 'button--primary'}`}
          disabled={busy || !actionReady(a, form, item)}
          onClick={async () => { if (await onDecide(item, a, form)) setForm(emptyForm()); }}>
          {a === 'approve' && item.kind === 'studio_unit' && form.except.length ? `Approve, keep ${form.except.length} private` : item.details.drafts ? 'Clear this list' : a === 'answer' ? 'Send my answer' : a === 'approve' && item.details.gate === 'publish' ? 'Approve and publish' : a === 'reject' && item.kind === 'pack_gate' ? 'Send back' : ACTION_LABEL[a]}
        </button>)}
        {item.kind !== 'external' && <button className="button button--sm button--link" onClick={() => void copy()}>Copy as a WhatsApp command</button>}
        {copied && <span className="margin-left--sm"><code>{copied}</code></span>}
      </div>
    </div>}
  </article>;
}

/**
 * One yes for the coming week (Feature 042, FR-08): every item starts ticked, the owner takes out what should not
 * go and approves the rest once. Each item still gets its own recorded decision, tied to the version shown here.
 */
function WeeklyPlan({ cards, busy, onApprove }: { cards: Card[]; busy: boolean; onApprove: (chosen: QueueItem[], struck: string[]) => Promise<void> }): React.ReactElement | null {
  const [struck, setStruck] = useState<string[]>([]);
  if (!cards.length) return null;
  const items = cards.map((c) => c.item);
  const chosen = items.filter((i) => !struck.includes(i.item_key));
  const out = items.filter((i) => struck.includes(i.item_key)).map((i) => i.item_key);
  return <section className="work-panel" aria-labelledby="weekly-plan"><h2 id="weekly-plan">Plan for the week of {planDay(weekMark(items[0])!.of)}</h2>
    <p>Look at each item and untick what should not go. Then approve the rest once. What you untick stays below and goes nowhere without your yes. To send something back with a note, use its own card below.</p>
    <ul style={{ listStyle: 'none', padding: 0 }}>{items.map((i) => <li key={i.item_key} className="margin-bottom--md" style={{ borderTop: '1px solid var(--ifm-color-emphasis-300)', paddingTop: '0.5rem' }}>
      <label><input type="checkbox" checked={!struck.includes(i.item_key)} disabled={busy}
        onChange={(e) => setStruck(e.target.checked ? struck.filter((k) => k !== i.item_key) : [...struck, i.item_key])} /> <strong>{i.title}</strong></label>
      <div>{weekMark(i)!.when}</div>
      {i.links.length > 0 && <div>{i.links.map((l) => <span key={l.url} className="margin-right--md"><ExtLink href={l.url}>{l.label}</ExtLink></span>)}</div>}
      <details><summary>Show what you approve</summary>{i.summary && <p>{i.summary}</p>}<Details item={i} form={emptyForm()} setForm={() => undefined} canComment={false} /></details>
    </li>)}</ul>
    <button className="button button--primary" disabled={busy || !chosen.length} onClick={() => void onApprove(chosen, out)}>
      Approve {chosen.length} item{chosen.length === 1 ? '' : 's'}{out.length ? `, leave out ${out.length}` : ''}</button>
  </section>;
}

/** What the last weekly yes covers, and how far each item is. */
function ApprovedWeek({ rows }: { rows: DecisionRow[] }): React.ReactElement | null {
  const week = approvedWeek(rows);
  if (!week || Date.parse(week.of) < Date.now() - 8 * 864e5) return null;
  return <section className="work-panel" aria-labelledby="approved-week"><h2 id="approved-week">Your approved plan for the week of {planDay(week.of)}</h2>
    <ul>{week.rows.map((r) => <li key={r.id}>{r.title ?? r.item_key}: {r.status === 'queued' && r.payload.not_before ? `planned for ${planTime(r.payload.not_before)}` : r.status === 'refused' ? `not done. ${r.result ?? ''}` : r.status}</li>)}</ul>
  </section>;
}

/** Every decision ever recorded, newest first, with filters. Loaded when opened, not on every refresh. */
function DecisionLog(): React.ReactElement {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<DecisionRow[] | null>(null);
  const [error, setError] = useState('');
  const [kind, setKind] = useState('');
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  useEffect(() => {
    if (!open || rows) return;
    void (async () => {
      const db = await getSupabase(); if (!db) return;
      const { data, error: e } = await db.from('owner_decisions').select('*').order('decided_at', { ascending: false }).limit(5000);
      if (e) setError(e.message); else setRows((data ?? []) as DecisionRow[]);
    })();
  }, [open, rows]);
  const all = rows ?? [];
  const kinds = Array.from(new Set(all.map((r) => r.kind))).sort();
  const filtered = filterLog(all, { kind, status, q });
  const view = logPage(filtered, page);
  const reset = (fn: () => void) => { fn(); setPage(1); };
  return <section aria-labelledby="decision-log"><h2 id="decision-log">Decision log</h2>
    <p>Every decision you have made here, with what you wrote and what the crew did.</p>
    <details onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}><summary>Show the log</summary>
      {error && <div className="alert alert--danger" role="alert">{error}</div>}
      {rows && <>
        <div className="work-form">
          <label>Type <select className="input" value={kind} onChange={(e) => reset(() => setKind(e.target.value))}>
            <option value="">All</option>{kinds.map((k) => <option key={k} value={k}>{kindLabel(k)}</option>)}</select></label>{' '}
          <label>Result <select className="input" value={status} onChange={(e) => reset(() => setStatus(e.target.value))}>
            <option value="">All</option>{['applied', 'refused', 'queued', 'withdrawn'].map((s) => <option key={s} value={s}>{s}</option>)}</select></label>{' '}
          <label>Search <input className="input" type="search" value={q} maxLength={100} onChange={(e) => reset(() => setQ(e.target.value))} /></label>
        </div>
        <p>{filtered.length} decision(s){filtered.length > LOG_PAGE ? `, page ${view.page} of ${view.pages}` : ''}.</p>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Decision log table"><table>
          <thead><tr><th>When</th><th>Type</th><th>Item</th><th>Decision</th><th>Result</th></tr></thead>
          <tbody>{view.rows.map((r) => <tr key={r.id}>
            <td>{new Date(r.decided_at).toLocaleString()}</td><td>{kindLabel(r.kind)}</td><td>{r.title ?? r.item_key}</td>
            <td>{ACTION_LABEL[r.action] ?? r.action}{r.note ? `: ${r.note}` : ''}<SceneNotes payload={r.payload} /></td><td>{r.status}{r.result ? `: ${r.result}` : ''}</td>
          </tr>)}</tbody>
        </table></div>
        {view.pages > 1 && <p>
          <button className="button button--sm button--secondary margin-right--sm" disabled={view.page <= 1} onClick={() => setPage(view.page - 1)}>Newer</button>
          <button className="button button--sm button--secondary" disabled={view.page >= view.pages} onClick={() => setPage(view.page + 1)}>Older</button>
        </p>}
      </>}
      {open && !rows && !error && <p>Loading the log.</p>}
    </details>
  </section>;
}

function Decisions(): React.ReactElement {
  const [items, setItems] = useState<QueueItem[]>([]);
  const [rows, setRows] = useState<DecisionRow[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    const db = await getSupabase(); if (!db) return;
    const since = new Date(Date.now() - 14 * 864e5).toISOString();
    const [q, d] = await Promise.all([
      db.from('owner_queue').select('*'),
      db.from('owner_decisions').select('*').gte('decided_at', since).order('decided_at', { ascending: false }).limit(300),
    ]);
    const failure = q.error || d.error;
    if (failure) { setError(failure.message); return; }
    setItems((q.data ?? []) as QueueItem[]); setRows((d.data ?? []) as DecisionRow[]); setLoaded(true);
  }, []);
  useEffect(() => { void load(); const t = window.setInterval(() => void load(), 60_000); return () => window.clearInterval(t); }, [load]);

  async function decide(item: QueueItem, action: Action, form: Form): Promise<boolean> {
    const db = await getSupabase(); if (!db) return false;
    setBusy(true); setError(''); setNotice('');
    const { error: e } = await db.rpc('record_owner_decision', {
      p_item_key: item.item_key, p_action: action, p_note: noteFor(action, form, item) || null, p_payload: payloadFor(action, form, item),
    });
    setBusy(false);
    if (e) { setError(e.message); return false; }
    setNotice(`${ACTION_LABEL[action]}: ${item.title}. The crew acts on it within minutes.`);
    await load();
    return true;
  }
  /** One recorded decision per item; the first failure stops and says how far it got. */
  async function approveWeek(chosen: QueueItem[], struck: string[]): Promise<void> {
    const db = await getSupabase(); if (!db) return;
    setBusy(true); setError(''); setNotice('');
    let done = 0; let failure = '';
    for (const item of chosen) {
      const { error: e } = await db.rpc('record_owner_decision', { p_item_key: item.item_key, p_action: weekMark(item)!.action, p_note: null, p_payload: weekPayload(item, struck) });
      if (e) { failure = `${item.title}: ${e.message}`; break; }
      done += 1;
    }
    await load();
    setBusy(false);
    if (failure) setError(`${done} of ${chosen.length} item(s) approved, then this stopped it: ${failure}. Decide the rest on their own cards below.`);
    else setNotice(`Your weekly yes is recorded for ${done} item(s)${struck.length ? `; ${struck.length} left out` : ''}.`);
  }
  async function withdraw(id: string): Promise<void> {
    const db = await getSupabase(); if (!db) return;
    setBusy(true); setError('');
    const { error: e } = await db.rpc('withdraw_owner_decision', { p_id: id });
    setBusy(false); if (e) setError(e.message); else { setNotice('Decision withdrawn.'); await load(); }
  }

  const groups = groupCards(items, rows);
  const snapshot = items.reduce<string | null>((m, i) => (!m || i.snapshot_at > m ? i.snapshot_at : m), null);
  const age = minutesSince(snapshot);
  const { act, info } = splitGroups(groups);
  const waiting = act.reduce((n, g) => n + g.cards.filter((c) => c.decision?.status !== 'queued').length, 0);
  const section = (g: (typeof groups)[number]) => <section key={g.id} aria-labelledby={`group-${g.id}`}>
    <h2 id={`group-${g.id}`}>{g.title} ({g.cards.length})</h2>
    <p>{g.lead}</p>
    {g.cards.map((c) => <DecisionCard key={c.item.item_key} card={c} busy={busy} onDecide={decide} onWithdraw={withdraw} />)}
  </section>;
  const recent = rows.filter((r) => r.status !== 'queued').slice(0, 15);
  return <div className="app-page-body"><p><Link to="/app/admin/">Admin dashboard</Link></p>
    <PageHeader title="Decisions" icon="queue" lead="What waits for you, with everything you need to decide. The crew acts on your answer within minutes." />
    {error && <div className="alert alert--danger" role="alert">{error}</div>}
    {notice && <div className="alert alert--success" role="status">{notice}</div>}
    {loaded && <p>
      <strong>{waiting === 0 ? 'Nothing waits for you.' : waiting === 1 ? '1 thing waits for you.' : `${waiting} things wait for you.`}</strong>{' '}
      {age === null ? 'The crew has not sent a list yet.' : `List updated ${age} min ago.`}
    </p>}
    <LecturesWaiting />
    {loaded && age !== null && age > STALE_MINUTES && <div className="alert alert--warning" role="alert">
      The list is {age} minutes old. The crew tick may not be running, so a decision may wait longer than usual.
    </div>}
    <WeeklyPlan cards={weekCards(groups, rows)} busy={busy} onApprove={approveWeek} />
    <ApprovedWeek rows={rows} />
    {act.length > 1 && <nav aria-label="What waits for you"><ul>{act.map((g) => <li key={g.id}><a href={`#group-${g.id}`} style={{ textDecoration: 'underline' }}>{g.title}</a> ({g.cards.length})</li>)}</ul></nav>}
    {act.map(section)}
    {info.length > 0 && <details className="margin-vert--lg"><summary>In progress, nothing to do yet ({info.reduce((n, g) => n + g.cards.length, 0)})</summary>{info.map(section)}</details>}
    {recent.length > 0 && <section aria-labelledby="recent-decisions"><h2 id="recent-decisions">Recent decisions</h2>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Details table"><table>
        <thead><tr><th>When</th><th>Item</th><th>Decision</th><th>Result</th></tr></thead>
        <tbody>{recent.map((r) => <tr key={r.id}>
          <td>{new Date(r.decided_at).toLocaleString()}</td><td>{r.title ?? r.item_key}</td>
          <td>{ACTION_LABEL[r.action]}{r.note ? `: ${r.note}` : ''}<SceneNotes payload={r.payload} /></td><td>{r.status}{r.result ? `: ${r.result}` : ''}</td>
        </tr>)}</tbody>
      </table></div>
    </section>}
    <DecisionLog />
  </div>;
}

export default function AdminDecisionsPage(): React.ReactElement {
  return <Layout title="Decisions">
    <AppDashboardShell><OwnerConsoleGuard><Decisions /></OwnerConsoleGuard></AppDashboardShell>
  </Layout>;
}
