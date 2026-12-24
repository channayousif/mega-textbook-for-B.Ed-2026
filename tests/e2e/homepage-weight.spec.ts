import { test, expect } from '@playwright/test';

// #995 and #991: what the homepage downloads before anyone touches it.
test('the English homepage loads no full Urdu font and prefetches no other page', async ({ page }) => {
  const fonts: string[] = [];
  page.on('request', (r) => { if (r.url().includes('.woff2')) fonts.push(r.url().split('/').pop()!); });
  await page.goto('/', { waitUntil: 'load' });
  await page.waitForTimeout(2500);
  expect(fonts.some((f) => f.startsWith('NotoNastaliqUrdu-mark'))).toBe(true);
  expect(fonts.filter((f) => /^(NotoNastaliqUrdu-Regular|NotoNaskhArabic-arabic)/.test(f))).toEqual([]);
  await expect(page.locator('link[rel="prefetch"]')).toHaveCount(0);
});

for (const [path, count] of [['/', 1], ['/ur/', 0]] as const) {
  test(`preloaded fonts exist on ${path}`, async ({ page, request }) => {
    await page.goto(path);
    const hrefs = await page.locator('link[rel="preload"][as="font"]').evaluateAll((els) => els.map((e) => (e as HTMLLinkElement).href));
    expect(hrefs).toHaveLength(count);
    for (const h of hrefs) expect((await request.get(h)).ok()).toBe(true);
  });
}

test('analytics is downloaded only after the reader does something', async ({ page }) => {
  let hits = 0;
  await page.route('https://www.googletagmanager.com/**', (route) => { hits += 1; return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' }); });
  await page.goto('/', { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  expect(hits).toBe(0);
  await page.keyboard.press('Tab');
  await expect.poll(() => hits).toBe(1);
});

test('a signed-out reader downloads no sign-in library, highlighter or full glossary', async ({ page }) => {
  const scripts: { url: string; body: Promise<string> }[] = [];
  page.on('response', (r) => { if (/\/assets\/js\//.test(r.url()) && r.ok()) scripts.push({ url: r.url(), body: r.text().catch(() => '') }); });
  await page.goto('/semester-1/efmp-302/unit-01/topic-01/', { waitUntil: 'load' });
  await page.waitForTimeout(2000);
  const all = (await Promise.all(scripts.map((s) => s.body))).join('\n');
  expect(all.length).toBeGreaterThan(100_000);
  expect(all).not.toContain('onAuthStateChange(e){');
  expect(all).not.toContain('insertBefore("javascript"');
  // A term from another course: only this page's own definitions travel with it.
  expect(all).not.toContain('Softening the harms of the climate impacts already arriving');
  // The page's own term still explains itself in both languages.
  await expect(page.locator('abbr.glossary-term').first()).toHaveAttribute('title', /^EN: .+\nUR: .+/);
});

test('homepage teaser posters wait until the reader is near them', async ({ page }) => {
  let posters = 0;
  await page.route('https://i.ytimg.com/**', (route) => { posters += 1; return route.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg"/>' }); });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  expect(posters).toBe(0);
  await page.getByTestId('home-teasers').scrollIntoViewIfNeeded();
  await expect.poll(() => posters).toBeGreaterThan(0);
});
