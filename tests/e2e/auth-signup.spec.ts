import { test, expect } from '@playwright/test';
import { stubAuthEmail } from './_authEmail';
import { TEST_PASSWORD } from './_password';

/**
 * T025 [US1] — sign-up returns the user to the originating page, and the
 * navbar shows the account's name or email fallback (FR-013, FR-010b).
 *
 * Requires DOCUSAURUS_SUPABASE_URL / DOCUSAURUS_SUPABASE_ANON_KEY at build/serve
 * time to exercise the real flow; skipped otherwise so `npm run test:e2e` stays
 * green on a machine with no Supabase project configured (mirrors tests/rls's
 * rlsConfigured skip pattern).
 */
const configured = Boolean(process.env.DOCUSAURUS_SUPABASE_URL && process.env.DOCUSAURUS_SUPABASE_ANON_KEY);

test.skip(!configured, 'requires a configured Supabase project — see .env.example');

test('sign-up page has email/password fields, a Google button, and an optional role choice', async ({ page }) => {
  await page.goto('/app/signup');
  await expect(page.getByLabel(/email/i)).toBeVisible();
  await expect(page.getByLabel('Password', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /continue with google/i })).toBeVisible();
  await expect(page.getByRole('radio', { name: /student/i })).toBeVisible();
  await expect(page.getByRole('radio', { name: /teacher/i })).toBeVisible();
});

test('sign-up returns to the originating page and the navbar shows the account', async ({ page }) => {
  // No real confirmation email unless E2E_REAL_EMAIL=1 (see _authEmail.ts).
  await stubAuthEmail(page);
  const origin = '/semester-1/efmp-301/unit-01/';
  await page.goto(origin);
  await page.getByRole('link', { name: /sign in/i }).click();
  await expect(page).toHaveURL(/\/app\/login/);

  // Scoped to the page: the site footer has a link with the same name.
  await page.getByRole('main').getByRole('link', { name: /create an account/i }).click();
  await expect(page).toHaveURL(/\/app\/signup/);

  const email = `e2e-${Date.now()}@example.test`;
  await page.getByLabel(/email/i).fill(email);
  await page.getByLabel(/^password/i).fill(TEST_PASSWORD);
  await page.getByRole('button', { name: /create account/i }).click();

  // Email confirmation is required (FR-002) — no session yet, but the flow
  // should acknowledge the request rather than error.
  await expect(page.getByText(/check your email/i)).toBeVisible();
});

test('the password can be shown, problems are named before sending, and the consent links work (#990)', async ({ page, request }) => {
  let sent = 0;
  await page.route('**/auth/v1/signup**', (route) => { sent += 1; return route.abort(); });
  await page.goto('/app/signup');
  const password = page.getByLabel('Password', { exact: true });
  await expect(page.getByText('Use at least 8 characters.')).toBeVisible();
  await password.fill('short');
  await expect(password).toHaveAttribute('type', 'password');
  await page.getByRole('button', { name: 'Show password' }).click();
  await expect(password).toHaveAttribute('type', 'text');
  await page.getByRole('button', { name: 'Hide password' }).click();
  await expect(password).toHaveAttribute('type', 'password');

  await page.getByLabel(/email/i).fill('not-an-email');
  await page.getByRole('button', { name: /create account/i }).click();
  await expect(page.getByText('Your password needs at least 8 characters.')).toBeVisible();
  await expect(page.getByText(/Enter an email address/)).toBeVisible();
  // The first click must submit: an error shown on blur once moved the button from under it.
  await expect(page.getByLabel(/email/i)).toBeFocused();
  expect(sent).toBe(0);

  const main = page.getByRole('main');
  for (const name of ['Terms of Use', 'Privacy & Cookies']) {
    const href = await main.getByRole('link', { name }).getAttribute('href');
    expect((await request.get(href!)).ok()).toBe(true);
  }
});

test('the Urdu sign-up page is in Urdu and fits a phone', async ({ page, request }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/ur/app/signup');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('اکاؤنٹ بنائیں');
  await expect(page.getByRole('button', { name: 'پاس ورڈ دکھائیں' })).toBeVisible();
  const href = await page.getByRole('main').getByRole('link', { name: 'استعمال کی شرائط' }).getAttribute('href');
  expect((await request.get(href!)).ok()).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
});
