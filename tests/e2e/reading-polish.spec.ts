import { test, expect } from '@playwright/test';

/** Spec 039 T006, T010, T011 (#992, #996, #997): reading pages, the language toggle and the phone drawer. */
const TOPIC = '/semester-1/efmp-302/unit-01/topic-01/';

for (const locale of ['', '/ur']) for (const width of [320, 360, 1440]) {
  test(`${locale || '/en'} topic page at ${width}px: no target under 24px, no text under 14px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(locale + TOPIC);
    // Drawn after load: the course bar, the Studio panel and the signed-out feedback button.
    await expect(page.getByTestId('course-nav-bar')).toBeVisible();
    await page.waitForTimeout(1500);
    const found = await page.evaluate(() => {
      const visible = (e: Element) => {
        const r = e.getBoundingClientRect();
        return r.width > 1 && r.height > 1 && e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !e.closest('[aria-hidden="true"],[inert]');
      };
      const name = (e: Element) => `${e.tagName.toLowerCase()}.${Array.from(e.classList).join('.')} "${(e.textContent ?? '').trim().slice(0, 30)}"`;
      // WCAG 2.5.8 leaves out a link inside a sentence: its height is the line's.
      const inSentence = (e: Element) => {
        const block = e.closest('p, li, td, dd, figcaption, h1, h2, h3, h4');
        return getComputedStyle(e).display === 'inline' && !!block && (block.textContent ?? '').trim().length > (e.textContent ?? '').trim().length + 3;
      };
      const out: string[] = [];
      for (const e of Array.from(document.querySelectorAll('a[href], button, input, select, textarea, summary, [role="button"], [role="tab"], [tabindex="0"]'))) {
        if (!visible(e) || inSentence(e)) continue;
        const r = e.getBoundingClientRect();
        if (r.width < 23.9 || r.height < 23.9) out.push(`target ${Math.round(r.width)}x${Math.round(r.height)} ${name(e)}`);
      }
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const e = walk.currentNode.parentElement!;
        if (!walk.currentNode.textContent?.trim() || e.closest('svg, script, style, noscript') || !visible(e)) continue;
        const px = parseFloat(getComputedStyle(e).fontSize);
        if (px < 13.95) out.push(`text ${px}px ${name(e)}`);
      }
      // The fixed phone bar cannot scroll, so nothing in it may pass the screen edge.
      for (const e of Array.from(document.querySelectorAll('nav a, nav button'))) {
        const r = e.getBoundingClientRect();
        const bar = e.closest('nav')!;
        if (visible(e) && getComputedStyle(bar).position === 'fixed' && !bar.matches('.navbar') && (r.left < 0 || r.right > window.innerWidth)) out.push(`off screen ${name(e)}`);
      }
      return { out, sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth };
    });
    expect(found.out).toEqual([]);
    expect(found.sideways).toBeLessThanOrEqual(1);
  });
}

test('both answers to "Was this page helpful?" can be read', async ({ page }) => {
  await page.goto(TOPIC);
  for (const b of await page.locator('#feedback-widget button').all()) {
    const { color, background } = await b.evaluate((e) => ({ color: getComputedStyle(e).color, background: getComputedStyle(e).backgroundColor }));
    expect(color).not.toBe(background);
  }
});

test('Urdu reading text and headings leave room for Nastaliq', async ({ page }) => {
  await page.goto('/ur' + TOPIC);
  const ratio = (sel: string) => page.locator(sel).first().evaluate((e) => {
    const c = getComputedStyle(e);
    return parseFloat(c.lineHeight) / parseFloat(c.fontSize);
  });
  expect(await ratio('.theme-doc-markdown p')).toBeGreaterThanOrEqual(2);
  expect(await ratio('.theme-doc-markdown h1')).toBeGreaterThanOrEqual(2.5);
  expect(await ratio('.theme-doc-markdown h2')).toBeGreaterThanOrEqual(2.5);
});

for (const path of ['/', '/ur/']) {
  test(`${path} header and sample-topic toggles both run EN then Urdu`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    for (const scope of [page.locator('.navbar'), page.getByRole('main')]) {
      const toggle = scope.getByRole('group', { name: /language|زبان/i }).first();
      const en = await toggle.getByText('EN', { exact: true }).boundingBox();
      const ur = await toggle.getByText('اردو', { exact: true }).boundingBox();
      expect(en!.x).toBeLessThan(ur!.x);
    }
  });

  test(`${path} phone drawer has search, a button-styled call to action and an Urdu-font label`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(path);
    await page.locator('.navbar__toggle').click();
    const drawer = page.locator('.navbar-sidebar');
    const cta = drawer.locator('.navbar-cta');
    await expect(cta).toBeVisible();
    expect(await cta.evaluate((e) => getComputedStyle(e).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
    if (path === '/') expect(await drawer.locator('a[lang="ur"]').evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/Naskh/);
    await drawer.getByRole('searchbox').fill('psychology');
    await drawer.getByRole('searchbox').press('Enter');
    await expect(page).toHaveURL(new RegExp(`${path}search/\\?q=psychology`));
  });
}
