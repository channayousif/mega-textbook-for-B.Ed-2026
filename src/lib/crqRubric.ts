/**
 * Pure helpers for the licence CRQ workspace (src/components/CrqWorkspace.tsx).
 *
 * A licence practice page (Feature 024 contract, specs/024-licence-topic-design/contracts/licence-page.md)
 * lists `### CRQ n` / `### ERQ 1` items under `## Practice questions` and a rubric table of
 * `| Criterion | Marks |` rows for each under `## Answers and marking guidance`. The workspace reads
 * those rows from the rendered page and lets a reader score their own answer against them. These
 * helpers hold the parts that need no DOM, so they can be unit tested.
 */

export type RubricRowInput = { criterion: string; marks: string; part?: string | null };
export type RubricItem = { criterion: string; max: number; part: string | null };

/** `### CRQ 3 - تعمیری جوابی سوال` -> `CRQ 3`; anything that is not a gate marker -> null. */
export function itemLabel(headingText: string): string | null {
  const m = /^\s*(CRQ|ERQ)\s+(\d+)\b/.exec(headingText);
  return m ? `${m[1]} ${m[2]}` : null;
}

/** The whole-number marks in a rubric cell ("4", "12", "۴"), or null when the cell holds none. */
export function parseMarks(cell: string): number | null {
  const western = cell.replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0)).replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
  const m = /^\s*(\d+)\s*$/.exec(western);
  if (!m) return null;
  const n = Number(m[1]);
  return n > 0 ? n : null;
}

/** Keeps only rows with a criterion and a positive whole number of marks. */
export function buildRubric(rows: readonly RubricRowInput[]): RubricItem[] {
  const items: RubricItem[] = [];
  for (const row of rows) {
    const criterion = row.criterion.trim().replace(/\s+/g, ' ');
    const max = parseMarks(row.marks);
    if (!criterion || max === null) continue;
    items.push({ criterion, max, part: row.part ? row.part.trim() : null });
  }
  return items;
}

/**
 * A bold rubric label such as `1. Definition of society (4 marks)`, `(a) 15 marks.` or
 * `(الف) 15 نمبر۔`, used where a page gives its rubric as bold lines instead of a table. Returns the
 * label without its marks and the marks, or null when the label carries no marks.
 */
export function splitMarkedLine(text: string): { criterion: string; marks: string } | null {
  const clean = text.trim().replace(/\s+/g, ' ');
  const m = /^(.*?)\s*\(?\s*([0-9\u06F0-\u06F9\u0660-\u0669]+)\s*(?:marks?|نمبر)\s*\)?\s*[.\u06D4:]?\s*$/i.exec(clean);
  if (!m || !m[1]) return null;
  return { criterion: m[1], marks: m[2] };
}

/** The first sentence of a rubric note, so a bold label like `(a)` keeps its meaning in the table. */
export function firstSentence(text: string, limit = 160): string {
  const clean = text.trim().replace(/\s+/g, ' ');
  const m = /^(.+?[.\u06D4])(\s|$)/.exec(clean);
  const sentence = m ? m[1] : clean;
  return sentence.length > limit ? `${sentence.slice(0, limit - 3).trimEnd()}...` : sentence;
}

/** Which table column holds the marks: the header "Marks" or "نمبر", else the second column. */
export function marksColumn(headers: readonly string[]): number {
  const i = headers.findIndex((h) => /^(marks?|نمبر)$/i.test(h.trim()));
  return i >= 0 ? i : 1;
}

export function maxTotal(items: readonly RubricItem[]): number {
  return items.reduce((sum, item) => sum + item.max, 0);
}

/** Clamps a typed score to 0..max, whole marks only; anything unreadable counts as 0. */
export function clampScore(value: unknown, max: number): number {
  const n = typeof value === 'number' ? value : Number(String(value ?? '').trim());
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.min(max, Math.floor(n));
}

/**
 * One storage id per rubric row, built from its part and criterion text rather than its position,
 * so adding or reordering a row never moves a reader's marks to another criterion. A repeated row
 * gets a number.
 */
export function rowIds(items: readonly RubricItem[]): string[] {
  const seen = new Map<string, number>();
  return items.map((item) => {
    const base = `${item.part ?? ''}|${item.criterion}`;
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return n > 1 ? `${base}|${n}` : base;
  });
}

/** Saved marks as `{ rowId: marks }`; anything unreadable counts as no marks. */
export function parseScores(raw: string | null): Record<string, number> {
  try {
    const value: unknown = JSON.parse(raw ?? '');
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    return Object.fromEntries(Object.entries(value).filter((e): e is [string, number] => typeof e[1] === 'number'));
  } catch {
    return {};
  }
}

/** The reader's total: each saved score clamped to its row's maximum. */
export function scoreTotal(items: readonly RubricItem[], scores: Readonly<Record<string, number>>): number {
  const ids = rowIds(items);
  return items.reduce((sum, item, i) => sum + clampScore(scores[ids[i]], item.max), 0);
}

const pagePath = (pathname: string): string => pathname.replace(/\/+$/, '');

/** The written answer is shared by both languages of a page, so switching language keeps it. */
export function answerKey(pathname: string, label: string): string {
  return `crq-answer:${pagePath(pathname).replace(/^\/ur(?=\/)/, '')}:${label}`;
}

/** Marks stay per language: they are keyed by criterion text, which differs between the two. */
export function scoreKey(pathname: string, label: string): string {
  return `crq-score:${pagePath(pathname)}:${label}`;
}

export function wordCount(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}
