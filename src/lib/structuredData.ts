/**
 * schema.org blocks for the pages that had none (#1001). Every value comes from what the page shows:
 * the site is an independent collection, so it is an Organization, never a university.
 * LearningResource for units and topics stays in src/theme/DocItem/Metadata.
 */
import { PUBLISHER, SITE_NAME, SITE_URL } from './brand';

export type Locale = 'en' | 'ur';
type JsonLd = Record<string, unknown>;

const context = 'https://schema.org';
const organization = { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: PUBLISHER, url: `${SITE_URL}/` };
const home = (locale: Locale): string => `${SITE_URL}${locale === 'ur' ? '/ur/' : '/'}`;

/** The landing page: who publishes the site, and the site itself with its search page. */
export function siteJsonLd(locale: Locale, description: string): JsonLd {
  return {
    '@context': context,
    '@graph': [
      { ...organization, logo: `${SITE_URL}/img/kit/icon-512.png` },
      {
        '@type': 'WebSite',
        '@id': `${home(locale)}#website`,
        name: SITE_NAME,
        url: home(locale),
        description,
        inLanguage: locale,
        publisher: { '@id': organization['@id'] },
        potentialAction: {
          '@type': 'SearchAction',
          target: { '@type': 'EntryPoint', urlTemplate: `${home(locale)}search/?q={search_term_string}` },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

/** The landing FAQ, word for word as it is shown. */
export function faqJsonLd(locale: Locale, items: readonly (readonly [string, string])[]): JsonLd {
  return {
    '@context': context,
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

/** The catalogue: a list pointing at each course's own page, which carries the Course block. */
export function courseListJsonLd(locale: Locale, courses: readonly { code: string; semester: number }[]): JsonLd {
  return {
    '@context': context,
    '@type': 'ItemList',
    itemListElement: courses.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${home(locale)}semester-${c.semester}/${c.code.toLowerCase()}/course-overview/`,
    })),
  };
}

/** A course overview page. */
export function courseJsonLd({ locale, code, title, description, permalink }: { locale: Locale; code: string; title: string; description?: string; permalink: string }): JsonLd {
  return {
    '@context': context,
    '@type': 'Course',
    courseCode: code,
    name: title.split(' - ')[0],
    description,
    url: `${SITE_URL}${permalink}`,
    inLanguage: locale,
    educationalLevel: 'Undergraduate',
    isAccessibleForFree: true,
    provider: organization,
  };
}
