/**
 * Migration 0064: only the server writes contact messages; only an admin reads, answers or deletes them.
 */
import { describe, test, expect, afterAll } from 'vitest';
import { rlsConfigured, anonClient, createSignedInUser, adminSet, cleanupUsers, serviceClient } from './_helpers.mjs';

const EMAIL = `rls-contact-${Date.now()}@example.test`;
const row = (overrides = {}) => ({ name: 'RLS test', email: EMAIL, message: 'A message for the access test.', locale: 'en', ...overrides });

describe.skipIf(!rlsConfigured)('contact_messages (0064)', () => {
  const created = [];
  afterAll(async () => {
    await serviceClient().from('contact_messages').delete().eq('email', EMAIL);
    await cleanupUsers(created);
  });

  test('visitors and teachers have no access; an admin reads, answers and deletes, but cannot rewrite', async () => {
    const svc = serviceClient();
    const seeded = await svc.from('contact_messages').insert(row()).select('id').single();
    expect(seeded.error).toBeNull();
    const id = seeded.data.id;

    const anon = anonClient();
    expect((await anon.from('contact_messages').insert(row())).error).toBeTruthy();
    expect((await anon.from('contact_messages').select('id')).data ?? []).toEqual([]);

    const teacher = await createSignedInUser({ role: 'teacher' }); created.push(teacher.authUserId);
    expect((await teacher.client.from('contact_messages').select('id')).data).toEqual([]);
    expect((await teacher.client.from('contact_messages').insert(row())).error).toBeTruthy();
    await teacher.client.from('contact_messages').delete().eq('id', id);

    const admin = await createSignedInUser({ role: 'student' }); created.push(admin.authUserId);
    await adminSet(admin.authUserId, { role: 'admin' });
    expect((await admin.client.from('contact_messages').select('id').eq('id', id)).data).toHaveLength(1);
    expect((await admin.client.from('contact_messages').update({ message: 'Rewritten by an admin.' }).eq('id', id)).error).toBeTruthy();
    expect((await admin.client.from('contact_messages').update({ answered_at: new Date().toISOString() }).eq('id', id)).error).toBeNull();
    expect((await admin.client.from('contact_messages').delete().eq('id', id)).error).toBeNull();
    expect((await svc.from('contact_messages').select('id').eq('id', id)).data).toEqual([]);
  });

  test('bad rows and floods are refused, even from the server', async () => {
    const svc = serviceClient();
    for (const bad of [row({ email: 'nope' }), row({ message: 'short' }), row({ name: '' }), row({ locale: 'fr' })]) {
      expect((await svc.from('contact_messages').insert(bad)).error, JSON.stringify(bad)).toBeTruthy();
    }
    expect((await svc.from('contact_messages').insert(Array.from({ length: 11 }, () => row()))).error?.code).toBe('54000');
    expect((await svc.from('contact_messages').select('id').eq('email', EMAIL)).data).toEqual([]);
  });
});
