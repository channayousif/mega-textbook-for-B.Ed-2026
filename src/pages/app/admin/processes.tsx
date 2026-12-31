import React, { useCallback, useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import OwnerConsoleGuard from '@site/src/components/OwnerConsoleGuard';
import AppDashboardShell from '@site/src/components/AppDashboardShell';
import { PageHeader } from '@site/src/components/ui';
import { getSupabase } from '@site/src/lib/supabase';
import { STALE_MINUTES, minutesSince } from '@site/src/lib/ownerDecisions';
import { STARTS_LABEL, STATE_LABEL, arrange, when, type ProcessRow, type ProcessState } from '@site/src/lib/processes';

// Processes (Feature 042): every scheduled job, when it last ran and what it waits for. Reads only; the crew
// pushes the rows with the Decisions list. Nothing is started or stopped from here.

const BADGE: Record<ProcessState, string> = { failed: 'danger', late: 'warning', setup: 'warning', waiting: 'info', off: 'secondary', untracked: 'secondary', ok: 'success' };
const T = {
  title: { en: 'Processes', ur: 'تمام کام' },
  lead: { en: 'Every scheduled job: when it last ran, when it runs next, and what it waits for. Times are Pakistan time.', ur: 'ہر طے شدہ کام: آخری بار کب چلا، اگلی بار کب چلے گا، اور کس چیز کا انتظار ہے۔ اوقات پاکستان کے ہیں۔' },
  home: { en: 'Admin dashboard', ur: 'منتظم کا ڈیش بورڈ' },
  attention: { en: 'Needs attention', ur: 'توجہ چاہیے' },
  allWell: { en: 'Nothing needs attention.', ur: 'کسی کام کو توجہ کی ضرورت نہیں۔' },
  none: { en: 'The crew has not sent a list yet.', ur: 'کریو نے ابھی فہرست نہیں بھیجی۔' },
  loading: { en: 'Loading.', ur: 'لوڈ ہو رہا ہے۔' },
  process: { en: 'Process', ur: 'کام' }, state: { en: 'State', ur: 'حالت' }, schedule: { en: 'When', ur: 'کب' }, starts: { en: 'Starts', ur: 'کون چلاتا ہے' },
  last: { en: 'Last run', ur: 'آخری بار' }, next: { en: 'Next', ur: 'اگلی بار' }, open: { en: 'Open', ur: 'کھولیں' },
} as const;

function Processes(): React.ReactElement {
  const { i18n } = useDocusaurusContext();
  const l = i18n.currentLocale === 'ur' ? 'ur' : 'en';
  const [rows, setRows] = useState<ProcessRow[] | null>(null);
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    const db = await getSupabase(); if (!db) return;
    const { data, error: e } = await db.from('process_status').select('*').order('position');
    if (e) { setError(e.message); return; }
    setError(''); setRows((data ?? []) as ProcessRow[]);
  }, []);
  useEffect(() => { void load(); const t = window.setInterval(() => void load(), 60_000); return () => window.clearInterval(t); }, [load]);

  const { attention, groups } = arrange(rows ?? []);
  const age = minutesSince(rows?.reduce<string | null>((m, r) => (!m || r.snapshot_at > m ? r.snapshot_at : m), null));
  const name = (r: ProcessRow) => (l === 'ur' ? r.name_ur : r.name_en);
  const badge = (r: ProcessRow) => <span className={`badge badge--${BADGE[r.state]}`}>{STATE_LABEL[r.state][l]}</span>;
  return <div className="app-page-body" dir={l === 'ur' ? 'rtl' : 'ltr'}><p><Link to="/app/admin/">{T.home[l]}</Link></p>
    <PageHeader title={T.title[l]} icon="history" lead={T.lead[l]} />
    {error && <div className="alert alert--danger" role="alert">{error}</div>}
    {!rows && !error && <p>{T.loading[l]}</p>}
    {rows?.length === 0 && <div className="work-panel"><p>{T.none[l]}</p></div>}
    {age !== null && (age > STALE_MINUTES
      ? <div className="alert alert--danger" role="alert">{l === 'ur' ? `یہ فہرست ${age} منٹ پرانی ہے۔ ممکن ہے کریو رک گیا ہو، اس لیے نیچے کی حالت پرانی ہو سکتی ہے۔` : `This list is ${age} minutes old. The crew may have stopped, so the states below may be out of date.`}</div>
      : <p>{l === 'ur' ? `${age} منٹ پہلے تازہ ہوئی۔` : `Updated ${age} min ago.`}</p>)}
    {rows && rows.length > 0 && <section aria-labelledby="needs-attention"><h2 id="needs-attention">{T.attention[l]} ({attention.length})</h2>
      {attention.length === 0 ? <p>{T.allWell[l]}</p> : <ul>{attention.map((r) => <li key={r.id} className="margin-bottom--sm">
        {badge(r)} <strong>{name(r)}</strong>{r.detail && <>: <bdi lang="en">{r.detail}</bdi></>}
        {r.page && <> <Link to={r.page} style={{ textDecoration: 'underline' }} aria-label={`${T.open[l]}: ${name(r)}`}>{T.open[l]}</Link></>}
      </li>)}</ul>}
    </section>}
    {groups.map((g) => <section key={g.id} aria-labelledby={`group-${g.id}`}><h2 id={`group-${g.id}`}>{g.title[l]}</h2>
      <div className="table-scroll" tabIndex={0} role="region" aria-label={g.title[l]}><table>
        <thead><tr><th>{T.process[l]}</th><th>{T.state[l]}</th><th>{T.last[l]}</th><th>{T.next[l]}</th><th>{T.schedule[l]}</th><th>{T.starts[l]}</th></tr></thead>
        <tbody>{g.rows.map((r) => <tr key={r.id}>
          <th scope="row" style={{ textAlign: 'start' }}>{r.page ? <Link to={r.page} style={{ textDecoration: 'underline' }}>{name(r)}</Link> : name(r)}</th>
          <td>{badge(r)}{r.state === 'untracked' && r.detail && <div><small><bdi lang="en">{r.detail}</bdi></small></div>}</td>
          <td>{when(r.last_run, l)}</td><td>{when(r.next_run, l)}</td><td>{l === 'ur' ? r.schedule_ur : r.schedule_en}</td><td>{STARTS_LABEL[r.starts][l]}</td>
        </tr>)}</tbody>
      </table></div>
    </section>)}
  </div>;
}

export default function AdminProcessesPage(): React.ReactElement {
  const { i18n } = useDocusaurusContext();
  return <Layout title={T.title[i18n.currentLocale === 'ur' ? 'ur' : 'en']}>
    <AppDashboardShell><OwnerConsoleGuard><Processes /></OwnerConsoleGuard></AppDashboardShell>
  </Layout>;
}
