import React, { useEffect, useRef, useState } from 'react';
import PrintHandout from '@site/src/components/PrintHandout';
import styles from './ReadingTools.module.css';
import Icon from '@site/src/components/icons/Icon';
import { GUIDE, guidanceFor, levelOf } from '@site/src/lib/selfCheckGuide';

/**
 * Reading tools for doc pages (UX refresh, 2026-10-04), modelled on the TU Delft
 * interactive textbooks: a reading-time chip, text size, a dyslexia-friendly font,
 * high contrast, a reading-progress bar, and private "write your answer" notes on
 * the "Check your understanding" questions that src/rehype/topic-enhance.mjs marks
 * up as `ol.check-list`.
 *
 * Everything is per-reader and stays in this browser's localStorage. Nothing is sent
 * to Supabase, so there is no new table, RLS policy or privacy notice to change.
 * Preferences are applied as attributes on <html>, styled in src/css/custom.css.
 */

type Locale = 'en' | 'ur';
type Prefs = { size: 0 | 1 | 2; dyslexic: boolean; contrast: boolean };

const PREFS_KEY = 'reading-prefs';
const DEFAULT_PREFS: Prefs = { size: 0, dyslexic: false, contrast: false };

const T = {
  minutes: { en: (n: number) => `${n} min read`, ur: (n: number) => `${n} منٹ کا مطالعہ` },
  toolbar: { en: 'Reading options', ur: 'مطالعے کے اختیارات' },
  display: { en: 'Text & display', ur: 'متن اور ڈسپلے' },
  size: { en: 'Text size', ur: 'متن کا سائز' },
  sizes: { en: ['Normal', 'Large', 'Larger'], ur: ['عام', 'بڑا', 'مزید بڑا'] },
  font: { en: 'Font', ur: 'فونٹ' },
  standard: { en: 'Standard', ur: 'معیاری' },
  contrastLabel: { en: 'Contrast', ur: 'تضاد' },
  contrastHigh: { en: 'High', ur: 'زیادہ' },
  dyslexic: { en: 'Dyslexia-friendly font', ur: 'ڈسلیکسیا کے لیے موزوں فونٹ' },
  contrast: { en: 'High contrast', ur: 'زیادہ تضاد' },
  progress: { en: 'Reading progress', ur: 'مطالعے کی پیش رفت' },
  note: { en: 'Write your answer', ur: 'اپنا جواب لکھیں' },
  notePlaceholder: {
    en: 'Your answer is saved only on this device.',
    ur: 'آپ کا جواب صرف اسی آلے پر محفوظ ہوتا ہے۔',
  },
  noteSaved: { en: 'Saved on this device', ur: 'اس آلے پر محفوظ ہے' },
};

function readJson<V>(key: string, fallback: V): V {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: string): void {
  try {
    if (value) window.localStorage.setItem(key, value);
    else window.localStorage.removeItem(key);
  } catch {
    // Storage blocked (private window, quota): the control still works for this visit.
  }
}

function applyPrefs(p: Prefs): void {
  const html = document.documentElement;
  html.setAttribute('data-text-size', String(p.size));
  html.toggleAttribute('data-dyslexic-font', p.dyslexic);
  html.toggleAttribute('data-high-contrast', p.contrast);
}

/**
 * The "Aa" reading menu: one small button instead of a row of controls above every
 * page, so the title and text come first. Holds reading time, text size, font,
 * contrast and print. `up` opens the panel upward for the phone's bottom bar.
 */
export function ReadingMenu({ minutes, locale, up = false }: { minutes: number | null; locale: Locale; up?: boolean }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = readJson(PREFS_KEY, DEFAULT_PREFS);
    setPrefs(stored);
    applyPrefs(stored);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const update = (next: Prefs) => {
    setPrefs(next);
    applyPrefs(next);
    write(PREFS_KEY, JSON.stringify(next));
  };
  const seg = (legend: string, options: { label: string; on: boolean; pick: () => void }[]) => (
    <div className={styles.group} role="group" aria-label={legend}>
      <span className={styles.legend}>{legend}</span>
      <div className={styles.seg}>
        {options.map((o) => (
          <button key={o.label} type="button" className={o.on ? styles.segOn : undefined} aria-pressed={o.on} onClick={o.pick}>{o.label}</button>
        ))}
      </div>
    </div>
  );

  return (
    <div className={`${styles.menu} reading-menu print-hidden`} ref={rootRef}>
      {/* Visible words first in the accessible name (label in name); "Reading options"
          stays for the e2e specs and screen-reader users who know it. */}
      <button
        type="button"
        className={up ? `${styles.aa} ${styles.aaStacked}` : styles.aa}
        aria-expanded={open}
        aria-label={`${T.display[locale]}, ${T.toolbar[locale]}`}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="textsize" size={up ? 22 : 20} accent={false} />
        <span className={styles.aaLabel}>{T.display[locale]}</span>
        {!up && <Icon name="chevron" size={16} accent={false} className={open ? styles.chevOpen : styles.chev} />}
      </button>
      {open && (
        <div className={up ? `${styles.panel} ${styles.panelUp}` : styles.panel}>
          {minutes ? <p className={styles.time}>{T.minutes[locale](minutes)}</p> : null}
          {seg(T.size[locale], [0, 1, 2].map((size) => ({
            label: T.sizes[locale][size],
            on: prefs.size === size,
            pick: () => update({ ...prefs, size: size as Prefs['size'] }),
          })))}
          {seg(T.font[locale], [
            { label: T.standard[locale], on: !prefs.dyslexic, pick: () => update({ ...prefs, dyslexic: false }) },
            { label: T.dyslexic[locale], on: prefs.dyslexic, pick: () => update({ ...prefs, dyslexic: true }) },
          ])}
          {seg(T.contrastLabel[locale], [
            { label: T.standard[locale], on: !prefs.contrast, pick: () => update({ ...prefs, contrast: false }) },
            { label: T.contrastHigh[locale], on: prefs.contrast, pick: () => update({ ...prefs, contrast: true }) },
          ])}
          <PrintHandout />
        </div>
      )}
    </div>
  );
}

