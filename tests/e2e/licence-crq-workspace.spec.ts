import { test, expect } from '@playwright/test';

/** Licence practice pages: write a CRQ answer and self-score it on the page's own rubric. */
const PAGE = '/licence/pedagogy/e-school-community-teacher/practice/';

for (const [locale, path] of [['en', PAGE], ['ur', `/ur${PAGE}`]]) {
  test(`${locale}: every item gets a workspace and its rubric adds up`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const workspaces = page.locator('.crq-workspace');
    await expect(workspaces).toHaveCount(6);
    const totals = await workspaces.evaluateAll((nodes) =>
      nodes.map((n) => Array.from(n.querySelectorAll('input')).reduce((sum, i) => sum + Number(i.max), 0)),
    );
    expect(totals).toEqual([15, 15, 15, 15, 15, 100]);
    await workspaces.evaluateAll((nodes) => nodes.forEach((n) => n.querySelectorAll('details').forEach((d) => { d.open = true; })));
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  });
}

test('marks are clamped and saved, and the answer follows the reader into Urdu', async ({ page }) => {
  await page.goto(PAGE);
  const first = page.locator('.crq-workspace').first();
  await first.getByText('Write your answer').click();
  await first.locator('textarea').fill('Society is a large group of people.');
  await expect(first.getByText('Saved on this device')).toBeVisible();
  await first.getByText('Mark it with the rubric').click();
  await first.locator('input').first().fill('99');
  await expect(first.getByText('Your score: 4 of 15 marks')).toBeVisible();

  await page.reload();
  await expect(first.locator('textarea')).toHaveValue('Society is a large group of people.');
  await expect(first.getByText('Your score: 4 of 15 marks')).toBeVisible();

  await page.goto(`/ur${PAGE}`);
  await expect(first.locator('textarea')).toHaveValue('Society is a large group of people.');

  await page.goto(PAGE);
  await first.getByRole('button', { name: 'Clear my marks' }).click();
  await expect(first.getByText('Your score: 0 of 15 marks')).toBeVisible();
});
