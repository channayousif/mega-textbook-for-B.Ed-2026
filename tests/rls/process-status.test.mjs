import { describe, test, expect, afterAll } from 'vitest';
import { rlsConfigured, createSignedInUser, adminSet, serviceClient, anonClient, cleanupUsers } from './_helpers.mjs';

// Feature 042: process_status is read by admins only and written by the service role only.
const ID = 'zzrls-process';
const ROW = { id: ID, name_en: 'Test', name_ur: 'آزمائش', grp: 'other', starts: 'auto', schedule_en: 'never', schedule_ur: 'کبھی نہیں', state: 'ok', waiting: 0, position: 999 };

describe.skipIf(!rlsConfigured)('process status', () => {
  const created = [];
  const svc = () => serviceClient();
  afterAll(async () => { await svc().from('process_status').delete().eq('id', ID); await cleanupUsers(created); });

  test('admins read, only the crew writes', async () => {
    const admin = await createSignedInUser({ role: 'student' }); created.push(admin.authUserId);
    await adminSet(admin.authUserId, { role: 'admin' });
    const teacher = await createSignedInUser({ role: 'teacher' }); created.push(teacher.authUserId);
    const student = await createSignedInUser({ role: 'student' }); created.push(student.authUserId);
    // The live crew replaces the table every few minutes, which can drop our row: put it back before each read.
    const push = async () => {
      const { data } = await svc().from('process_status').select('*');
      return svc().rpc('replace_process_status', { p_rows: [...(data ?? []).filter((r) => r.id !== ID), ROW], p_snapshot_at: new Date().toISOString() });
    };
    expect((await push()).error).toBeNull();
    let seen = [];
    for (let i = 0; i < 3 && !seen.length; i++) { await push(); seen = (await admin.client.from('process_status').select('id').eq('id', ID)).data ?? []; }
    expect(seen).toHaveLength(1);
    for (const c of [teacher.client, student.client]) expect((await c.from('process_status').select('id')).data).toEqual([]);
    expect((await anonClient().from('process_status').select('id')).data ?? []).toEqual([]);
    for (const c of [admin.client, teacher.client, anonClient()]) {
      expect((await c.rpc('replace_process_status', { p_rows: [ROW], p_snapshot_at: new Date().toISOString() })).error).toBeTruthy();
      expect((await c.from('process_status').insert({ ...ROW, snapshot_at: new Date().toISOString() })).error).toBeTruthy();
    }
    // An empty list is refused, so a fault in the crew never clears the page.
    expect((await svc().rpc('replace_process_status', { p_rows: [], p_snapshot_at: new Date().toISOString() })).error).toBeTruthy();
  });
});
