import React, { useCallback, useEffect, useRef, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import OwnerConsoleGuard from '@site/src/components/OwnerConsoleGuard';
import AppDashboardShell from '@site/src/components/AppDashboardShell';
import Teleprompter from '@site/src/components/Teleprompter';
import { PageHeader } from '@site/src/components/ui';
import Tabs from '@site/src/components/ui/Tabs';
import { getSupabase } from '@site/src/lib/supabase';
import {
  HEADINGS, OBJECTIVES, STAGES, clock, decisionFor, linesOf, nextKey, objectiveOf, showEnglish, showLabel, showText, takeCount, topicPath, whereIs,
  type Decision, type Lecture, type Note,
} from '@site/src/lib/lectureStudio';
import styles from './lecture-studio.module.css';

/** The owner's workspace for recorded licence lectures (Feature 041). Admins only; migration 0065. */
type Run = (done: string, fn: string, args: Record<string, unknown>) => Promise<boolean>;
const TURN = { you: 'Your turn', editor: 'With the editor', nobody: '' } as const;

function Notes({ notes, onDelete, busy, label }: { notes: Note[]; onDelete: (id: string) => void; busy: boolean; label?: (n: Note) => string }): React.ReactElement | null {
  if (!notes.length) return null;
  return <ul className={styles.notes}>{notes.map((n) => <li key={n.id}>
    {label && <strong>{label(n)} </strong>}<span dir="auto">{n.body}</span>{' '}
    {n.resolved_at ? <em>Done{n.reply ? `: ${n.reply}` : ''}</em>
      : <button type="button" className="button button--sm button--link" disabled={busy} onClick={() => onDelete(n.id)} aria-label={`Remove the note: ${n.body.slice(0, 40)}`}>Remove</button>}
  </li>)}</ul>;
}

function Decide({ l, gate, decisions, openNotes, busy, run }: { l: Lecture; gate: 'script' | 'preview'; decisions: Decision[]; openNotes: number; busy: boolean; run: Run }): React.ReactElement {
  const [note, setNote] = useState('');
  const d = decisionFor(l, gate, decisions);
  const digest = gate === 'script' ? l.script_sha : l.preview?.sha;
  const send = (action: 'approve' | 'changes') => run(action === 'approve' ? 'Approved' : 'Your changes were sent to the editor', 'decide_lecture',
    { p_lecture: l.id, p_gate: gate, p_action: action, p_digest: digest, p_note: note.trim() || null }).then((ok) => { if (ok) setNote(''); });
  const id = `decide-${gate}`;
  return <div className={clsx('work-form', styles.noprint)}>
    {d && <p role="status"><strong>{d.action === 'approve' ? 'You approved this version' : 'You asked for changes to this version'}</strong> on {new Date(d.at).toLocaleString('en-GB')}.{d.note ? ` "${d.note}"` : ''}</p>}
    <label htmlFor={id}>What must change (optional if you wrote notes)<textarea id={id} className="input" rows={2} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} /></label>
    <div className={styles.row}>
      <button type="button" className="button button--primary" disabled={busy || d?.action === 'approve'} onClick={() => void send('approve')}>Approve the {gate}</button>
      <button type="button" className="button button--secondary" disabled={busy || (!note.trim() && openNotes === 0)} onClick={() => void send('changes')}>Ask for changes</button>
    </div>
  </div>;
}

