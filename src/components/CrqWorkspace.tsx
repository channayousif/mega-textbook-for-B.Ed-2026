import { useEffect } from 'react';
import {
  answerKey,
  buildRubric,
  clampScore,
  itemLabel,
  marksColumn,
  maxTotal,
  parseScores,
  rowIds,
  scoreKey,
  scoreTotal,
  splitMarkedLine,
  firstSentence,
  wordCount,
  type RubricItem,
  type RubricRowInput,
} from '@site/src/lib/crqRubric';

/**
 * CRQ workspace for licence practice pages (2026-12-29, owner request after the
 * sindhteachinglicense.com review).
 *
 * Under each `### CRQ n` and `### ERQ 1` in `## Practice questions` it adds two controls:
 * a box to write the answer, and "Mark it with the rubric", which lists that item's own rubric
 * rows from `## Answers and marking guidance` with a marks box per criterion and a running total.
 *
 * Same approach as useAnswerNotes in ReadingTools: a vanilla-DOM pass over the rendered MDX, so no
 * content file changes and no G3/G5 review evidence goes stale. It shows only what the page's
 * answers section already publishes (licence rubrics are public by design, Feature 024; see
 * src/remark/withhold-answers.mjs). Everything stays in this browser's localStorage: nothing is
 * sent to Supabase, so there is no new table, RLS policy or privacy notice. Hidden in print.
 */

type Locale = 'en' | 'ur';

const T = {
  write: { en: 'Write your answer', ur: 'اپنا جواب لکھیں' },
  placeholder: {
    en: 'Write your answer here, as you would in the test. It is saved only on this device.',
    ur: 'یہاں اپنا جواب ویسے ہی لکھیں جیسے امتحان میں لکھیں گے۔ یہ صرف اسی آلے پر محفوظ ہوتا ہے۔',
  },
  saved: { en: 'Saved on this device', ur: 'اس آلے پر محفوظ ہے' },
  words: { en: (n: number) => `${n} words`, ur: (n: number) => `${n} الفاظ` },
  mark: { en: 'Mark it with the rubric', ur: 'معیار کے مطابق نمبر لگائیں' },
  intro: {
    en: 'Read your answer against each criterion and give yourself the marks it earns.',
    ur: 'ہر معیار کے مقابلے میں اپنا جواب پڑھیں اور جتنے نمبر بنتے ہیں وہ خود کو دیں۔',
  },
  criterion: { en: 'Criterion', ur: 'معیار' },
  yourMarks: { en: 'Your marks', ur: 'آپ کے نمبر' },
  outOf: { en: (n: number) => `of ${n}`, ur: (n: number) => `${n} میں سے` },
  total: { en: (s: number, t: number) => `Your score: ${s} of ${t} marks`, ur: (s: number, t: number) => `آپ کا اسکور: ${t} میں سے ${s} نمبر` },
  guidance: { en: 'See the full marking guidance', ur: 'نمبر دہی کی مکمل رہنمائی دیکھیں' },
  clear: { en: 'Clear my marks', ur: 'میرے نمبر صاف کریں' },
} as const;

const clean = (text: string | null | undefined): string => (text ?? '').replace(/[\u200B\u200E\u200F]/g, '').replace(/\s+/g, ' ').trim();

