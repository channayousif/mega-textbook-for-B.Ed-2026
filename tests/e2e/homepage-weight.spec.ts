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

for (const [path, urdu] of [['/', false], ['/ur/', true]] as const) {
  test(`preloaded fonts exist and are used on ${path}`, async ({ page, request }) => {
    await page.goto(path);
    const hrefs = await page.locator('link[rel="preload"][as="font"]').evaluateAll((els) => els.map((e) => (e as HTMLLinkElement).href));
    expect(hrefs.some((h) => h.includes('Nunito'))).toBe(true);
    expect(hrefs.some((h) => h.includes('NotoNastaliqUrdu-Regular'))).toBe(urdu);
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
