import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createClient } from '@supabase/supabase-js';
import { deleteUsers } from './_cleanup';
import { TEST_PASSWORD } from './_password';

/** Feature 041: the Lecture Studio, signed in as an admin and as a teacher. */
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
const line = (id: string) => ({ id, say: `آزمائشی سطر ${id}`, do: 'Look at the camera.', show: [{ type: 'keyword', text: 'لفظ' }], source: 'illustration' });

test('an admin notes, approves and uses the teleprompter; a teacher sees nothing', async ({ page, browser }) => {
  const svc = createClient(url!, service!, { auth: { persistSession: false } });
  const stamp = Date.now();
  // Topic 98 is not in the licence syllabus, so no real lecture or sync can share the key.
  const key = `e98-${(stamp % 9) + 1}`;
  const title = `E2E lecture ${stamp}`;
  const user = async (role: string) => {
    const { data, error } = await svc.auth.admin.createUser({ email: `${role}-lectures-${stamp}@example.test`, password: TEST_PASSWORD, email_confirm: true, user_metadata: { role: role === 'teacher' ? 'teacher' : 'student' } });
    if (error) throw error;
    return data.user!;
  };
  const admin = await user('admin');
  const teacher = await user('teacher');
  const audit = async () => expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()).violations).toEqual([]);
  try {
    expect((await svc.from('profiles').update({ role: 'admin' }).eq('auth_user_id', admin.id)).error).toBeNull();
    await svc.from('lectures').delete().eq('key', key);
    const made = await svc.from('lectures').insert({ key, title_ur: 'آزمائشی لیکچر', title_en: title, position: 9999, script_sha: 'e'.repeat(64),
      script: { key, objective_id: 'E98', pace_wpm: 130, sections: [{ id: 'hook', title_ur: 'آغاز', layout: 'full', lines: [line('1'), line('2')] }] } }).select('id').single();
    expect(made.error).toBeNull();
    const id = made.data!.id;

    await signIn(page, admin.email!);
    await page.goto(`/app/admin/lecture-studio#${key}`);
    await expect(page.getByRole('heading', { name: 'Lecture Studio', level: 1 })).toBeVisible();
    await expect(page.getByText('Read the script and decide.')).toBeVisible();
    await page.getByRole('button', { name: 'Add a note on line 2', exact: true }).click();
    await page.locator('#note-2').fill('Shorter please');
    await page.getByRole('button', { name: 'Save note' }).click();
    await expect(page.getByText('Shorter please')).toBeVisible();
    await audit();

    await page.getByRole('button', { name: 'Approve the script' }).click();
    await expect(page.getByText('Record and send the files.')).toBeVisible();
    await page.getByRole('button', { name: 'Open the teleprompter' }).click();
    const prompter = page.getByRole('dialog', { name: 'Teleprompter' });
    await prompter.getByRole('button', { name: 'Done', exact: true }).click();
    await expect(prompter.getByRole('button', { name: 'Done', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await audit();
    await page.keyboard.press('Escape');
    await expect(page.getByText('1 of 2 lines done')).toBeVisible();
    const saved = await svc.from('lecture_decisions').select('gate,action,digest').eq('lecture_id', id).single();
    expect(saved.data).toEqual({ gate: 'script', action: 'approve', digest: 'e'.repeat(64) });

    const other = await (await browser.newContext()).newPage();
    await signIn(other, teacher.email!);
    await other.goto('/app/admin/lecture-studio');
    await expect(other.getByText('This view is for the curriculum owner')).toBeVisible();
    await expect(other.getByText(title)).toHaveCount(0);
    await other.context().close();
  } finally {
    await svc.from('lectures').delete().eq('key', key);
    await deleteUsers(svc, admin.id, teacher.id);
  }
});
