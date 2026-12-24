import React from 'react';
import Metadata from '@theme-original/DocItem/Metadata';
import Head from '@docusaurus/Head';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { SITE_NAME, PUBLISHER, SITE_URL } from '@site/src/lib/brand';
import { seoDescription } from '@site/src/lib/seoDescription';
import { courseJsonLd } from '@site/src/lib/structuredData';
import seoOverrides from '@site/src/data/seo-descriptions.json';
import { seoTitle } from '@site/src/lib/seoTitle';
import titleOverrides from '@site/src/data/seo-titles.json';

/**
 * Adds schema.org structured data to every doc page (Spec 013, FR-017).
 *
 * The site previously emitted only Docusaurus's automatic BreadcrumbList, so
 * search engines had no signal that these pages are course material at all.
 * `LearningResource` is the type Google documents for educational content, and
 * `isPartOf: Course` ties each unit and topic back to its course.
 *
 * Everything here is derived from front matter the pipeline already validates -
 * nothing new for an author to maintain, and no claim is emitted that the page
 * does not actually support. A page with no `course_code` (the site intro, for
 * instance) gets no LearningResource rather than a fabricated one.
 *
 * The site is an independent textbook collection and learning platform (not a
 * university), so provider/publisher use `Organization`, not
 * `CollegeOrUniversity` - that type would make a false institutional claim.
 *
 * It also shortens the search-result description (SEO audit 2026-12-12). The front-matter text is
 * bound by G2 evidence, so it is never edited: the `description` and `og:description` tags here
 * replace Docusaurus's (react-helmet keeps the last tag of a name) with a hand-written override from
 * src/data/seo-descriptions.json, keyed by permalink, or the automatic cut. The JSON-LD keeps the
 * full text.
 *
 * English licence-track pages also get a search title that names the "Teaching License" test, the
 * spelling searchers and STEDA use (SEO review 2026-12-23, src/lib/seoTitle.ts); the page heading,
 * front matter and URL keep "licence".
 */
export default function MetadataWrapper(props: Record<string, unknown>): React.ReactElement {
  const { metadata, frontMatter } = useDoc() as {
    metadata: { title: string; description?: string; permalink: string; source: string };
    frontMatter: Record<string, unknown>;
  };
  const { i18n } = useDocusaurusContext();
  const locale = i18n.currentLocale === 'ur' ? 'ur' : 'en';

  const courseCode = typeof frontMatter.course_code === 'string' ? frontMatter.course_code : null;
  const description = typeof frontMatter.description === 'string' ? frontMatter.description : metadata.description;
  const searchDescription = (seoOverrides as Record<string, string>)[metadata.permalink] ?? seoDescription(description);
  const searchTitle = locale === 'en'
    ? seoTitle(metadata.title, metadata.permalink, SITE_NAME, titleOverrides as Record<string, string>)
    : null;
  const minutes = typeof frontMatter.est_reading_minutes === 'number' ? frontMatter.est_reading_minutes : null;

  // A course overview is also the page of the Course itself (#1001).
  const course = courseCode && metadata.source.endsWith('/course-overview.mdx')
    ? courseJsonLd({ locale, code: courseCode, title: metadata.title, description, permalink: metadata.permalink })
    : null;

  const jsonLd = courseCode
    ? {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: metadata.title,
      description,
      inLanguage: locale,
      url: `${SITE_URL}${metadata.permalink}`,
      isAccessibleForFree: true,
      learningResourceType: frontMatter.topic_no ? 'Lesson' : 'Unit',
      educationalLevel: 'Undergraduate',
      ...(minutes ? { timeRequired: `PT${minutes}M` } : {}),
      provider: { '@type': 'Organization', name: PUBLISHER },
      isPartOf: {
        '@type': 'Course',
        courseCode,
        name: courseCode,
        provider: { '@type': 'Organization', name: PUBLISHER },
      },
    }
    : {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: locale,
        publisher: { '@type': 'Organization', name: PUBLISHER },
    };

  return (
    <>
      <Metadata {...props} />
      <Head>
        {searchTitle && <title>{searchTitle}</title>}
        {searchTitle && <meta property="og:title" content={searchTitle} />}
        {searchDescription && <meta name="description" content={searchDescription} />}
        {searchDescription && <meta property="og:description" content={searchDescription} />}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        {course && <script type="application/ld+json">{JSON.stringify(course)}</script>}
      </Head>
    </>
  );
}
