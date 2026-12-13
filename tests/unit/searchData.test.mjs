import { describe, expect, it } from 'vitest';
import { cannibalised, gaRows, gscRows, opportunities, report, totals, windows } from '../../scripts/seo/lib/searchData.mjs';

const row = (query, path, impressions, position, ctr = 0.01) => ({
  query,
  page: `https://textbook.com.pk${path}`,
  impressions,
  position,
  ctr,
  clicks: Math.round(impressions * ctr),
});

describe('search review helpers', () => {
  it('builds two adjacent 28 day windows', () => {
    expect(windows('2026-12-10')).toEqual({
      current: { startDate: '2026-11-13', endDate: '2026-12-10' },
      previous: { startDate: '2026-10-16', endDate: '2026-11-12' },
    });
  });

  it('names API dimensions and metrics', () => {
    expect(gscRows({ rows: [{ keys: ['a', 'b'], clicks: 1, impressions: 2, ctr: 0.5, position: 3 }] }, ['query', 'page'])[0]).toMatchObject({ query: 'a', page: 'b' });
    expect(gaRows({ dimensionHeaders: [{ name: 'landingPage' }], metricHeaders: [{ name: 'sessions' }], rows: [{ dimensionValues: [{ value: '/' }], metricValues: [{ value: '7' }] }] })).toEqual([{ landingPage: '/', sessions: 7 }]);
    expect(gscRows({}, ['query'])).toEqual([]);
  });

  it('weights position by impressions and recomputes CTR', () => {
    const t = totals([row('a', '/a/', 100, 1, 0.1), row('b', '/b/', 300, 9, 0)]);
    expect(t.ctr).toBeCloseTo(0.025);
    expect(t.position).toBeCloseTo(7);
  });

  it('bands non-branded pairs above the impression floor', () => {
    const o = opportunities([
      row('piaget stages', '/a/', 200, 2),
      row('b ed notes', '/b/', 90, 14),
      row('textbook.com.pk', '/', 500, 1),
      row('rare', '/c/', 3, 12),
    ]);
    expect(o.ctrBleed.map((r) => r.query)).toEqual(['piaget stages']);
    expect(o.strikingDistance.map((r) => r.query)).toEqual(['b ed notes']);
  });

  it('separates a language pair from competing pages', () => {
    const out = cannibalised([
      row('x', '/course/u1/', 100, 5),
      row('x', '/ur/course/u1/', 60, 8),
      row('y', '/course/u1/', 100, 5),
      row('y', '/course/u2/', 50, 9),
      row('z', '/course/u1/', 500, 5),
      row('z', '/course/u2/', 25, 9),
    ]);
    expect(out.map((c) => [c.query, c.kind])).toEqual([['x', 'locale pair'], ['y', 'competing pages']]);
  });

  it('writes a report with empty sections', () => {
    const text = report({ range: windows('2026-12-10'), current: [], previous: [], queryPage: [], landing: [] });
    expect(text).toContain('Striking distance');
    expect(text).toContain('_None._');
  });
});
