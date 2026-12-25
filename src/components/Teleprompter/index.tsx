/**
 * The teleprompter (Feature 041): the approved lines in large Nastaliq, scrolling at a set speed.
 * The line at the reading height is the current one; "Done" and "Repeat" mark it for the editor.
 * Space pauses, Escape closes (native dialog). The screen is kept awake where the browser allows it.
 */
import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { linesOf, type Mark, type Script } from '@site/src/lib/lectureStudio';
import styles from './styles.module.css';

/** Reading height, as a share of the text area: close to the top, so the eyes stay near the lens. */
const READ_AT = 0.36;
const saved = (k: string, d: number) => { try { return Number(window.localStorage.getItem(`prompter-${k}`)) || d; } catch { return d; } };
const keep = (k: string, v: number) => { try { window.localStorage.setItem(`prompter-${k}`, String(v)); } catch { /* private mode */ } };

export default function Teleprompter({ script, takes, onMark, onClose }: {
  script: Script; takes: Record<string, Mark>; onMark: (line: string, mark: Mark | null) => void; onClose: () => void;
}): React.ReactElement {
  const dialog = useRef<HTMLDialogElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(() => saved('speed', 40));
  const [size, setSize] = useState(() => saved('size', 40));
  const [settings, setSettings] = useState(false);
  const lines = linesOf(script);
  const [now, setNow] = useState(lines[0]?.id ?? '');

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
    let lock: { release: () => Promise<void> } | null = null;
    let gone = false;
    const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> } };
    nav.wakeLock?.request('screen').then((l) => { if (gone) void l.release(); else lock = l; }).catch(() => undefined);
    return () => { gone = true; void lock?.release(); };
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    let frame = 0; let last = performance.now(); let rest = 0;
    const step = (t: number) => {
      const el = box.current;
      // Whole pixels only: browsers drop the fraction of scrollTop, which would stall slow speeds.
      rest += ((t - last) / 1000) * speed; last = t;
      if (el && rest >= 1) { const px = Math.floor(rest); rest -= px; el.scrollTop += px; if (el.scrollTop + el.clientHeight >= el.scrollHeight - 1) { setPlaying(false); return; } }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [playing, speed]);

  const onScroll = () => {
    const el = box.current; if (!el) return;
    const mark = el.getBoundingClientRect().top + el.clientHeight * READ_AT;
    const all = Array.from(el.querySelectorAll<HTMLElement>('[data-line]'));
    const hit = all.filter((x) => x.getBoundingClientRect().top <= mark).pop() ?? all[0];
    if (hit?.dataset.line) setNow(hit.dataset.line);
  };
  const go = (id: string) => {
    const el = box.current; const target = el?.querySelector<HTMLElement>(`[data-line="${id}"]`);
    if (!el || !target) return;
    el.scrollTop += target.getBoundingClientRect().top - el.getBoundingClientRect().top - el.clientHeight * READ_AT + 4;
    setNow(id);
  };
  const i = lines.findIndex((l) => l.id === now);
  const mark = takes[now];
  const press = (m: Mark) => onMark(now, mark === m ? null : m);

  return <dialog ref={dialog} className={styles.prompter} aria-label="Teleprompter" onClose={onClose}
    onKeyDown={(e) => { if (e.key === ' ' && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); setPlaying((p) => !p); } }}>
    <div ref={box} className={styles.scroll} onScroll={onScroll} onClick={() => setPlaying((p) => !p)} tabIndex={0} role="region" aria-label="Script">
      {script.sections.map((s) => <section key={s.id}>
        <p className={styles.section} lang="ur">{s.title_ur}</p>
        {s.lines.map((l) => <p key={l.id} data-line={l.id} lang="ur" className={clsx(styles.line, l.id === now && styles.now)} style={{ fontSize: size }}>
          <span className={styles.cue} lang="en">{l.id}. {l.do}{takes[l.id] === 'done' ? ' (done)' : takes[l.id] === 'retake' ? ' (repeat)' : ''}</span>{l.say}</p>)}
      </section>)}
    </div>
    <div className={styles.bar}>
      <p className={styles.where} aria-live="off">Line {now} of {lines.length}. Tap the text to start or pause.</p>
      <button type="button" className={styles.go} onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Start'}</button>
      <button type="button" disabled={i <= 0} aria-label="Back one line" onClick={() => go(lines[i - 1].id)}>Back</button>
      <button type="button" aria-pressed={mark === 'done'} onClick={() => press('done')}>Done</button>
      <button type="button" aria-pressed={mark === 'retake'} onClick={() => press('retake')}>Repeat</button>
      <button type="button" aria-expanded={settings} onClick={() => setSettings((x) => !x)}>Settings</button>
      <button type="button" onClick={() => dialog.current?.close()}>Close</button>
      {settings && <>
        <label>Speed <input type="range" min={10} max={140} step={5} value={speed} onChange={(e) => { setSpeed(Number(e.target.value)); keep('speed', Number(e.target.value)); }} /></label>
        <label>Text size <input type="range" min={24} max={84} step={4} value={size} onChange={(e) => { setSize(Number(e.target.value)); keep('size', Number(e.target.value)); }} /></label>
      </>}
    </div>
  </dialog>;
}