function ScriptPart({ l, notes, decisions, busy, run }: { l: Lecture; notes: Note[]; decisions: Decision[]; busy: boolean; run: Run }): React.ReactElement {
  const [open, setOpen] = useState<string | null>(null);
  const [text, setText] = useState('');
  if (!l.script) return <p>The script is not written yet. It will appear here, line by line.</p>;
  const mine = notes.filter((n) => n.kind === 'script');
  const save = async (ref: string) => { if (await run(`Note saved on line ${ref}`, 'add_lecture_note', { p_lecture: l.id, p_kind: 'script', p_ref: ref, p_body: text })) { setOpen(null); setText(''); } };
  const del = (id: string) => void run('Note removed', 'delete_lecture_note', { p_note: id });
  return <>
    <p>Each line shows what you say, what the viewer sees, and what you do. Read it aloud once, then write a note on any line you would say differently.</p>
    <p className={styles.noprint}><button type="button" className="button button--secondary button--sm" onClick={() => window.print()}>Print</button></p>
    {l.script.sections.map((s) => <section key={s.id}>
      <h4 className={styles.section}><bdi lang="ur" className={styles.ur}>{s.title_ur}</bdi>{s.pause_s ? <small>{`${s.pause_s} seconds of silence`}</small> : null}</h4>
      <ol className={styles.lines}>{s.lines.map((x) => <li key={x.id} className={styles.line} id={`line-${x.id}`}>
        <strong>{x.id}</strong>
        <div><span lang="ur" className={styles.ur} style={{ fontSize: '1.2rem' }}>{x.say}</span></div>
        <div>{x.show.map((w, i) => <div key={i}><small>{showLabel(w.type)}</small>{showText(w) && <span lang="ur" className={styles.ur}>{showText(w)}</span>}{showEnglish(w) && <small lang="en">{showEnglish(w)}</small>}</div>)}</div>
        <div>{x.do}<br /><small>{x.source === 'illustration' ? 'Our own classroom example' : `From: ${x.source}`}</small></div>
        <div className={clsx(styles.wide, styles.noprint)}>
          <Notes notes={mine.filter((n) => n.ref === x.id)} busy={busy} onDelete={del} />
          {open === x.id ? <div className="work-form">
            <label htmlFor={`note-${x.id}`}>Note on line {x.id}<textarea id={`note-${x.id}`} className="input" rows={2} dir="auto" maxLength={2000} value={text} onChange={(e) => setText(e.target.value)} /></label>
            <div className={styles.row}><button type="button" className="button button--primary button--sm" disabled={busy || text.trim().length < 2} onClick={() => void save(x.id)}>Save note</button>
              <button type="button" className="button button--secondary button--sm" onClick={() => setOpen(null)}>Cancel</button></div>
          </div> : <button type="button" className="button button--sm button--secondary" aria-label={`Add a note on line ${x.id}`} onClick={() => { setOpen(x.id); setText(''); }}>Add a note</button>}
        </div>
      </li>)}</ol>
    </section>)}
    <h4 className={styles.noprint}>Your decision on the script</h4>
    <Decide l={l} gate="script" decisions={decisions} openNotes={mine.filter((n) => !n.resolved_at).length} busy={busy} run={run} />
  </>;
}

function RecordingPart({ l, busy, run, onPrompt, approved }: { l: Lecture; busy: boolean; run: Run; onPrompt: () => void; approved: boolean }): React.ReactElement {
  const c = takeCount(l);
  const again = l.script ? linesOf(l.script).filter((x) => l.takes[x.id] === 'retake') : [];
  if (!l.script) return <p>The teleprompter opens here once the script is ready.</p>;
  return <>
    {!approved && <p><strong>The script is not approved yet.</strong> You can practise now, but record only after you approve it.</p>}
    <div className={styles.row}><button type="button" className="button button--primary" onClick={onPrompt}>Open the teleprompter</button>
      <span>{c.done} of {c.total} lines done{c.retake ? `, ${c.retake} to repeat` : ''}</span></div>
    {again.length > 0 && <><p>Marked to repeat:</p><ul>{again.map((x) => <li key={x.id}>Line {x.id}: <bdi lang="ur">{x.say}</bdi>{' '}
      <button type="button" className="button button--sm button--link" disabled={busy} onClick={() => void run(`Line ${x.id} is done`, 'mark_lecture_take', { p_lecture: l.id, p_line: x.id, p_mark: 'done' })}>Mark done</button></li>)}</ul></>}
    <h4>Send your recording</h4>
    {l.links.inbox ? <p>Put one file for each section in your <a href={l.links.inbox} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>private Google Drive folder</a>. Large files cannot be uploaded here.</p>
      : <p>Recordings go to a private Google Drive folder, not through this page. The link will appear here when the folder is ready.</p>}
    {!!l.checks.received?.length && <><p>Received:</p><ul>{l.checks.received.map((f) => <li key={f}>{f}</li>)}</ul></>}
    {!!l.checks.problems?.length && <><p>What the check found:</p><ul>{l.checks.problems.map((p) => <li key={p}>{p}</li>)}</ul></>}
    {!!l.checks.retake_lines?.length && <p><strong>Please record again: lines {l.checks.retake_lines.join(', ')}.</strong></p>}
    {l.checks.at && !l.checks.problems?.length && !l.checks.retake_lines?.length && <p><strong>The recording is good.</strong></p>}
  </>;
}

