/** Licence-track search titles (SEO review 2026-12-23): src/lib/seoTitle.ts. */
import { describe, it, expect } from 'vitest';
import { seoTitle, SEO_TITLE_MAX } from '../../src/lib/seoTitle.ts';
import overrides from '../../src/data/seo-titles.json';

const SITE = 'textbook.com.pk';

describe('seoTitle', () => {
  it('adds the full suffix to a short licence title', () => {
    expect(seoTitle("Bloom's taxonomy", '/licence/pedagogy/a-methods-and-foundations/blooms-taxonomy/', SITE))
      .toBe("Bloom's taxonomy | Sindh Teaching License | textbook.com.pk");
  });

  it('falls back to the shorter suffix, then to the default title', () => {
    const mid = 'Classroom management strategies';
    expect(seoTitle(mid, '/licence/pedagogy/d-assessment-and-test-dev/x/', SITE))
      .toBe(`${mid} | Teaching License | textbook.com.pk`);
    const long = 'D. Classroom Assessment and Test Development and Evaluation';
    expect(seoTitle(long, '/licence/pedagogy/d-assessment-and-test-dev/', SITE)).toBeNull();
  });

  it('leaves degree pages and Urdu pages alone', () => {
    expect(seoTitle('Unit 1', '/semester-1/efmp-301/unit-01/', SITE)).toBeNull();
    expect(seoTitle('لائسنس', '/ur/licence/', SITE)).toBeNull();
  });

  it('uses a hand-written override and keeps every override within the limit', () => {
    expect(seoTitle('Licence track', '/licence/', SITE, overrides))
      .toBe('Sindh Teaching License test: Part II preparation | textbook.com.pk');
    for (const [permalink, title] of Object.entries(overrides)) {
      expect(seoTitle('x', permalink, SITE, overrides)?.length ?? 0, title).toBeLessThanOrEqual(SEO_TITLE_MAX);
    }
  });
});
