import { test, expect } from '@playwright/test';

// Feature 032 phase C: the unit assessment page shows a self-check of its ten MCQs (from
// self_check_questions(), no key); a guest is asked to sign in before marking.
test('a guest sees the ten self-check questions and a sign-in link, never a key', async ({ page }) => {
  await page.goto('/semester-1/efmp-301/unit-04/unit-assessment/');
  const sc = page.getByTestId('self-check');
  await expect(sc).toBeVisible();
  await expect(sc.locator('fieldset')).toHaveCount(10);
  await expect(sc.getByRole('link', { name: /Sign in to check your answers/ })).toBeVisible();
  expect(await sc.innerHTML()).not.toContain('correct_option');
});

// #1000: writing an answer and asking for guidance are two different things.
for (const [root, write, guide] of [['', 'Write your answer', 'See guidance'], ['/ur', 'اپنا جواب لکھیں', 'رہنمائی دیکھیں']] as const) {
  test(`${root || '/en'} topic questions offer writing and guidance separately, with a signpost`, async ({ page }) => {
    await page.goto(`${root}/semester-1/efmp-302/unit-01/topic-01/`);
    const q = page.locator('ol.check-list > li').first();
    await q.getByText(guide).click();
    await expect(q.locator('.answer-guide > p')).toBeVisible();
    await expect(q.locator('textarea')).toBeHidden();
    await q.getByText(write).click();
    await expect(q.locator('textarea')).toBeVisible();
    await expect(page.locator('.bloom-key')).toHaveCount(1);
    const ladder = page.locator('.check-ladder');
    await expect(ladder).toHaveCount(3);
    await ladder.first().getByRole('link').last().click();
    await expect(page).toHaveURL(/#.+/);
    // The checklist still becomes interactive with the signpost above it.
    await expect(page.getByTestId('self-assessment-checkbox-1')).toBeEnabled();
  });
}
