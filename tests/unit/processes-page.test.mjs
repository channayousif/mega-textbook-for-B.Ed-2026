import { describe, expect, it } from 'vitest';
import { arrange, when } from '../../src/lib/processes.ts';
import { adminNav } from '../../src/lib/dashboardNav.ts';

const row = (id, state, grp = 'crew', position = 0) => ({ id, state, grp, position });
describe('the Processes page', () => {
  it('puts the worst first and keeps the groups in order', () => {
    const { attention, groups } = arrange([row('a', 'ok', 'site', 0), row('b', 'waiting', 'crew', 1), row('c', 'failed', 'video', 2), row('d', 'late', 'crew', 3), row('e', 'off', 'new', 4)]);
    expect(attention.map((r) => r.id)).toEqual(['c', 'd', 'b']);
    expect(groups.map((g) => g.id)).toEqual(['crew', 'video', 'site', 'new']);
    expect(groups[0].rows.map((r) => r.id)).toEqual(['b', 'd']);
  });
  it('shows Pakistan time, and a dash for none', () => {
    expect(when('2026-12-31T22:15:00Z', 'en')).toMatch(/1 Jan.*03:15/); expect(when(null, 'en')).toBe('-'); expect(when('x', 'ur')).toBe('-');
  });
  it('is in the admin menu', () => expect(adminNav.find((i) => i.key === 'processes')?.to).toBe('/app/admin/processes'));
});
