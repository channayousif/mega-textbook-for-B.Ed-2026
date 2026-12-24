import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/** #1007: the pages anyone can open, in both languages, with no serious or critical WCAG A/AA problem. */
const PAGES = [
  '/', '/intro/', '/semester-1/efmp-301/course-overview/', '/semester-1/efmp-302/unit-01/topic-01/',
  '/semester-1/efmp-302/unit-01/unit-assessment/', '/licence/', '/search/', '/contact/', '/app/login/', '/app/signup/',
];

for (const locale of ['', '/ur']) for (const path of PAGES) {
  test(`accessibility: ${locale}${path}`, async ({ page }) => {
    // Content that fades in on scroll would be measured half-drawn.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(locale + path);
    await page.waitForTimeout(1500);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const bad = violations.filter((v) => v.impact === 'critical' || v.impact === 'serious')
      .map((v) => `${v.id} (${v.impact}, ${v.nodes.length}): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
    expect(bad).toEqual([]);
  });
}
