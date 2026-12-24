import React, { useCallback, useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import OwnerConsoleGuard from '@site/src/components/OwnerConsoleGuard';
import AppDashboardShell from '@site/src/components/AppDashboardShell';
import LoadingMark from '@site/src/components/ui/LoadingMark';
import { EmptyState, PageHeader, Panel, StatusPill } from '@site/src/components/ui';
import { deleteContactMessage, fetchContactMessages, setAnswered, type ContactMessageRow } from '@site/src/lib/contact';

/** Contact form messages (#1008). Row-level security (0064) decides who reads them; this page is convenience. */
const T = {
  en: { title: 'Messages', sub: 'Sent from the contact page. Each is also emailed. Kept for 12 months.', none: 'No messages yet.', loading: 'Loading messages…', failed: 'The messages could not be loaded or changed. Try again.', answered: 'Answered', waiting: 'Waiting', notEmailed: 'Not emailed', reply: 'Reply by email', mark: 'Mark as answered', unmark: 'Mark as waiting', del: 'Delete', sure: 'Delete this message for good?' },
  ur: { title: 'پیغامات', sub: 'رابطہ کے صفحے سے بھیجے گئے۔ ہر پیغام ای میل بھی ہوتا ہے۔ 12 ماہ تک رکھے جاتے ہیں۔', none: 'ابھی کوئی پیغام نہیں۔', loading: 'پیغامات لوڈ ہو رہے ہیں…', failed: 'پیغامات لوڈ یا تبدیل نہیں ہو سکے۔ دوبارہ کوشش کریں۔', answered: 'جواب دے دیا', waiting: 'منتظر', notEmailed: 'ای میل نہیں ہوا', reply: 'ای میل سے جواب دیں', mark: 'جواب دیا گیا نشان لگائیں', unmark: 'منتظر نشان لگائیں', del: 'حذف کریں', sure: 'کیا یہ پیغام ہمیشہ کے لیے حذف کریں؟' },
};

function Messages(): React.ReactElement {
  const { i18n } = useDocusaurusContext();
  const t = i18n.currentLocale === 'ur' ? T.ur : T.en;
  const [rows, setRows] = useState<ContactMessageRow[] | null>(null);
  const [failed, setFailed] = useState(false);
  const load = useCallback(async () => {
    try { setRows(await fetchContactMessages()); setFailed(false); } catch { setRows((r) => r ?? []); setFailed(true); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  const act = (fn: () => Promise<void>) => async () => { try { await fn(); } catch { setFailed(true); return; } await load(); };

  return (
    <div className="app-page-body" dir={i18n.currentLocale === 'ur' ? 'rtl' : 'ltr'}>
      <PageHeader title={t.title} icon="feedback" lead={t.sub} />
      {failed && <div className="alert alert--danger" role="alert">{t.failed}</div>}
      {rows === null ? <LoadingMark label={t.loading} /> : rows.length === 0 ? (!failed && <EmptyState title={t.none} />) : rows.map((m) => (
        <Panel key={m.id} title={m.name}>
          <div data-testid="contact-message">
            <p>
              <StatusPill tone={m.answered_at ? 'success' : 'pending'}>{m.answered_at ? t.answered : t.waiting}</StatusPill>{' '}
              {!m.emailed && <StatusPill tone="warning">{t.notEmailed}</StatusPill>}{' '}
              <bdi>{m.email}</bdi> · <time dateTime={m.created_at}>{new Date(m.created_at).toLocaleString(i18n.currentLocale === 'ur' ? 'ur-PK' : 'en-GB', { timeZone: 'Asia/Karachi', dateStyle: 'medium', timeStyle: 'short' })}</time>
            </p>
            <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }} dir="auto">{m.message}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <a className="button button--primary button--sm" href={`mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent('textbook.com.pk')}`}>{t.reply}</a>
              <button type="button" className="button button--secondary button--sm" onClick={act(() => setAnswered(m.id, !m.answered_at))}>{m.answered_at ? t.unmark : t.mark}</button>
              <button type="button" className="button button--danger button--sm" onClick={() => { if (window.confirm(t.sure)) void act(() => deleteContactMessage(m.id))(); }}>{t.del}</button>
            </div>
          </div>
        </Panel>
      ))}
    </div>
  );
}

export default function MessagesPage(): React.ReactElement {
  return (
    <Layout title="Admin: contact messages">
      <AppDashboardShell><OwnerConsoleGuard><Messages /></OwnerConsoleGuard></AppDashboardShell>
    </Layout>
  );
}