/** Thin bar under the navbar showing how far through the article the reader is. */
export function ReadingProgress({ locale }: { locale: Locale }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const article = document.querySelector<HTMLElement>('.theme-doc-markdown');
      if (!article) return;
      const rect = article.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const done = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      setPct(Math.round(done * 100));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="reading-progress print-hidden"
      role="progressbar"
      aria-label={T.progress[locale]}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}>
      <div className="reading-progress__bar" style={{ transform: `scaleX(${pct / 100})` }} />
    </div>
  );
}

/** A small line icon for DOM built outside React. The paths are constants, never page text. */
function lineIcon(paths: readonly string[]): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: '18', height: '18', 'aria-hidden': 'true', focusable: 'false', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) svg.setAttribute(k, v);
  for (const d of paths) {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', d);
    svg.append(p);
  }
  return svg;
}
const PENCIL = ['M4 20l1-4L16 5l3 3L8 19z', 'M14 7l3 3'];
const BULB = ['M9 18h6', 'M10 21h4', 'M8.5 14.5a6 6 0 1 1 7 0c-.6.5-.9 1-1 1.5h-5c-.1-.5-.4-1-1-1.5z'];

/** "See guidance": how to approach this kind of question and where to look, never an answer (#1000). */
function guidanceBox(li: HTMLElement, locale: Locale): HTMLDetailsElement {
  const box = document.createElement('details');
  box.className = 'answer-guide print-hidden';
  const summary = document.createElement('summary');
  summary.append(lineIcon(BULB), GUIDE.button[locale]);
  const chip = li.querySelector('.bloom-chip');
  const text = document.createElement('p');
  text.textContent = guidanceFor(levelOf(chip ? Array.from(chip.classList) : []), locale);
  box.append(summary, text);
  const explanation = document.querySelector<HTMLElement>('.topic-section--explanation > h2[id]');
  if (explanation) {
    const link = document.createElement('a');
    link.href = `#${explanation.id}`;
    link.textContent = GUIDE.link[locale];
    box.append(link);
  }
  return box;
}

/**
 * Adds a collapsible private note box and a separate guidance box under each "Check your
 * understanding" question.
 * A vanilla-DOM pass over rendered MDX, the same approach DocItem/Content uses for the
 * self-assessment checklist, so no topic file changes. Notes are keyed by page path and
 * question position.
 */
export function useAnswerNotes(locale: Locale, pathname: string): void {
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const added: HTMLElement[] = [];
    const items = Array.from(document.querySelectorAll<HTMLLIElement>('ol.check-list > li'));
    items.forEach((li, index) => {
      if (li.querySelector('.answer-note')) return;
      const key = `answer-note:${pathname}:${index + 1}`;
      const details = document.createElement('details');
      details.className = 'answer-note print-hidden';
      const summary = document.createElement('summary');
      summary.append(lineIcon(PENCIL), T.note[locale]);
      const area = document.createElement('textarea');
      area.className = 'answer-note__text';
      area.rows = 4;
      area.placeholder = T.notePlaceholder[locale];
      area.setAttribute('aria-label', `${T.note[locale]} ${index + 1}`);
      const status = document.createElement('span');
      status.className = 'answer-note__status';
      status.setAttribute('aria-live', 'polite');
      try {
        area.value = window.localStorage.getItem(key) ?? '';
      } catch {
        area.value = '';
      }
      if (area.value) {
        details.open = true;
        status.textContent = T.noteSaved[locale];
      }
      let timer: number | undefined;
      area.addEventListener('input', () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          write(key, area.value.trim() ? area.value : '');
          status.textContent = area.value.trim() ? T.noteSaved[locale] : '';
        }, 400);
      });
      details.append(summary, area, status);
      const guide = guidanceBox(li, locale);
      li.append(details, guide);
      added.push(details, guide);
    });
    return () => {
      for (const el of added) el.remove();
    };
  }, [locale, pathname]);
}