function PreviewPart({ l, url, notes, decisions, busy, run }: { l: Lecture; url: string | null; notes: Note[]; decisions: Decision[]; busy: boolean; run: Run }): React.ReactElement {
  const video = useRef<HTMLVideoElement>(null);
  const [at, setAt] = useState<number | null>(null);
  const [text, setText] = useState('');
  if (!l.preview) return <p>The edited preview will play here. You can then write a note at any second.</p>;
  const mine = notes.filter((n) => n.kind === 'preview');
  const save = async () => { if (await run('Note saved', 'add_lecture_note', { p_lecture: l.id, p_kind: 'preview', p_ref: String(at), p_body: text })) { setAt(null); setText(''); } };
  return <>
    {url ? <video ref={video} className={styles.video} src={url} controls playsInline preload="metadata" aria-label={`Preview of ${l.title_en}`} /> : <p>{l.preview.path ? 'Loading the preview.' : 'The preview file was removed after the final was approved.'}</p>}
    {l.preview.round && <p>Round {l.preview.round}{l.preview.duration_s ? `, ${clock(l.preview.duration_s)} long` : ''}. This is a small copy; the final is sharper.</p>}
    {url && at === null && <p><button type="button" className="button button--secondary" onClick={() => { video.current?.pause(); setAt(Math.floor(video.current?.currentTime ?? 0)); }}>Add a note at this second</button></p>}
    {at !== null && <div className="work-form">
      <label htmlFor="preview-note">Note at {clock(at)}<textarea id="preview-note" className="input" rows={2} dir="auto" maxLength={2000} value={text} onChange={(e) => setText(e.target.value)} /></label>
      <div className={styles.row}><button type="button" className="button button--primary button--sm" disabled={busy || text.trim().length < 2} onClick={() => void save()}>Save note</button>
        <button type="button" className="button button--secondary button--sm" onClick={() => setAt(null)}>Cancel</button></div>
    </div>}
    <Notes notes={[...mine].sort((a, b) => Number(a.ref) - Number(b.ref))} busy={busy} label={(n) => clock(Number(n.ref ?? 0))} onDelete={(id) => void run('Note removed', 'delete_lecture_note', { p_note: id })} />
    <h4>Your decision on the preview</h4>
    <Decide l={l} gate="preview" decisions={decisions} openNotes={mine.filter((n) => !n.resolved_at).length} busy={busy} run={run} />
  </>;
}

function Workspace({ l, notes, decisions, busy, run, onBack }: { l: Lecture; notes: Note[]; decisions: Decision[]; busy: boolean; run: Run; onBack: () => void }): React.ReactElement {
  const [prompting, setPrompting] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const p = whereIs(l, decisions);
  const n = STAGES.findIndex(([k]) => k === p.stage);
  const o = objectiveOf(l.key);
  const path = l.preview?.path;
  useEffect(() => {
    let live = true; setUrl(null);
    if (path) void getSupabase().then((db) => db?.storage.from('lecture-previews').createSignedUrl(path, 7200)).then((r) => { if (live) setUrl(r?.data?.signedUrl ?? null); });
    return () => { live = false; };
  }, [path]);
  const part = p.stage === 'script' ? 'script' : ['recording', 'check'].includes(p.stage) ? 'recording' : ['edit', 'preview', 'final'].includes(p.stage) ? 'preview' : 'published';
  return <div className="work-panel">
    <p className={styles.noprint}><button type="button" className="button button--sm button--secondary" onClick={onBack}>All lectures</button></p>
    <h2><bdi lang="ur" className={styles.ur}>{l.title_ur}</bdi></h2>
    <p>{l.title_en}{o && <> · <Link to={topicPath(o)} style={{ textDecoration: 'underline' }}>{o.id} topic page</Link></>}</p>
    <ol className={clsx(styles.steps, styles.noprint)} aria-label="Stages">{STAGES.map(([k, t], i) => <li key={k} className={clsx(i < n && styles.past, i === n && styles.current)} aria-current={i === n ? 'step' : undefined}>{t}</li>)}</ol>
    <p role="status" className={styles.noprint}><strong>{p.next}.</strong> {TURN[p.turn]}</p>
    <Tabs key={`${l.id}-${part}`} label="Parts of this lecture" initial={part} items={[
      { id: 'script', label: 'Script', content: <ScriptPart l={l} notes={notes} decisions={decisions} busy={busy} run={run} /> },
      { id: 'recording', label: 'Recording', content: <RecordingPart l={l} busy={busy} run={run} approved={decisionFor(l, 'script', decisions)?.action === 'approve'} onPrompt={() => setPrompting(true)} /> },
      { id: 'preview', label: 'Preview', content: <PreviewPart l={l} url={url} notes={notes} decisions={decisions} busy={busy} run={run} /> },
      { id: 'published', label: 'Published', content: l.links.youtube ? <>
        <p><a href={l.links.youtube} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>Open on YouTube</a>{l.state !== 'published' && ' (private until you publish it)'}</p>
        {!!l.links.chapters?.length && <ul>{l.links.chapters.map((c) => <li key={c.at}>{clock(c.at)} <bdi>{c.title}</bdi></li>)}</ul>}
        {!!l.links.shorts?.length && <p>Shorts: {l.links.shorts.map((s, i) => <a key={s} href={s} target="_blank" rel="noreferrer" className="margin-right--sm" style={{ textDecoration: 'underline' }}>{i + 1}</a>)}</p>}
      </> : <p>The YouTube link, chapters and Shorts will appear here. This page cannot make a video public.</p> },
    ]} />
    {l.state !== 'published' && <p className={styles.noprint}><button type="button" className="button button--sm button--secondary" disabled={busy}
      onClick={() => void run(l.state === 'on-hold' ? 'Lecture resumed' : 'Lecture put on hold', 'arrange_lecture', { p_lecture: l.id, p_state: l.state === 'on-hold' ? 'active' : 'on-hold' })}>{l.state === 'on-hold' ? 'Resume this lecture' : 'Put on hold'}</button></p>}
    {prompting && l.script && <Teleprompter script={l.script} takes={l.takes} onClose={() => setPrompting(false)}
      onMark={(line, mark) => void run(mark ? `Line ${line}: ${mark === 'done' ? 'done' : 'repeat'}` : `Line ${line}: mark removed`, 'mark_lecture_take', { p_lecture: l.id, p_line: line, p_mark: mark })} />}
  </div>;
}

