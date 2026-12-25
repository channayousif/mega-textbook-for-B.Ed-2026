import { describe, test, expect, afterAll } from 'vitest';
import { rlsConfigured, createSignedInUser, adminSet, serviceClient, anonClient, cleanupUsers } from './_helpers.mjs';

// Feature 041: lectures are admin-read-only and written only through the RPCs; a decision counts only
// for the version on the page; previews are private and only the service role can upload one.
const KEY = 'e99-9';
const SHA = 'c'.repeat(64);

describe.skipIf(!rlsConfigured)('lecture studio', () => {
  const created = [];
  const svc = () => serviceClient();
  afterAll(async () => { await svc().from('lectures').delete().eq('key', KEY); await cleanupUsers(created); });

  test('admin-only reads, RPC-only writes, version-bound decisions', async () => {
    await svc().from('lectures').delete().eq('key', KEY);
    const admin = await createSignedInUser({ role: 'student' }); created.push(admin.authUserId);
    await adminSet(admin.authUserId, { role: 'admin' });
    const teacher = await createSignedInUser({ role: 'teacher' }); created.push(teacher.authUserId);
    const plan = { p_key: KEY, p_title_ur: 'آزمائشی لیکچر', p_title_en: 'Test lecture' };

    expect((await teacher.client.rpc('plan_lecture', plan)).error).toBeTruthy();
    expect((await anonClient().rpc('plan_lecture', plan)).error).toBeTruthy();
    expect((await admin.client.rpc('plan_lecture', { ...plan, p_key: 'not a key' })).error).toBeTruthy();
    const made = await admin.client.rpc('plan_lecture', plan);
    expect(made.error).toBeNull();
    const id = made.data;
    expect((await admin.client.rpc('plan_lecture', plan)).error).toBeTruthy();

    // Nothing to decide before a script exists; the service role adds one.
    const decide = (client, over = {}) => client.rpc('decide_lecture', { p_lecture: id, p_gate: 'script', p_action: 'approve', p_digest: SHA, p_note: null, ...over });
    expect((await decide(admin.client)).error).toBeTruthy();
    expect((await svc().from('lectures').update({ script: { sections: [] }, script_sha: SHA }).eq('id', id)).error).toBeNull();

    // Reads and direct writes.
    for (const t of ['lectures', 'lecture_notes', 'lecture_decisions', 'lecture_events']) {
      const col = t === 'lectures' ? 'id' : 'lecture_id';
      expect((await teacher.client.from(t).select('id').eq(col, id)).data).toEqual([]);
      expect((await anonClient().from(t).select('id').eq(col, id)).data ?? []).toEqual([]);
      expect((await admin.client.from(t).delete().eq(col, id)).error).toBeTruthy();
    }
    expect((await admin.client.from('lectures').update({ state: 'published' }).eq('id', id)).error).toBeTruthy();
    expect((await admin.client.rpc('arrange_lecture', { p_lecture: id, p_state: 'published' })).error).toBeTruthy();

    // Notes and takes.
    const note = await admin.client.rpc('add_lecture_note', { p_lecture: id, p_kind: 'script', p_ref: '3', p_body: 'Shorter please' });
    expect(note.error).toBeNull();
    expect((await teacher.client.rpc('add_lecture_note', { p_lecture: id, p_kind: 'script', p_ref: '3', p_body: 'x y' })).error).toBeTruthy();
    expect((await teacher.client.rpc('delete_lecture_note', { p_note: note.data })).error).toBeTruthy();
    expect((await admin.client.rpc('mark_lecture_take', { p_lecture: id, p_line: '3', p_mark: 'retake' })).error).toBeNull();
    expect((await admin.client.rpc('mark_lecture_take', { p_lecture: id, p_line: '3', p_mark: 'great' })).error).toBeTruthy();
    expect((await teacher.client.rpc('mark_lecture_take', { p_lecture: id, p_line: '3', p_mark: 'done' })).error).toBeTruthy();
    expect((await admin.client.from('lectures').select('takes').eq('id', id).single()).data.takes).toEqual({ 3: 'retake' });

    // Decisions: the exact version only, never a teacher, and changes need a reason or an open note.
    expect((await decide(teacher.client)).error).toBeTruthy();
    expect((await decide(admin.client, { p_digest: 'd'.repeat(64) })).error).toBeTruthy();
    expect((await decide(admin.client, { p_action: 'changes' })).error).toBeNull();
    expect((await admin.client.rpc('delete_lecture_note', { p_note: note.data })).error).toBeNull();
    expect((await decide(admin.client, { p_action: 'changes' })).error).toBeTruthy();
    expect((await decide(admin.client)).error).toBeNull();
    expect((await admin.client.from('lecture_decisions').select('action').eq('lecture_id', id)).data).toHaveLength(2);

    // Previews: even an admin cannot upload from the page.
    const up = await admin.client.storage.from('lecture-previews').upload(`${id}/x.mp4`, new Blob([new Uint8Array(8)], { type: 'video/mp4' }), { contentType: 'video/mp4' });
    expect(up.error).toBeTruthy();
  });
});
