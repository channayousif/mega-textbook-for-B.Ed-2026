import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { due, evaluate, table, summary, DISK_FLOOR_MB } from '../../scripts/crew/doctor.mjs';

const NOW = Date.parse('2026-12-10T10:00:00Z'); // 15:00 PKT
const good = {
  diskMb: 20 * 1024, memMb: 6 * 1024, gh: true,
  clis: { 'claude-crew': true, codex: true, qwen: true },
  gflow: true, cdp: { gemini: true, gemini2: true },
  nlm: { profiles: { default: { ok: true, at: '2026-12-10T09:00:00Z' } } },
  youtube: { ok: true }, openclaw: true, health: { claude: { state: 'ok' } },
};

describe('crew doctor', () => {
  it('is due once per PKT day from 14:45', () => {
    assert.equal(due({}, Date.parse('2026-12-10T09:44:00Z')), false); // 14:44 PKT
    assert.equal(due({}, Date.parse('2026-12-10T09:45:00Z')), true);
    assert.equal(due({ lastDay: '2026-12-10' }, NOW), false);
    assert.equal(due({ lastDay: '2026-12-09' }, NOW), true);
    // 02:00 PKT on 12-11 is a new PKT day but before 14:45
    assert.equal(due({ lastDay: '2026-12-10' }, Date.parse('2026-12-10T21:00:00Z')), false);
  });

  it('passes a healthy host', () => {
    const rows = evaluate(good, NOW);
    assert.equal(rows.every((r) => r.status === 'pass'), true);
    assert.equal(summary(rows), 'crew doctor: all pass');
  });

  it('fails each broken probe with one fix', () => {
    const rows = evaluate({
      ...good, diskMb: DISK_FLOOR_MB - 1, gh: false, clis: { 'claude-crew': true, qwen: false },
      gflow: false, cdp: { gemini: true, gemini2: false },
      nlm: { profiles: { second: { ok: false, detail: 'auth expired', at: '2026-12-10T09:00:00Z' } } },
      youtube: { ok: false, error: 'token refresh failed: invalid_grant' }, openclaw: false,
    }, NOW);
    const failing = rows.filter((r) => r.status === 'fail').map((r) => r.name);
    assert.deepEqual(failing, ['disk', 'gh auth', 'worker CLIs', 'gflow', 'gemini2 CDP', 'nlm second', 'youtube', 'openclaw']);
    assert.equal(rows.filter((r) => r.status === 'fail').every((r) => r.fix), true);
    assert.equal(rows.find((r) => r.name === 'worker CLIs').detail, 'missing: qwen');
    assert.equal(summary(rows), 'crew doctor: 8 failing, 0 warning');
  });

  it('warns on low memory, a stale nlm check and a worker cooling over 24 h', () => {
    const rows = evaluate({
      ...good, memMb: 2048,
      nlm: { profiles: { default: { ok: true, at: '2026-12-08T09:00:00Z' } } },
      health: { qwen: { state: 'cooling', until: '2026-12-30T00:00:00Z', last_error: 'weekly limit' } },
      actions: [{ id: 'youtube.upload:efmp-301-4:t3-en-video', at: '2026-12-10T11:00:00Z' }],
    }, NOW);
    assert.deepEqual(rows.filter((r) => r.status === 'warn').map((r) => r.name), ['memory', 'nlm default', 'actions', 'workers']);
    assert.equal(summary(rows), 'crew doctor: all pass, 4 warning');
    const t = table(rows);
    assert.match(t, /⚠️ workers: qwen cooling until 2026-12-30T00:00Z -> /);
    assert.match(t, /✅ disk: 20\.0 GB free$/m);
  });
});