function SeriesPlan({ lectures, decisions, busy, run, onOpen }: { lectures: Lecture[]; decisions: Decision[]; busy: boolean; run: Run; onOpen: (id: string) => void }): React.ReactElement {
  const [f, setF] = useState({ topic: '', ur: '', en: '' });
  const key = f.topic ? nextKey(f.topic, lectures) : null;
  const add = async () => { if (key && await run(`${key.toUpperCase()} added to the series`, 'plan_lecture', { p_key: key, p_title_ur: f.ur, p_title_en: f.en })) setF({ topic: '', ur: '', en: '' }); };
  return <>
    <p>{OBJECTIVES.length} licence topics. {new Set(lectures.map((l) => l.key.split('-')[0])).size} have a lecture planned; {lectures.filter((l) => l.state === 'published').length} lecture(s) published.</p>
    <div className="work-panel"><h2>Plan a lecture</h2><div className="work-form">
      <label htmlFor="ls-topic">Licence topic<select id="ls-topic" className={clsx('input', styles.fit)} value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}><option value="">Choose a topic</option>
        {HEADINGS.map((h) => <optgroup key={h.id} label={h.title_en}>{OBJECTIVES.filter((o) => o.heading === h.id).map((o) => <option key={o.id} value={o.id}>{o.id} {o.steda_objective}</option>)}</optgroup>)}</select></label>
      <label htmlFor="ls-ur">Title in Urdu<input id="ls-ur" className="input" dir="rtl" lang="ur" maxLength={200} value={f.ur} onChange={(e) => setF({ ...f, ur: e.target.value })} /></label>
      <label htmlFor="ls-en">Title in English<input id="ls-en" className="input" maxLength={200} value={f.en} onChange={(e) => setF({ ...f, en: e.target.value })} /></label>
      <button type="button" className="button button--primary" disabled={busy || !key || f.ur.trim().length < 3 || f.en.trim().length < 3} onClick={() => void add()}>Add to the series</button>
    </div></div>
    {HEADINGS.map((h) => { const own = OBJECTIVES.filter((o) => o.heading === h.id); return <details key={h.id} className="work-panel" open={own.some((o) => lectures.some((l) => objectiveOf(l.key)?.id === o.id)) || undefined}>
      <summary><strong>{h.title_en}</strong> ({own.length} topics)</summary>
      <ul>{own.map((o) => <li key={o.id}><Link to={topicPath(o)} style={{ textDecoration: 'underline' }}>{o.id} {o.steda_objective}</Link>
        {lectures.filter((l) => objectiveOf(l.key)?.id === o.id).map((l) => <div key={l.id}><button type="button" className={clsx('button button--sm button--link', styles.wrap)} onClick={() => onOpen(l.id)}>{l.key.toUpperCase()} {l.title_en}</button> <small>{whereIs(l, decisions).next}</small></div>)}</li>)}</ul>
    </details>; })}
  </>;
}