function readStore(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStore(key: string, value: string): void {
  try {
    if (value) window.localStorage.setItem(key, value);
    else window.localStorage.removeItem(key);
  } catch {
    // Storage blocked (private window, quota): the control still works for this visit.
  }
}

/** The elements after `start` up to (not including) the next heading of level <= `stopLevel`. */
function sectionAfter(start: Element, stopLevel: number): Element[] {
  const out: Element[] = [];
  let node = start.nextElementSibling;
  while (node) {
    const m = /^H([1-6])$/.exec(node.tagName);
    if (m && Number(m[1]) <= stopLevel) break;
    out.push(node);
    node = node.nextElementSibling;
  }
  return out;
}

const tablesIn = (el: Element): HTMLTableElement[] => (el.tagName === 'TABLE' ? [el as HTMLTableElement] : Array.from(el.querySelectorAll('table')));

/** A paragraph that is a single bold line, as in `**(a) Weaknesses (20 marks)**`. */
function boldLine(el: Element): string | null {
  if (el.tagName !== 'P') return null;
  const strong = el.querySelector(':scope > strong');
  if (!strong) return null;
  return clean(el.textContent) === clean(strong.textContent) ? clean(strong.textContent) : null;
}

/** A paragraph that opens with bold text, as in `**(a) 15 marks.** Guide definition ...`: the bold part and the rest. */
function leadingBold(el: Element): { label: string; rest: string } | null {
  if (el.tagName !== 'P') return null;
  const first = el.firstElementChild;
  if (!first || first.tagName !== 'STRONG') return null;
  const before = clean(Array.from(el.childNodes).slice(0, Array.from(el.childNodes).indexOf(first)).map((n) => n.textContent ?? '').join(''));
  if (before) return null;
  const label = clean(first.textContent);
  const all = clean(el.textContent);
  return { label, rest: all.startsWith(label) ? all.slice(label.length).trim() : '' };
}

/**
 * Rubric rows for one answers-section item. Pages mix three shapes: plain `| Criterion | Marks |`
 * tables; bold part labels with marks (`**(a) Weaknesses (20 marks)**`) over such tables; and bold
 * part labels with marks and no table (`**1. Definition of society (4 marks)**`, `**(a) 15 marks.**
 * ...`). A marked label with tables under it heads their rows; a marked label with none is a row.
 */
function readRubric(nodes: readonly Element[]): RubricItem[] {
  const rows: RubricRowInput[] = [];
  let part: string | null = null;
  let pending: { row: RubricRowInput; hasTable: boolean } | null = null;
  const flush = () => {
    if (pending && !pending.hasTable) rows.push(pending.row);
    pending = null;
  };
  for (const node of nodes) {
    const lead = leadingBold(node);
    const split = lead ? splitMarkedLine(lead.label) : null;
    if (lead && split) {
      flush();
      const note = lead.rest ? firstSentence(lead.rest) : '';
      pending = { row: { criterion: note ? `${split.criterion} ${note}` : split.criterion, marks: split.marks }, hasTable: false };
      part = lead.label;
      continue;
    }
    const bold = boldLine(node);
    if (bold && !pending && !bold.endsWith(':')) part = bold;
    for (const table of tablesIn(node)) {
      if (pending) pending.hasTable = true;
      const headers = Array.from(table.querySelectorAll('thead th')).map((th) => clean(th.textContent));
      const col = marksColumn(headers);
      for (const tr of Array.from(table.querySelectorAll('tbody tr'))) {
        const cells = Array.from(tr.children).map((td) => clean(td.textContent));
        if (cells.length > col) rows.push({ criterion: cells[0], marks: cells[col], part });
      }
    }
  }
  flush();
  return buildRubric(rows);
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function answerBox(locale: Locale, key: string, label: string): HTMLElement {
  const details = el('details', 'answer-note crq-workspace__answer');
  const summary = el('summary', undefined, T.write[locale]);
  const area = el('textarea', 'answer-note__text');
  area.rows = 8;
  // The answer is shared with the other language's page, so let the text set its own direction.
  area.dir = 'auto';
  area.placeholder = T.placeholder[locale];
  area.setAttribute('aria-label', `${T.write[locale]}: ${label}`);
  const status = el('span', 'answer-note__status');
  status.setAttribute('aria-live', 'polite');
  const show = () => {
    const n = wordCount(area.value);
    status.textContent = n ? `${T.saved[locale]} · ${T.words[locale](n)}` : '';
  };
  area.value = readStore(key) ?? '';
  if (area.value) details.open = true;
  show();
  let timer: number | undefined;
  area.addEventListener('input', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      writeStore(key, area.value.trim() ? area.value : '');
      show();
    }, 400);
  });
  details.append(summary, area, status);
  return details;
}

