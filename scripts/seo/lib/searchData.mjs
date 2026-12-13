// Pure helpers for the Search Console and GA4 review (no network, no files).
// Methods adapted from surendranb/search-seo-skills and google-analytics-skills (MIT).

export const WINDOW_DAYS = 28;
export const MIN_IMPRESSIONS = 20;

// "textbook" alone is an ordinary search word here, so only the domain counts as the brand.
export const BRAND = /textbook\s*\.?\s*com\s*\.?\s*pk|textbookcompk|textbook\s*\.\s*pk/i;

export function addDays(iso, days) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Two equal windows ending on the newest settled day, so weekdays match. */
export function windows(end, days = WINDOW_DAYS) {
  return {
    current: { startDate: addDays(end, 1 - days), endDate: end },
    previous: { startDate: addDays(end, 1 - 2 * days), endDate: addDays(end, -days) },
  };
}

/** Search Console rows with named dimensions. */
export function gscRows(json, dimensions) {
  return (json.rows ?? []).map((r) => ({
    ...Object.fromEntries(dimensions.map((d, i) => [d, r.keys?.[i]])),
    clicks: r.clicks,
    impressions: r.impressions,
    ctr: r.ctr,
    position: r.position,
  }));
}

/** GA4 runReport rows with named dimensions and numeric metrics. */
export function gaRows(json) {
  const dims = (json.dimensionHeaders ?? []).map((h) => h.name);
  const metrics = (json.metricHeaders ?? []).map((h) => h.name);
  return (json.rows ?? []).map((r) => ({
    ...Object.fromEntries(dims.map((d, i) => [d, r.dimensionValues[i].value])),
    ...Object.fromEntries(metrics.map((m, i) => [m, Number(r.metricValues[i].value)])),
  }));
}

/** Totals recomputed from sums; position is weighted by impressions. */
export function totals(rows) {
  const clicks = rows.reduce((n, r) => n + r.clicks, 0);
  const impressions = rows.reduce((n, r) => n + r.impressions, 0);
  const weighted = rows.reduce((n, r) => n + r.position * r.impressions, 0);
  return {
    clicks,
    impressions,
    ctr: impressions ? clicks / impressions : 0,
    position: impressions ? weighted / impressions : 0,
  };
}

const localeOf = (url) => (new URL(url).pathname.startsWith('/ur/') ? 'ur' : 'en');
const unlocalised = (url) => new URL(url).pathname.replace(/^\/ur\//, '/');

/** Band the non-branded (query, page) pairs that have enough impressions to judge. */
export function opportunities(queryPage, minImpressions = MIN_IMPRESSIONS) {
  const rows = queryPage
    .filter((r) => r.impressions >= minImpressions && !BRAND.test(r.query))
    .sort((a, b) => b.impressions - a.impressions);
  return {
    ctrBleed: rows.filter((r) => r.position <= 3 && r.ctr < 0.025),
    pageOne: rows.filter((r) => r.position > 3 && r.position <= 10 && r.ctr < 0.02),
    strikingDistance: rows.filter((r) => r.position > 10 && r.position <= 20),
  };
}

/** Queries where a second URL takes a real share of impressions. */
export function cannibalised(queryPage, minImpressions = MIN_IMPRESSIONS) {
  const byQuery = new Map();
  for (const r of queryPage) {
    if (BRAND.test(r.query)) continue;
    byQuery.set(r.query, [...(byQuery.get(r.query) ?? []), r]);
  }
  const out = [];
  for (const [query, rows] of byQuery) {
    const total = rows.reduce((n, r) => n + r.impressions, 0);
    const real = rows
      .filter((r) => r.impressions >= minImpressions && r.impressions / total >= 0.1)
      .sort((a, b) => b.impressions - a.impressions);
    if (real.length < 2) continue;
    const sameDoc = new Set(real.map((r) => unlocalised(r.page))).size === 1;
    const mixed = new Set(real.map((r) => localeOf(r.page))).size > 1;
    // The same document in two languages is an hreflang question, not competing content.
    out.push({ query, total, kind: sameDoc && mixed ? 'locale pair' : 'competing pages', pages: real });
  }
  return out.sort((a, b) => b.total - a.total);
}

const pct = (n) => `${(n * 100).toFixed(1)}%`;
const path = (url) => new URL(url).pathname;
const cell = (s) => String(s).replace(/\|/g, '\\|');
const table = (head, rows) =>
  rows.length
    ? [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n')
    : '_None._';

export function report({ range, current, previous, queryPage, landing }, limit = 25) {
  const now = totals(current);
  const then = totals(previous);
  const o = opportunities(queryPage);
  const pairs = (rows) =>
    table(
      ['Query', 'Page', 'Impressions', 'Clicks', 'CTR', 'Position'],
      rows.slice(0, limit).map((r) => [r.query, path(r.page), r.impressions, r.clicks, pct(r.ctr), r.position.toFixed(1)]),
    );
  return [
    `# Search review, ${range.current.startDate} to ${range.current.endDate}`,
    `Compared with ${range.previous.startDate} to ${range.previous.endDate}. Settled Search Console data.`,
    '## Totals',
    table(
      ['Measure', 'Now', 'Before'],
      [
        ['Clicks', now.clicks, then.clicks],
        ['Impressions', now.impressions, then.impressions],
        ['CTR', pct(now.ctr), pct(then.ctr)],
        ['Position', now.position.toFixed(1), then.position.toFixed(1)],
      ],
    ),
    '## Ranking 1 to 3 but not clicked (rewrite the title or description)',
    pairs(o.ctrBleed),
    '## Page one, few clicks',
    pairs(o.pageOne),
    '## Striking distance, positions 11 to 20 (internal links, page focus)',
    pairs(o.strikingDistance),
    '## One query, several pages',
    table(
      ['Query', 'Kind', 'Pages (impressions)'],
      cannibalised(queryPage)
        .slice(0, limit)
        .map((c) => [c.query, c.kind, c.pages.map((p) => `${path(p.page)} (${p.impressions})`).join(', ')]),
    ),
    '## Organic landing pages (GA4)',
    table(
      ['Page', 'Sessions', 'Engagement'],
      landing.slice(0, limit).map((r) => [r.landingPage, r.sessions, pct(r.engagementRate)]),
    ),
  ].join('\n\n');
}
