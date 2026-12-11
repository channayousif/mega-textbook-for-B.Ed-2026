// Feature 040 (FR-013, #1105): crew status and crew doctor warn when the owner checkout is far behind
// main, and only read it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkoutFacts, checkoutLine, BEHIND_WARN } from '../../scripts/crew/checkout.mjs';
import { evaluate } from '../../scripts/crew/doctor.mjs';

const sh = (cwd, ...a) => { const r = spawnSync('git', a, { cwd, encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); return r.stdout.trim(); };

test('the line appears only past the threshold, and names rule changes', () => {
  assert.equal(checkoutLine(null), null);
  assert.equal(checkoutLine({ branch: 'main', behind: BEHIND_WARN - 1, rules: 3 }), null);
  assert.equal(checkoutLine({ branch: 'x', behind: null, rules: null }), null);
  assert.match(checkoutLine({ branch: 'fix/old', behind: 1624, rules: 26 }), /fix\/old, 1624 commit\(s\) behind main, 26 of them change AGENTS\.md or the skills/);
  assert.doesNotMatch(checkoutLine({ branch: 'b', behind: 60, rules: 0 }), /of them/);
});

test('facts are read from a real checkout without changing it', () => {
  const up = mkdtempSync(join(tmpdir(), 'up-'));
  sh(up, 'init', '-q', '-b', 'main');
  sh(up, 'config', 'user.email', 't@example.test'); sh(up, 'config', 'user.name', 't');
  writeFileSync(join(up, 'a.txt'), '0'); sh(up, 'add', '.'); sh(up, 'commit', '-qm', 'c0');
  const owner = join(mkdtempSync(join(tmpdir(), 'own-')), 'co');
  sh(tmpdir(), 'clone', '-q', up, owner);
  sh(owner, 'switch', '-qc', 'feature/old');
  for (let i = 1; i <= 3; i++) { writeFileSync(join(up, 'a.txt'), String(i)); sh(up, 'commit', '-qam', `c${i}`); }
  mkdirSync(join(up, '.claude/skills/x'), { recursive: true });
  writeFileSync(join(up, '.claude/skills/x/SKILL.md'), 's'); sh(up, 'add', '.'); sh(up, 'commit', '-qm', 'skill');
  sh(owner, 'fetch', '-q');
  const before = sh(owner, 'rev-parse', 'HEAD');
  const f = checkoutFacts(owner, join(tmpdir(), 'no-such-root'));
  assert.deepEqual(f, { branch: 'feature/old', behind: 4, rules: 1 });
  assert.match(checkoutLine(f, 3), /feature\/old, 4 commit\(s\) behind main, 1 of them/);
  assert.equal(sh(owner, 'rev-parse', 'HEAD'), before);
  assert.equal(sh(owner, 'rev-parse', '--abbrev-ref', 'HEAD'), 'feature/old');
  assert.equal(checkoutFacts(join(tmpdir(), 'missing-checkout')), null);
});

test('crew doctor shows a warn row with the fix, never a fail', () => {
  const base = { diskMb: 20000, memMb: 6000, gh: true, clis: {}, gflow: true, cdp: {}, nlm: {}, youtube: { ok: true }, openclaw: true, health: {}, actions: [] };
  const row = (p) => evaluate({ ...base, ...p }).find((r) => r.check === 'checkout' || r.name === 'checkout' || Object.values(r).includes('checkout'));
  const stale = row({ checkout: { branch: 'fix/old', behind: 1624, rules: 26 } });
  assert.ok(stale);
  assert.ok(Object.values(stale).includes('warn'));
  assert.match(JSON.stringify(stale), /git switch main && git pull --ff-only/);
  assert.ok(Object.values(row({ checkout: { branch: 'main', behind: 0, rules: 0 } })).includes('pass'));
});
