import { test, expect } from '@playwright/test';

/**
 * Bilingual site search (Spec 001 FR-006, SC-004; D-2026-0116).
 * Pagefind index in build/pagefind, loaded on first focus. Must run against a served *build*
 * (`npm run serve`): the index is written by the build's postbuild step. CI serves the build.
 *
 * The /search page URL keeps its trailing slash before the query string (`/search/?q=...`):
 * `trailingSlash: true` means a bare `/search?q=...` redirects to `/search/` and drops the query.
 */
const hit = (page: import('@playwright/test').Page, href: string) => page.locator(`a[data-search-hit][href*="${href}"]`).first();

test('typing an English term in the navbar box lists the unit, and a click opens it', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('searchbox', { name: 'Search' }).fill('psychology');
  const result = hit(page, 'efmp-301');
  await expect(result).toBeVisible({ timeout: 15_000 });
  await result.click();
  await expect(page).toHaveURL(/efmp-301/);
});

test('an Urdu query on an Urdu page returns Urdu pages', async ({ page }) => {
  await page.goto('/ur/');
  await page.getByRole('searchbox').fill('پیاژے');
  const result = hit(page, '/ur/semester-1/efmp-301');
  await expect(result).toBeVisible({ timeout: 15_000 });
});

test('the Arabic-letter spelling finds the same Urdu pages as the Urdu spelling', async ({ page }) => {
  await page.goto('/ur/search/?q=' + encodeURIComponent('كلاس روم'));
  await expect(page.locator('a[data-search-hit]').first()).toBeVisible({ timeout: 15_000 });
});

test('published units appear in the index (full results page)', async ({ page }) => {
  // GENG-300 is published (no longer coming_soon): searching its title must link to a GENG-300 unit.
  await page.goto('/search/?q=Functional%20English');
  await expect(hit(page, 'geng-300')).toBeVisible({ timeout: 15_000 });
});

test('a query with no match says so', async ({ page }) => {
  await page.goto('/search/?q=zzqxjvkw');
  await expect(page.getByText('No results')).toBeVisible({ timeout: 15_000 });
});

test('when the index cannot load, the box says so and offers a retry', async ({ page }) => {
  await page.route('**/pagefind/**', (route) => route.abort());
  await page.goto('/');
  await page.getByRole('searchbox', { name: 'Search' }).fill('psychology');
  await expect(page.getByRole('alert')).toContainText('Search could not load', { timeout: 15_000 });
  await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
});

test('no search file is multi-megabyte: a normal query downloads under 400 KB', async ({ page }) => {
  let bytes = 0;
  page.on('response', async (res) => {
    if (res.url().includes('/pagefind/')) bytes += (await res.body().catch(() => Buffer.alloc(0))).length;
  });
  await page.goto('/');
  await page.getByRole('searchbox', { name: 'Search' }).fill('classroom management');
  await expect(hit(page, 'classroom')).toBeVisible({ timeout: 15_000 });
  expect(bytes).toBeLessThan(400 * 1024);
});