const GUIDE: [string, React.ReactNode][] = [
  ['How one video is made', <ol key="a"><li>The script is written from the live topic page, with the source of every line.</li><li><strong>You</strong> read it and approve it here.</li><li><strong>You</strong> record with the teleprompter and put the files in Google Drive.</li><li>The recording is checked. You may be asked to repeat a few lines.</li><li>Mistakes and long pauses are cut, the sound is cleaned, and the slides are added.</li><li><strong>You</strong> watch the preview and write notes at the second they belong to. Two rounds are planned.</li><li>The final is made and uploaded as private. <strong>You</strong> publish it.</li></ol>],
  ['Before you record', <ul key="b"><li>Phone sideways, 720p or higher, 30 frames a second, at eye level, about 1.5 m away.</li><li>Sit or stand in the middle of the picture. Viewers see you in a small circle beside the slides.</li><li>Plain white wall one metre behind you. Light in front of you, never behind.</li><li>Dark or coloured shirt, not white. Fan and AC off. Clip-on microphone if you have one.</li><li>Clap once at the start of each section. One file per section.</li><li>Put the script right beside or just under the camera, and look at the lens.</li><li>Read the whole sentence silently, then say it in one breath. Pause at the end of a sentence, not inside it.</li><li>After a mistake, wait two seconds and say the whole sentence again from its first word, never from the middle.</li><li>Speak a little louder and with more energy than feels natural. Smile at the jokes, and lean in at the key line.</li><li>Sit close to the microphone. Record ten seconds, listen, and move closer if it is quiet.</li><li>Before you stop, check each line against the script. A word left out can change the meaning.</li><li>Send a 30-second test first.</li></ul>],
  ['What we put on screen', <ul key="c"><li>Key words only, never whole sentences. Viewers can switch on full subtitles.</li><li>Cards, a three-column board, steps one at a time, and a mark on the exact word being said.</li><li>A question card with a 5-second countdown, then the answer.</li><li>Six quiet sounds: whoosh, pop, tick, chime, page turn and countdown. No music under teaching.</li></ul>],
  ['Why the videos are shaped this way', <ul key="d"><li>Watching time peaks at about 6 minutes, so each video has one idea (Guo, Kim and Rubin, 2014).</li><li>Seeing the teacher beside the slides holds attention better than slides alone (same study).</li><li>Questions between short parts help learning and reduce mind-wandering (Szpunar, 2013).</li><li>Attractive extras that do not teach make learning worse, so every effect must point at the idea (Mayer).</li></ul>],
  ['Your recording', <ul key="e"><li>It is only cut, framed, and corrected for light, colour and sound. Your face, body and voice are not changed.</li><li>No words are added that you did not say.</li><li>Raw files stay private and are deleted from the server only when you say so.</li></ul>],
];

