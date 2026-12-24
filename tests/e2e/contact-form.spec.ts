import { test, expect } from '@playwright/test';

/** #1008. The server call is always answered here, so no test sends a real email. */
const configured = Boolean(process.env.DOCUSAURUS_SUPABASE_URL && process.env.DOCUSAURUS_SUPABASE_ANON_KEY);
test.skip(!configured, 'requires a configured Supabase project');

for (const [path, name, email, message, send, thanks] of [
  ['/contact/', 'Your name', 'Your email', 'Your message', 'Send message', /Your message has been sent/],
  ['/ur/contact/', 'آپ کا نام', 'آپ کا ای میل', 'آپ کا پیغام', 'پیغام بھیجیں', /آپ کا پیغام بھیج دیا گیا ہے/],
] as const) {
  test(`${path} names what is missing, sends once, keeps email and phone in view`, async ({ page }) => {
    const sent: Record<string, unknown>[] = [];
    await page.route('**/functions/v1/contact-submit', (route) => {
      if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' } });
      sent.push(route.request().postDataJSON());
      return route.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: '{"ok":true}' });
    });
    await page.goto(path);
    await expect(page.getByRole('main').locator('a[href^="mailto:"]')).toBeVisible();
    await expect(page.getByRole('main').locator('a[href^="tel:"]')).toBeVisible();
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(2);

    const form = page.getByTestId('contact-form');
    await form.getByRole('button', { name: send }).click();
    await expect(form.getByLabel(name, { exact: true })).toBeFocused();
    expect(sent).toHaveLength(0);

    await form.getByLabel(name, { exact: true }).fill('E2E reader');
    await form.getByLabel(email, { exact: true }).fill('e2e@example.test');
    await form.getByLabel(message, { exact: true }).fill('A question about the first unit.');
    await form.getByRole('button', { name: send }).click();
    await expect(page.getByText(thanks)).toBeVisible();
    expect(sent).toEqual([{ name: 'E2E reader', email: 'e2e@example.test', message: 'A question about the first unit.', website: '', locale: path.startsWith('/ur') ? 'ur' : 'en' }]);
  });
}

test('a failed send keeps the message and says what to do', async ({ page }) => {
  await page.route('**/functions/v1/contact-submit', (route) => route.abort());
  await page.goto('/contact/');
  const form = page.getByTestId('contact-form');
  await form.getByLabel('Your name', { exact: true }).fill('E2E reader');
  await form.getByLabel('Your email', { exact: true }).fill('e2e@example.test');
  await form.getByLabel('Your message', { exact: true }).fill('A question about the first unit.');
  await form.getByRole('button', { name: 'Send message' }).click();
  await expect(form.getByRole('alert')).toContainText('could not be sent');
  await expect(form.getByLabel('Your message', { exact: true })).toHaveValue('A question about the first unit.');
});
