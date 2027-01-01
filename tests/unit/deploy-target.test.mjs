import { describe, expect, it, beforeAll, afterAll } from 'vitest';
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// pick_target in scripts/deploy-prod.sh: the newest version of main that passed CI, never an older one.
const fn = readFileSync('scripts/deploy-prod.sh', 'utf8').match(/^pick_target\(\) \{[\s\S]*?^\}/m)[0];
let dir; let sha;
const git = (...a) => execFileSync('git', ['-C', dir, '-c', 'user.name=t', '-c', 'user.email=t@example.com', ...a], { encoding: 'utf8' }).trim();

/** Run pick_target with a stub `gh` that answers with these runs (null: the query fails). */
function pick(live, runs) {
  writeFileSync(join(dir, 'runs.json'), JSON.stringify({ workflow_runs: runs ?? [] }));
  writeFileSync(join(dir, 'gh'), `#!/usr/bin/env bash\n${runs ? 'while [ "$1" != --jq ]; do shift; done; jq -r "$2" "$RUNS"' : 'exit 1'}\n`);
  chmodSync(join(dir, 'gh'), 0o755);
  return execFileSync('bash', ['-c', `set -euo pipefail\nREPO="$1"; OWNER_REPO=x/y\n${fn}\npick_target "$2"`, '_', dir, live],
    { encoding: 'utf8', env: { ...process.env, PATH: `${dir}:${process.env.PATH}`, RUNS: join(dir, 'runs.json') } }).trim();
}
let n = 0;
const run = (i, conclusion = 'success', status = 'completed') => ({ head_sha: sha[i], run_number: ++n, status, conclusion });
const pending = (i) => run(i, null, 'in_progress');

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), 'deploy-target-'));
  execFileSync('git', ['init', '-q', '-b', 'main', dir]);
  sha = [0, 1, 2, 3].map((i) => { git('commit', '-q', '--allow-empty', '-m', `c${i}`); return git('rev-parse', 'HEAD'); });
  git('update-ref', 'refs/remotes/origin/main', sha[3]);
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe('pick_target', () => {
  it('takes the tip when it passed', () => expect(pick(sha[0], [run(1), run(2), run(3)])).toBe(sha[3]));
  it('takes the newest passed version while the tip is still running', () => expect(pick(sha[0], [run(1), run(2), pending(3)])).toBe(sha[2]));
  it('skips a red version', () => expect(pick(sha[0], [run(1), run(2, 'failure'), pending(3)])).toBe(sha[1]));
  it('reads the latest run of a version, not an earlier green one', () => expect(pick(sha[2], [run(3), run(3, 'failure')])).toBe(''));
  it('never goes back to an older version', () => expect(pick(sha[2], [run(0), run(1), run(2), pending(3)])).toBe(''));
  it('holds when GitHub does not answer', () => expect(pick(sha[0], null)).toBe(''));
  it('considers only the tip when the live version is unknown', () => {
    expect(pick('none', [run(2), pending(3)])).toBe('');
    expect(pick('none', [run(2), run(3)])).toBe(sha[3]);
  });
});