function Studio(): React.ReactElement {
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [show, setShow] = useState('all');
  const [error, setError] = useState(''); const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false); const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    const db = await getSupabase(); if (!db) return;
    const [a, b, c] = await Promise.all([
      db.from('lectures').select('*').order('position'), db.from('lecture_decisions').select('*').order('at', { ascending: false }).limit(500),
      db.from('lecture_notes').select('*').order('at').limit(1000)]);
    const e = a.error ?? b.error ?? c.error;
    if (e) { setError(e.message); return; }
    const rows = (a.data ?? []) as Lecture[];
    setLectures(rows); setDecisions((b.data ?? []) as Decision[]); setNotes((c.data ?? []) as Note[]); setLoaded(true);
    const m = /^#([a-e]\d{2}-\d)$/.exec(window.location.hash);
    if (m) setSelected((cur) => cur ?? rows.find((l) => l.key === m[1])?.id ?? null);
  }, []);
  useEffect(() => { void load(); }, [load]);

  const run: Run = async (done, fn, args) => {
    setBusy(true); setError(''); setNotice('');
    const db = await getSupabase();
    const { error: e } = db ? await db.rpc(fn, args) : { error: { message: 'Not signed in' } };
    if (e) { setBusy(false); setError(e.message); return false; }
    await load(); setBusy(false); setNotice(done); return true;
  };
  const open = (id: string | null) => {
    setSelected(id); setNotice(''); setError('');
    const l = lectures.find((x) => x.id === id);
    window.history.replaceState(null, '', l ? `#${l.key}` : window.location.pathname);
  };
  const move = async (l: Lecture, by: -1 | 1) => {
    const i = lectures.indexOf(l); const other = lectures[i + by]; if (!other) return;
    if (await run('Order changed', 'arrange_lecture', { p_lecture: l.id, p_position: other.position })) await run('Order changed', 'arrange_lecture', { p_lecture: other.id, p_position: l.position });
  };
  const lecture = lectures.find((l) => l.id === selected) ?? null;
  const at = (l: Lecture) => whereIs(l, decisions);
  const listed = lectures.filter((l) => show === 'all' || (show === 'mine' ? at(l).turn === 'you' : l.key[0] === show));

  return <div className="app-page-body"><p className={styles.noprint}><Link to="/app/admin/">Admin dashboard</Link></p>
    <PageHeader title="Lecture Studio" icon="chalkboard" lead="Plan, record and approve your licence lecture videos. You read the script, record it, and approve the preview. Nothing becomes public from this page." />
    {error && <div className="alert alert--danger" role="alert">{error}</div>}
    {notice && <div className="alert alert--success" role="status">{notice}</div>}
    {lecture ? <Workspace key={lecture.id} l={lecture} notes={notes.filter((n) => n.lecture_id === lecture.id)} decisions={decisions} busy={busy} run={run} onBack={() => open(null)} />
      : <Tabs label="Lecture Studio" items={[
        { id: 'lectures', label: 'Lectures', content: !loaded ? <p>{error ? 'The lectures could not be loaded.' : 'Loading.'}</p> : <>
          <p><label htmlFor="ls-show">Show <select id="ls-show" className={styles.fit} value={show} onChange={(e) => setShow(e.target.value)}><option value="all">All lectures</option><option value="mine">Waiting for you</option>
            {HEADINGS.map((h) => <option key={h.id} value={h.id}>{h.title_en}</option>)}</select></label></p>
          {listed.length === 0 ? <p>{lectures.length ? 'No lecture matches.' : 'No lectures yet. Plan the first one under Series plan.'}</p>
            : <ul className={clsx('work-grid', styles.cards)}>{listed.map((l) => { const p = at(l); const i = lectures.indexOf(l); return <li key={l.id} className={clsx('work-panel', p.turn === 'you' && 'work-panel--accent')}>
              <h2><bdi lang="ur" className={styles.ur}>{l.title_ur}</bdi></h2>
              <p>{l.key.toUpperCase()} · {l.title_en}</p>
              <p><strong>{STAGES.find(([k]) => k === p.stage)?.[1]}</strong>: {p.next}. {TURN[p.turn]}</p>
              <div className={styles.row}><button type="button" className="button button--primary button--sm" aria-label={`Open ${l.key.toUpperCase()}`} onClick={() => open(l.id)}>Open</button>
                {show === 'all' && lectures.length > 1 && <><button type="button" className="button button--secondary button--sm" aria-label={`Move ${l.key.toUpperCase()} earlier`} disabled={busy || i === 0} onClick={() => void move(l, -1)}>Earlier</button>
                  <button type="button" className="button button--secondary button--sm" aria-label={`Move ${l.key.toUpperCase()} later`} disabled={busy || i === lectures.length - 1} onClick={() => void move(l, 1)}>Later</button></>}</div>
            </li>; })}</ul>}
        </> },
        { id: 'plan', label: 'Series plan', content: <SeriesPlan lectures={lectures} decisions={decisions} busy={busy} run={run} onOpen={open} /> },
        { id: 'guide', label: 'Guide', content: <>{GUIDE.map(([t, body]) => <div key={t} className="work-panel"><h2>{t}</h2>{body}</div>)}</> },
      ]} />}
  </div>;
}

export default function LectureStudioPage(): React.ReactElement {
  return <Layout title="Lecture Studio">
    <AppDashboardShell><OwnerConsoleGuard><Studio /></OwnerConsoleGuard></AppDashboardShell>
  </Layout>;
}
