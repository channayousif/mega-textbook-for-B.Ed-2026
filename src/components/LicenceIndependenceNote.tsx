import React from 'react';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/**
 * Independence note on every licence-track page (SEO review 2026-12-23).
 *
 * The track names STEDA as the body that issues the Sindh Teaching Licence, so readers should
 * also be told plainly that this site is a study resource, not STEDA's official website, and
 * issues nothing. It makes no claim either way about support: the landing page lists STEDA among
 * supporting bodies (LogoCarousel), and only the owner can say what that relationship is.
 * Rendered from the DocItem footer, like LicenceRelevance, so no licence file is edited and the
 * reviewed pages keep their hashed evidence intact.
 */
const NOTE = {
  label: { en: 'About this track', ur: 'اس حصے کے بارے میں' },
  text: {
    en: 'textbook.com.pk is a study resource, not STEDA\'s official website. It does not conduct the licence test or issue teaching licences. For official rules, test dates and results, see',
    ur: 'textbook.com.pk ایک تعلیمی وسیلہ ہے، STEDA کی سرکاری ویب سائٹ نہیں۔ یہ نہ لائسنس ٹیسٹ لیتا ہے نہ تدریسی لائسنس جاری کرتا ہے۔ سرکاری قواعد، ٹیسٹ کی تاریخوں اور نتائج کے لیے دیکھیں',
  },
  link: { en: "STEDA's website", ur: 'STEDA کی ویب سائٹ' },
};

export const STEDA_URL = 'https://steda.gos.pk/';

export default function LicenceIndependenceNote(): React.ReactElement | null {
  const { i18n } = useDocusaurusContext();
  const locale = i18n.currentLocale === 'ur' ? 'ur' : 'en';
  const { pathname } = useLocation();
  const path = pathname.replace(/^\/ur(?=\/)/, '');
  if (!path.startsWith('/licence/') && path !== '/licence') return null;
  return (
    <aside className="alert alert--secondary margin-top--lg" aria-label={NOTE.label[locale]} data-testid="licence-independence-note">
      <p className="margin-bottom--none">
        {NOTE.text[locale]}{' '}
        <a href={STEDA_URL} target="_blank" rel="noopener noreferrer">{NOTE.link[locale]}</a>
        {locale === 'ur' ? '۔' : '.'}
      </p>
    </aside>
  );
}
