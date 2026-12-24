import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createClient } from '@supabase/supabase-js';
import { deleteUsers } from './_cleanup';
import { TEST_PASSWORD } from './_password';

/** Spec 038 T023 (#1168): the Content packs console, signed in as an admin and as a teacher. */
const url = process.env.DOCUSAURUS_SUPABASE_URL;
const anon = process.env.DOCUSAURUS_SUPABASE_ANON_KEY;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
test.skip(!(url && anon && service), 'requires a migrated Supabase test instance');

async function signIn(page: Page, email: string) {
  await page.goto('/app/login');
  await page.getByLabel(/email/i).fill(email);
  await page.getByLabel(/password/i).fill(TEST_PASSWORD);
  await page.getByRole('button', { name: /^sign in$/i }).click();
  await expect(page).not.toHaveURL(/\/app\/login/);
}

test('an admin starts a pack and moves a stage; a teacher sees no pack', async ({ page, browser }) => {
  const svc = createClient(url!, service!, { auth: { persistSession: false } });
  const stamp = Date.now();
  // Not a real course, so no crew job or sync can pick the row up; one per run, so retries never collide.
  const course = `zzee-${String(stamp).slice(-3)}`;
  const title = `E2E pack ${stamp}`;
  const user = async (role: string) => {
    const { data, error } = await svc.auth.admin.createUser({ email: `${role}-packs-${stamp}@example.test`, password: TEST_PASSWORD, email_confirm: true, user_metadata: { role: role === 'teacher' ? 'teacher' : 'student' } });
    if (error) throw error;
    return data.user!;
  };
  const admin = await user('admin');
  const teacher = await user('teacher');
  try {
    await svc.from('content_packs').delete().eq('course', course);
    expect((await svc.from('profiles').update({ role: 'admin' }).eq('auth_user_id', admin.id)).error).toBeNull();

    await signIn(page, admin.email!);
    await page.goto('/app/admin/content-packs');
    await expect(page.getByRole('heading', { name: 'Content packs', level: 1 })).toBeVisible();
    await page.locator('#np-course').fill(course);
    await page.locator('#np-unit').fill('1');
    await page.locator('#np-topic').fill('1');
    await page.locator('#np-title').fill(title);
    await page.getByRole('button', { name: 'Start pack' }).click();
    const row = page.getByRole('row').filter({ hasText: title });
    await expect(row).toContainText('0/12');

    await row.getByRole('button', { name: 'Open' }).click();
    const stage = page.locator('#stage-intake');
    await stage.locator('> summary').click();
    await stage.getByText(/^Manual controls/).click();
    // A stage cannot be marked done before its checklist is ticked.
    await expect(stage.getByRole('button', { name: 'Mark done' })).toBeDisabled();
    for (const box of await stage.getByRole('checkbox').all()) await box.check();
    await stage.getByRole('button', { name: 'Mark done' }).click();
    await expect(row).toContainText('1/12');
    const saved = await svc.from('content_packs').select('stages').eq('course', course).single();
    expect(saved.data!.stages.intake.status).toBe('done');

    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);

    const other = await (await browser.newContext()).newPage();
    await signIn(other, teacher.email!);
    await other.goto('/app/admin/content-packs');
    await expect(other.getByText('This view is for the curriculum owner')).toBeVisible();
    await expect(other.getByText(title)).toHaveCount(0);
    await other.context().close();
  } finally {
    await svc.from('content_packs').delete().eq('course', course);
    await deleteUsers(svc, admin.id, teacher.id);
  }
});
