import { test, expect } from '@playwright/test';

// Feature 034 T013 (#800): the hero heading, lead and buttons sit in the first viewport, below the
// navbar, on common desktop and phone sizes, in both languages. The audience paths follow the hero.
const sizes = [
  { width: 1280, height: 720 },
  { width: 1366, height: 768 },
  { width: 390, height: 844 },
  { width: 360, height: 740 },
];

for (const path of ['/', '/ur/']) {
  for (const size of sizes) {
    test(`hero buttons are above the fold at ${size.width}x${size.height} on ${path}`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto(path);
      const hero = page.locator('main section').first();
      await expect(hero.locator('h1')).toBeVisible();
      const ctas = hero.locator('a.button').first().locator('..');
      const box = await ctas.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.y + box!.height).toBeLessThanOrEqual(size.height);
    });
  }
}

// #987: at the narrowest phone widths the hero and final calls to action stay inside the viewport.
for (const path of ['/', '/ur/']) {
  for (const width of [320, 360, 390]) {
    test(`hero and final buttons fit the viewport at ${width}px on ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      // The hero and final calls to action only. Carousel cards scroll sideways by design (in Urdu
      // some sit off the left edge), so they are not part of this check.
      const buttons = page.locator('main section').first().locator('a.button--lg')
        .or(page.locator('main [class*="final"] a.button--lg'));
      const n = await buttons.count();
      expect(n).toBeGreaterThanOrEqual(2);
      for (let i = 0; i < n; i += 1) {
        const box = await buttons.nth(i).boundingBox();
        if (!box) continue;
        expect(box.x).toBeGreaterThanOrEqual(-1);
        expect(box.x + box.width).toBeLessThanOrEqual(width + 1);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    });
  }
}
