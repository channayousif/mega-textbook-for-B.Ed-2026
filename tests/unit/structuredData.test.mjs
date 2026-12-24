import { describe, expect, it } from 'vitest';
import { courseJsonLd, courseListJsonLd, faqJsonLd, siteJsonLd } from '../../src/lib/structuredData.ts';

describe('structured data (#1001)', () => {
  it('names the publisher as an organisation and links the site to its own search page', () => {
    const [org, site] = siteJsonLd('ur', 'd')['@graph'];
    expect(org['@type']).toBe('Organization');
    expect(site.publisher['@id']).toBe(org['@id']);
    expect(site.potentialAction.target.urlTemplate).toBe('https://textbook.com.pk/ur/search/?q={search_term_string}');
  });
  it('repeats each question and answer as shown', () => {
    expect(faqJsonLd('en', [['Q?', 'A.']]).mainEntity).toEqual([{ '@type': 'Question', name: 'Q?', acceptedAnswer: { '@type': 'Answer', text: 'A.' } }]);
  });
  it('points the catalogue at each course page, in order', () => {
    const list = courseListJsonLd('en', [{ code: 'EFMP-301', semester: 1 }, { code: 'GPKS-402', semester: 2 }]).itemListElement;
    expect(list.map((x) => [x.position, x.url])).toEqual([
      [1, 'https://textbook.com.pk/semester-1/efmp-301/course-overview/'], [2, 'https://textbook.com.pk/semester-2/gpks-402/course-overview/']]);
  });
  it('gives a course its name without the page suffix', () => {
    const c = courseJsonLd({ locale: 'en', code: 'EFMP-301', title: 'Educational Psychology - Course Overview', description: 'd', permalink: '/x/' });
    expect(c).toMatchObject({ '@type': 'Course', name: 'Educational Psychology', courseCode: 'EFMP-301', provider: { '@type': 'Organization' } });
  });
});
