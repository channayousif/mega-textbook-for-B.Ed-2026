import { describe, it, expect } from 'vitest';
import { windowFor, rowsOf, retentionAt, recipeLabel, cohortTable, renderTable, assertOutsideRepo, videoRow, LAG_DAYS } from '../../scripts/notebook-studio/teaser-analytics.mjs';

// Fixtures only: no network, and no real figures (the repository is public).
const TODAY = new Date('2026-12-30T10:00:00Z');

describe('teaser analytics: windows', () => {
  it('runs a window from the publication day and marks it complete once the data lag has passed', () => {
    const w = windowFor('2026-12-10T09:00:00Z', 7, TODAY);
    expect(w).toEqual({ start: '2026-12-10', end: '2026-12-16', complete: true, usable: true });
  });
  it('clips a window that is still filling in to the newest day the API has', () => {
    const w = windowFor('2026-12-26T09:00:00Z', 7, TODAY);
    expect(w.complete).toBe(false);
    expect(w.end).toBe(`2026-12-${30 - LAG_DAYS}`);
  });
  it('marks a video published inside the data lag as not usable yet', () => {
    expect(windowFor('2026-12-29T09:00:00Z', 7, TODAY).usable).toBe(false);
  });
});

describe('teaser analytics: parsing', () => {
  it('turns an Analytics response into rows keyed by column name', () => {
    const body = { columnHeaders: [{ name: 'views' }, { name: 'engagedViews' }], rows: [[40, 25]] };
    expect(rowsOf(body)).toEqual([{ views: 40, engagedViews: 25 }]);
    expect(rowsOf({})).toEqual([]);
  });
  it('reads retention at the nearest curve point', () => {
    const curve = [0, 0.05, 0.1, 0.25, 0.5].map((r, i) => ({ elapsedVideoTimeRatio: r, audienceWatchRatio: 1 - i * 0.1 }));
    expect(retentionAt(curve, 0.1)).toBeCloseTo(0.8);
    expect(retentionAt(curve, 0.26)).toBeCloseTo(0.7);
    expect(retentionAt([], 0.1)).toBeNull();
  });
  it('labels a script by its recipe and the oldest scripts as teaser@1', () => {
    expect(recipeLabel({ recipe: { name: 'teaser', version: 5 } })).toBe('teaser@5');
    expect(recipeLabel({})).toBe('teaser@1');
    expect(recipeLabel(null)).toBe('teaser@1');
  });
});

describe('teaser analytics: cohorts', () => {
  const v = (recipe, views, engaged, avg, subs, r10, r25) => ({ recipe, views, engagedViews: engaged, averageViewPercentage: avg, subscribersGained: subs, r10, r25 });
  it('weights rates by views and groups by recipe', () => {
    const rows = cohortTable([v('teaser@4', 100, 40, 80, 1, 0.7, 0.55), v('teaser@4', 300, 120, 60, 1, 0.6, 0.45), v('teaser@5', 200, 120, 75, 3, 0.85, 0.7)]);
    const t4 = rows.find((r) => r.recipe === 'teaser@4');
    expect(t4.videos).toBe(2);
    expect(t4.views).toBe(400);
    expect(t4.engagedPerView).toBeCloseTo(0.4);
    expect(t4.averageViewPercentage).toBeCloseTo(65); // (80*100 + 60*300) / 400
    expect(t4.subscribersPer1000Views).toBeCloseTo(5);
    expect(rows.find((r) => r.recipe === 'teaser@5').subscribersPer1000Views).toBeCloseTo(15);
  });
  it('leaves videos under the view floor out of the retention mean', () => {
    const rows = cohortTable([v('teaser@5', 100, 50, 70, 0, 0.8, 0.6), v('teaser@5', 5, 5, 100, 0, 0.1, 0.1)], { minViews: 20 });
    expect(rows[0].videosWithRetention).toBe(1);
    expect(rows[0].retentionAt10).toBeCloseTo(0.8);
  });
  it('orders recipes naturally and renders a table with every group', () => {
    const rows = cohortTable([v('teaser@10', 1, 0, 0, 0, null, null), v('teaser@5', 1, 0, 0, 0, null, null)]);
    expect(rows.map((r) => r.recipe)).toEqual(['teaser@5', 'teaser@10']);
    expect(renderTable(rows)).toMatch(/teaser@5[\s\S]*teaser@10/);
    expect(renderTable([])).toMatch(/recipe/);
  });
});

describe('teaser analytics: privacy and requests', () => {
  it('refuses to write inside the repository and allows the cache directory', () => {
    expect(() => assertOutsideRepo('/repo/specs/x.json', '/repo')).toThrow(/inside the repository/);
    expect(() => assertOutsideRepo('/repo/a/../b.json', '/repo')).toThrow(/inside the repository/);
    expect(() => assertOutsideRepo('/home/u/.cache/mega-book/teaser-analytics/x.json', '/repo')).not.toThrow();
  });
  it('asks for one video over its window and builds a row from the two reports', async () => {
    const calls = [];
    const fetchImpl = async (url) => {
      calls.push(String(url));
      const u = new URL(url);
      const body = u.searchParams.get('dimensions') === 'elapsedVideoTimeRatio'
        ? { columnHeaders: [{ name: 'elapsedVideoTimeRatio' }, { name: 'audienceWatchRatio' }, { name: 'relativeRetentionPerformance' }], rows: [[0.1, 0.8, 0.5], [0.25, 0.6, 0.4]] }
        : u.searchParams.get('dimensions') === 'insightTrafficSourceType' ? { columnHeaders: [{ name: 'insightTrafficSourceType' }, { name: 'views' }], rows: [['YT_SEARCH', 10], ['SHORTS', 40]] }
        : { columnHeaders: [{ name: 'views' }, { name: 'engagedViews' }, { name: 'averageViewPercentage' }, { name: 'subscribersGained' }], rows: [[50, 30, 72.5, 2]] };
      return { ok: true, json: async () => body, text: async () => '' };
    };
    const row = await videoRow('tok', { key: 'x-ur', youtube_id: 'abc', published_at: '2026-12-10T09:00:00Z' }, { recipe: { name: 'teaser', version: 5 } }, { windowDays: 7, today: TODAY, fetchImpl });
    expect(row).toMatchObject({ key: 'x-ur', recipe: 'teaser@5', views: 50, engagedViews: 30, subscribersGained: 2, r10: 0.8, r25: 0.6 });
    expect(Object.entries(row.traffic)).toEqual([['SHORTS', 40], ['YT_SEARCH', 10]]);
    expect(calls).toHaveLength(3);
    for (const c of calls) {
      const u = new URL(c);
      expect(u.searchParams.get('filters')).toBe('video==abc');
      expect(u.searchParams.get('startDate')).toBe('2026-12-10');
      expect(u.searchParams.get('endDate')).toBe('2026-12-16');
    }
    expect(await videoRow('tok', { key: 'y', youtube_id: 'z', published_at: '2026-12-29T00:00:00Z' }, null, { windowDays: 7, today: TODAY, fetchImpl })).toBeNull();
  });
});
