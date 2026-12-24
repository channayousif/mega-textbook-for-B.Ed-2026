import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { pageType, vitalParams } from '../../src/lib/webVitals.ts';

describe('speed readings and budgets (#1007)', () => {
  it('groups pages by kind in both languages', () => {
    for (const [p, t] of [['/', 'home'], ['/ur/', 'home'], ['/ur', 'home'], ['/semester-1/efmp-302/unit-01/topic-01/', 'topic'], ['/ur/semester-1/efmp-302/unit-01/', 'unit'],
      ['/semester-1/efmp-302/unit-01/unit-assessment/', 'assessment'], ['/licence/pedagogy/a/', 'licence'], ['/ur/app/login', 'app'], ['/contact/', 'other']]) expect(pageType(p), p).toBe(t);
  });
  it('sends whole numbers and the address the visit started on', () => {
    const start = { href: 'https://textbook.com.pk/', pathname: '/' };
    expect(vitalParams({ name: 'LCP', value: 1234.6, delta: 1234.6, id: 'v6-1', rating: 'good' }, start)).toEqual({ value: 1235, metric_id: 'v6-1', metric_value: 1235, metric_rating: 'good', page_type: 'home', page_location: start.href });
    expect(vitalParams({ name: 'CLS', value: 0.0421, delta: 0.01, id: 'x', rating: 'good' }, start)).toMatchObject({ value: 10, metric_value: 42 });
  });
  it('gives every measured page exactly one weight limit that fails the build', () => {
    const { ci } = JSON.parse(readFileSync('.lighthouserc.json', 'utf8'));
    for (const url of ci.collect.url) {
      const limits = ci.assert.assertMatrix.filter((m) => new RegExp(m.matchingUrlPattern).test(url.replace('localhost', 'localhost:34269')) && m.assertions['total-byte-weight']);
      expect(limits, url).toHaveLength(1);
      expect(limits[0].assertions['total-byte-weight'][0]).toBe('error');
    }
    expect(readFileSync('.github/workflows/ci.yml', 'utf8')).toMatch(/lhci\/cli@[\d.x]+ autorun\n/);
  });
});