function markBox(locale: Locale, key: string, label: string, items: RubricItem[], guidanceId: string | null): HTMLElement {
  const details = el('details', 'answer-guide crq-workspace__mark');
  details.append(el('summary', undefined, T.mark[locale]), el('p', 'crq-workspace__intro', T.intro[locale]));
  let scores = parseScores(readStore(key));
  const ids = rowIds(items);
  const max = maxTotal(items);
  const total = el('p', 'crq-workspace__total');
  total.setAttribute('aria-live', 'polite');
  const showTotal = () => { total.textContent = T.total[locale](scoreTotal(items, scores), max); };

  const table = el('table', 'crq-workspace__table');
  const head = el('thead');
  const hr = el('tr');
  hr.append(el('th', undefined, T.criterion[locale]), el('th', undefined, T.yourMarks[locale]));
  head.append(hr);
  const body = el('tbody');
  const inputs: HTMLInputElement[] = [];
  let lastPart: string | null = null;
  items.forEach((item, i) => {
    if (item.part && item.part !== lastPart) {
      const pr = el('tr', 'crq-workspace__part');
      const th = el('th', undefined, item.part);
      th.colSpan = 2;
      th.scope = 'colgroup';
      pr.append(th);
      body.append(pr);
    }
    lastPart = item.part;
    const tr = el('tr');
    const input = el('input', 'crq-workspace__score');
    input.type = 'number';
    input.min = '0';
    input.max = String(item.max);
    input.step = '1';
    input.inputMode = 'numeric';
    input.setAttribute('aria-label', `${item.criterion}: ${T.yourMarks[locale]} ${T.outOf[locale](item.max)}`);
    const saved = clampScore(scores[ids[i]], item.max);
    if (saved > 0) input.value = String(saved);
    input.addEventListener('input', () => {
      const v = clampScore(input.value, item.max);
      if (v > 0) scores[ids[i]] = v;
      else delete scores[ids[i]];
      writeStore(key, Object.keys(scores).length ? JSON.stringify(scores) : '');
      showTotal();
    });
    input.addEventListener('change', () => {
      const v = clampScore(input.value, item.max);
      input.value = v > 0 ? String(v) : '';
    });
    inputs.push(input);
    const cell = el('td', 'crq-workspace__marks');
    cell.append(input, el('span', 'crq-workspace__max', ` ${T.outOf[locale](item.max)}`));
    tr.append(el('td', undefined, item.criterion), cell);
    body.append(tr);
  });
  table.append(head, body);
  table.setAttribute('aria-label', `${T.mark[locale]}: ${label}`);

  const actions = el('p', 'crq-workspace__actions');
  if (guidanceId) {
    const link = el('a', undefined, T.guidance[locale]);
    link.href = `#${guidanceId}`;
    actions.append(link);
  }
  const clear = el('button', 'button button--sm button--secondary', T.clear[locale]);
  clear.type = 'button';
  clear.addEventListener('click', () => {
    scores = {};
    for (const input of inputs) input.value = '';
    writeStore(key, '');
    showTotal();
  });
  actions.append(clear);

  if (Object.keys(scores).length) details.open = true;
  showTotal();
  const wrap = el('div', 'crq-workspace__scroll');
  wrap.append(table);
  details.append(wrap, total, actions);
  return details;
}

/**
 * Adds the workspace under every CRQ/ERQ item of a rendered licence practice page and returns a
 * function that removes it again. Exported separately from the hook so it can be checked on a
 * built page without React.
 */
export function mountCrqWorkspace(root: Element, locale: Locale, pathname: string): () => void {
  const h2s = Array.from(root.querySelectorAll(':scope > h2'));
  const practice = h2s.find((h) => clean(h.textContent).startsWith('Practice questions'));
  const answers = h2s.find((h) => clean(h.textContent).startsWith('Answers and marking guidance'));
  if (!practice) return () => undefined;

  const rubrics = new Map<string, { items: RubricItem[]; id: string | null }>();
  if (answers) {
    for (const h3 of sectionAfter(answers, 2).filter((n) => n.tagName === 'H3')) {
      const label = itemLabel(clean(h3.textContent));
      if (label && !rubrics.has(label)) rubrics.set(label, { items: readRubric(sectionAfter(h3, 3)), id: h3.id || null });
    }
  }

  const added: HTMLElement[] = [];
  for (const h3 of sectionAfter(practice, 2).filter((n) => n.tagName === 'H3')) {
    const label = itemLabel(clean(h3.textContent));
    if (!label) continue;
    const block = sectionAfter(h3, 3);
    const anchor = block.length ? block[block.length - 1] : h3;
    if (anchor.nextElementSibling?.classList.contains('crq-workspace')) continue;
    const wrap = el('div', 'crq-workspace print-hidden');
    wrap.dataset.crq = label;
    wrap.append(answerBox(locale, answerKey(pathname, label), label));
    const rubric = rubrics.get(label);
    if (rubric && rubric.items.length) wrap.append(markBox(locale, scoreKey(pathname, label), label, rubric.items, rubric.id));
    anchor.after(wrap);
    added.push(wrap);
  }
  return () => {
    for (const node of added) node.remove();
  };
}

/** Adds the workspace to a licence practice page. `enabled` is false on every other page. */
export function useCrqWorkspace(locale: Locale, pathname: string, enabled: boolean): void {
  useEffect(() => {
    if (!enabled || typeof document === 'undefined') return undefined;
    const root = document.querySelector('.theme-doc-markdown');
    return root ? mountCrqWorkspace(root, locale, pathname) : undefined;
  }, [locale, pathname, enabled]);
}
