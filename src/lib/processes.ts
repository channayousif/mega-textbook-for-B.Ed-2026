/** The Processes page (Feature 042): rows the crew pushes from scripts/crew/processes.mjs. */
import groups from '../../ops/processes.json';

export type ProcessState = 'ok' | 'waiting' | 'late' | 'failed' | 'setup' | 'off' | 'untracked';
export type ProcessRow = {
  id: string; name_en: string; name_ur: string; grp: string; starts: 'auto' | 'hand' | 'you'; schedule_en: string; schedule_ur: string;
  state: ProcessState; detail: string | null; waiting: number; last_run: string | null; next_run: string | null; page: string | null; position: number; snapshot_at: string;
};
type Two = { en: string; ur: string };

export const STATE_LABEL: Record<ProcessState, Two> = {
  failed: { en: 'Failed', ur: 'ناکام' }, late: { en: 'Late', ur: 'تاخیر' }, setup: { en: 'Needs setup', ur: 'سیٹ اپ باقی' },
  untracked: { en: 'Not tracked yet', ur: 'ریکارڈ نہیں' },
  waiting: { en: 'Waiting for you', ur: 'آپ کا انتظار' }, off: { en: 'Switched off', ur: 'بند' }, ok: { en: 'Working', ur: 'ٹھیک' },
};
export const STARTS_LABEL: Record<ProcessRow['starts'], Two> = {
  auto: { en: 'By itself', ur: 'خود بخود' }, hand: { en: 'By hand in a session', ur: 'سیشن میں ہاتھ سے' }, you: { en: 'By you', ur: 'آپ' },
};
const ORDER: ProcessState[] = ['failed', 'late', 'setup', 'waiting', 'untracked', 'off', 'ok'];
export const needsAttention = (r: ProcessRow): boolean => ['failed', 'late', 'setup', 'waiting'].includes(r.state);

/** What needs attention first, worst first; then everything, by group. */
export function arrange(rows: ProcessRow[]): { attention: ProcessRow[]; groups: { id: string; title: Two; rows: ProcessRow[] }[] } {
  const sorted = [...rows].sort((a, b) => a.position - b.position);
  const titles = groups.groups as Record<string, Two>;
  const ids = [...Object.keys(titles), ...new Set(sorted.map((r) => r.grp).filter((g) => !titles[g]))];
  return {
    attention: sorted.filter(needsAttention).sort((a, b) => ORDER.indexOf(a.state) - ORDER.indexOf(b.state)),
    groups: ids.map((id) => ({ id, title: titles[id] ?? { en: id, ur: id }, rows: sorted.filter((r) => r.grp === id) })).filter((g) => g.rows.length),
  };
}

/** A time in Pakistan, or a dash. */
export function when(iso: string | null, locale: 'en' | 'ur'): string {
  if (!iso || Number.isNaN(Date.parse(iso))) return '-';
  return new Date(iso).toLocaleString(locale === 'ur' ? 'ur-PK' : 'en-GB', { timeZone: 'Asia/Karachi', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
}
