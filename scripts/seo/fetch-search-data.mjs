// Read-only pull from Google Search Console and GA4, then a review draft.
// Run by hand: node scripts/seo/fetch-search-data.mjs
// Needs a service account added as a restricted user (Search Console) and a Viewer (GA4).
// The repository is public: everything this writes stays under ~/.cache, never in git.
import { createSign } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { addDays, gaRows, gscRows, report, windows } from './lib/searchData.mjs';

if (existsSync('.env.local')) process.loadEnvFile('.env.local');
const keyFile = process.env.SEO_SA_KEY ?? join(homedir(), '.config/textbook-seo/sa.json');
const site = process.env.GSC_SITE ?? 'sc-domain:textbook.com.pk';
// The crew's checkout has no .env.local, so the property number may also stand beside the key.
const configFile = join(homedir(), '.config/textbook-seo/config.json');
const property = process.env.GA4_PROPERTY_ID ?? (existsSync(configFile) ? JSON.parse(readFileSync(configFile, 'utf8')).ga4_property_id : undefined);

if (!existsSync(keyFile)) {
  console.error(`No service account key at ${keyFile}. See .claude/skills/textbook-seo/reference.md.`);
  process.exit(2);
}
const key = JSON.parse(readFileSync(keyFile, 'utf8'));
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const SCOPES = [
  'https://www.googleapis.com/auth/webmasters.readonly',
  'https://www.googleapis.com/auth/analytics.readonly',
].join(' ');

async function call(url, init) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(60_000) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).host}: ${json.error?.message ?? json.error_description ?? 'no detail'}`);
  return json;
}

async function accessToken() {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const iat = Math.floor(Date.now() / 1000);
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: key.client_email, scope: SCOPES, aud: TOKEN_URL, iat, exp: iat + 3600 })}`;
  const signature = createSign('RSA-SHA256').update(unsigned).sign(key.private_key, 'base64url');
  const json = await call(TOKEN_URL, {
    method: 'POST',
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` }),
  });
  return json.access_token;
}

const token = await accessToken();
const post = (url, body) =>
  call(url, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(body) });

async function gsc(range, dimensions) {
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`;
  const rows = [];
  for (let startRow = 0; ; startRow += 25_000) {
    const page = gscRows(await post(url, { ...range, dimensions, type: 'web', dataState: 'final', rowLimit: 25_000, startRow }), dimensions);
    rows.push(...page);
    if (page.length < 25_000) return rows;
  }
}

// The newest settled day is whatever Search Console returns as final, not "yesterday".
const today = new Date().toISOString().slice(0, 10);
const recent = await gsc({ startDate: addDays(today, -10), endDate: today }, ['date']);
if (!recent.length) throw new Error(`Search Console returned no settled days for ${site}.`);
const range = windows(recent.map((r) => r.date).sort().at(-1));

// Daily rows give true totals: query rows drop anonymised searches.
const current = await gsc(range.current, ['date']);
const previous = await gsc(range.previous, ['date']);
const queryPage = await gsc(range.current, ['query', 'page']);
const pages = await gsc(range.current, ['page']);
const devices = await gsc(range.current, ['device', 'country']);

let landing = [];
if (property) {
  landing = gaRows(
    await post(`https://analyticsdata.googleapis.com/v1beta/properties/${property}:runReport`, {
      dateRanges: [range.current],
      dimensions: [{ name: 'landingPage' }],
      metrics: [{ name: 'sessions' }, { name: 'engagementRate' }],
      dimensionFilter: { filter: { fieldName: 'sessionDefaultChannelGroup', stringFilter: { value: 'Organic Search' } } },
      orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
      limit: '1000',
    }),
  );
} else {
  console.error('The Analytics property number is set neither in .env.local nor in config.json beside the key: skipping Analytics.');
}

const dir = join(homedir(), '.cache/textbook-seo', range.current.endDate);
mkdirSync(dir, { recursive: true, mode: 0o700 });
const save = (name, data) => writeFileSync(join(dir, name), data, { mode: 0o600 });
save('data.json', JSON.stringify({ range, current, previous, queryPage, pages, devices, landing }));
save('review.md', report({ range, current, previous, queryPage, landing }));
console.log(`Saved ${join(dir, 'review.md')}`);
