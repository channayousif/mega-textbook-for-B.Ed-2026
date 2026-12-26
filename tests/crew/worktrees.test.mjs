import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { runInNewContext } from 'node:vm';
import { briefRules } from '../../scripts/crew/brief.mjs';
import { mergeTrackerRows, resolvableConflictFiles, FLASHCARDS_NEEDED } from '../../scripts/crew/batch.mjs';
import { TERMINAL } from '../../scripts/crew/state.mjs';

// Exercise the orchestrator functions without importing its stateful CLI entry point.
const source = readFileSync(new URL('../../scripts/crew/crew.mjs', import.meta.url), 'utf8');
function loadFunction(name, end, context) {
  return runInNewContext(`${source.slice(source.indexOf(`function ${name}(`), source.indexOf(end, source.indexOf(`function ${name}(`)))}\n${name}`, context);
}
function fixture(t) {
  const base = resolve('.crew');
  mkdirSync(base, { recursive: true });
  const dir = mkdtempSync(join(base, 'm1-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('prepareWorktree refreshes the report for new, reused and parent worktrees', (t) => {
  const base = fixture(t);
  const calls = [];
  const prepare = loadFunction('prepareWorktree', '\n/**', {
    WT_DIR: base, ROOT: base, SPARSE: [], join, existsSync, mkdirSync,
    linkNodeModules() {}, freeBranch() {},
    sh(cmd, args, cwd) {
      calls.push({ cmd, args: Array.from(args), cwd });
      if (args[0] === 'worktree') mkdirSync(args[5], { recursive: true });
      return { ok: false };
    },
  });
  const job = { id: 'job', branch: 'crew/test' };
  const wt = prepare({ jobs: [] }, job);
  prepare({ jobs: [] }, job);
  prepare({ jobs: [{ id: 'parent', worktree: wt }] }, { parent: 'parent' });
  assert.equal(calls.filter((c) => c.cmd === 'node' && c.cwd === wt && c.args[0] === 'scripts/report-content-status.mjs').length, 3);
  assert.equal(calls.filter((c) => c.args[0] === 'worktree').length, 1);
});

test('freeBranch removes a leftover folder holding the branch, but never a running job\'s', (t) => {
  const dir = fixture(t);
  const repo = join(dir, 'repo');
  const wtDir = join(dir, 'wt');
  mkdirSync(repo);
  const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  git(repo, 'init', '-q', '-b', 'main');
  git(repo, '-c', 'user.email=t@example.invalid', '-c', 'user.name=t', 'commit', '-q', '--allow-empty', '-m', 'base');
  const sh = (cmd, args, cwd = repo) => { try { return { ok: true, out: git(cwd, ...args) }; } catch { return { ok: false, out: '' }; } };
  const free = loadFunction('freeBranch', '\n/**', { WT_DIR: wtDir, ROOT: repo, sh });
  const left = join(wtDir, 'u05-conflict1');
  git(repo, 'worktree', 'add', '-q', '-b', 'crew/u05', left);

  free({ jobs: [{ status: 'running', worktree: left }] }, 'crew/u05');
  assert.ok(existsSync(left), 'a running job keeps its folder');
  free({ jobs: [] }, 'crew/other');
  assert.ok(existsSync(left), 'another branch is untouched');
  free({ jobs: [{ status: 'merged', worktree: left }] }, 'crew/u05');
  assert.ok(!existsSync(left), 'the leftover folder is removed');
  git(repo, 'worktree', 'add', '-q', '-B', 'crew/u05', join(wtDir, 'u05-conflict2'));
});

for (const oursDeletes of [true, false]) {
  test(`shared report modify/delete conflict stays untracked (ours deletes: ${oursDeletes})`, (t) => {
    const wt = fixture(t);
    const git = (...args) => execFileSync('git', args, { cwd: wt, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
    git('init', '-q');
    git('config', 'user.email', 'test@example.invalid');
    git('config', 'user.name', 'Crew test');
    mkdirSync(join(wt, 'static'));
    writeFileSync(join(wt, '.gitignore'), 'static/content-status.json\n');
    writeFileSync(join(wt, 'static/content-status.json'), 'base');
    git('add', '.gitignore');
    git('add', '-f', 'static/content-status.json');
    git('commit', '-qm', 'base');
    git('branch', 'other');
    const change = (deletes) => {
      if (deletes) git('rm', 'static/content-status.json');
      else { writeFileSync(join(wt, 'static/content-status.json'), 'modified'); git('add', '-u'); }
      git('commit', '-qm', deletes ? 'delete' : 'modify');
    };
    change(oursDeletes);
    git('checkout', '-q', 'other');
    change(!oursDeletes);
    git('checkout', '-q', '-');
    assert.throws(() => git('merge', '--no-edit', 'other'));
    let generated = 0;
    const resolveConflicts = loadFunction('resolveSharedConflicts', '\n/**', {
      join, writeFileSync, resolvableConflictFiles, FLASHCARDS_NEEDED,
      sh(cmd, args, cwd, { allowFail = false } = {}) {
        if (cmd === 'node') {
          generated++;
          writeFileSync(join(cwd, 'static/content-status.json'), 'regenerated');
          return { ok: true };
        }
        try { return { ok: true, out: git(...args) }; }
        catch (error) { if (!allowFail) throw error; return { ok: false, out: '' }; }
      },
    });
    assert.equal(resolveConflicts(wt), true);
    assert.equal(generated, 1);
    assert.equal(git('ls-files', 'static/content-status.json'), '');
    assert.equal(git('status', '--porcelain'), '');
    assert.equal(readFileSync(join(wt, 'static/content-status.json'), 'utf8'), 'regenerated');
    assert.equal(git('check-ignore', 'static/content-status.json'), 'static/content-status.json');
  });
}

function trackerRepo(t) {
  const wt = fixture(t);
  const git = (...args) => execFileSync('git', args, { cwd: wt, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  git('init', '-q');
  git('config', 'user.email', 'test@example.invalid');
  git('config', 'user.name', 'Crew test');
  mkdirSync(join(wt, 'specs/content/gpks-402'), { recursive: true });
  const file = join(wt, 'specs/content/gpks-402/tasks.md');
  const base = '| Unit | Stage | Status | Initials | Notes |\n|---|---|---|---|---|\n| 1 | G2 | done | crew | u1 |\n| 2 | G2 | open | | u2 |\n';
  writeFileSync(file, base);
  git('add', '.');
  git('commit', '-qm', 'base');
  git('branch', 'other');
  const commit = (text) => { writeFileSync(file, text); git('add', '-u'); git('commit', '-qm', 'change'); };
  const resolveConflicts = loadFunction('resolveSharedConflicts', '\n/**', {
    join, writeFileSync, spawnSync, mergeTrackerRows, resolvableConflictFiles, FLASHCARDS_NEEDED,
    sh(cmd, args, cwd, { allowFail = false } = {}) {
      try { return { ok: true, out: git(...args) }; }
      catch (error) { if (!allowFail) throw error; return { ok: false, out: '' }; }
    },
  });
  return { wt, git, file, base, commit, resolveConflicts };
}

test('a course tracker conflict where both sides append rows is merged and committed', (t) => {
  const { git, file, base, commit, resolveConflicts } = trackerRepo(t);
  commit(`${base}| 3 | G2 | done | crew | u3 |\n`);
  git('checkout', '-q', 'other');
  commit(`${base}| 4 | G2 | done | crew | u4 |\n`);
  git('checkout', '-q', '-');
  assert.throws(() => git('merge', '--no-edit', 'other'));
  assert.equal(resolveConflicts(git('rev-parse', '--show-toplevel')), true);
  assert.equal(git('status', '--porcelain'), '');
  assert.equal(readFileSync(file, 'utf8'), `${base}| 3 | G2 | done | crew | u3 |\n| 4 | G2 | done | crew | u4 |\n`);
});

test('a course tracker conflict where each side rewrites its own unit row is merged and committed', (t) => {
  const { git, file, base, commit, resolveConflicts } = trackerRepo(t);
  commit(base.replace('| u1 |', '| u1 redone |'));
  git('checkout', '-q', 'other');
  commit(base.replace('| 2 | G2 | open | | u2 |', '| 2 | G2 | done | crew | u2 authored |'));
  git('checkout', '-q', '-');
  assert.throws(() => git('merge', '--no-edit', 'other'));
  assert.equal(resolveConflicts(git('rev-parse', '--show-toplevel')), true);
  assert.equal(git('status', '--porcelain'), '');
  assert.equal(readFileSync(file, 'utf8'), base.replace('| u1 |', '| u1 redone |').replace('| 2 | G2 | open | | u2 |', '| 2 | G2 | done | crew | u2 authored |'));
});

test('a course tracker conflict where both sides rewrite one row differently is left for a merge fix', (t) => {
  const { git, base, commit, resolveConflicts } = trackerRepo(t);
  commit(base.replace('| u1 |', '| u1 redone |'));
  git('checkout', '-q', 'other');
  commit(base.replace('| u1 |', '| u1 again |'));
  git('checkout', '-q', '-');
  assert.throws(() => git('merge', '--no-edit', 'other'));
  assert.equal(resolveConflicts(git('rev-parse', '--show-toplevel')), false);
  assert.match(git('diff', '--name-only', '--diff-filter=U'), /specs\/content\/gpks-402\/tasks\.md/);
  git('merge', '--abort');
});

// 2026-W48 M4 (digest 2026-11-28 C4): the coverage report is regenerated, staged, and every other
// tracked file the generator rewrote is restored, so the merge commit carries only the resolution.
for (const generatorOk of [true, false]) {
  test(`a flashcards-needed.json conflict is regenerated and committed (generator ok: ${generatorOk})`, (t) => {
    const wt = fixture(t);
    const git = (...args) => execFileSync('git', args, { cwd: wt, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
    git('init', '-q');
    git('config', 'user.email', 'test@example.invalid');
    git('config', 'user.name', 'Crew test');
    mkdirSync(join(wt, 'specs/studio'), { recursive: true });
    mkdirSync(join(wt, 'static/studio/flashcards/gpks-402'), { recursive: true });
    const coverage = join(wt, 'specs/studio/flashcards-needed.json');
    const deck = join(wt, 'static/studio/flashcards/gpks-402/unit-01.json');
    writeFileSync(coverage, '{"units":["gpks-402/1"]}\n');
    writeFileSync(deck, '{"1":{"en":[]}}\n');
    git('add', '.');
    git('commit', '-qm', 'base');
    git('branch', 'other');
    writeFileSync(coverage, '{"units":["gpks-402/1","gpks-402/2"]}\n');
    git('add', '-u');
    git('commit', '-qm', 'ours');
    git('checkout', '-q', 'other');
    writeFileSync(coverage, '{"units":[]}\n');
    git('add', '-u');
    git('commit', '-qm', 'theirs');
    git('checkout', '-q', '-');
    assert.throws(() => git('merge', '--no-edit', 'other'));
    const calls = [];
    const resolveConflicts = loadFunction('resolveSharedConflicts', '\n/**', {
      join, writeFileSync, resolvableConflictFiles, FLASHCARDS_NEEDED,
      sh(cmd, args, cwd, { allowFail = false } = {}) {
        if (cmd === 'node') {
          calls.push(Array.from(args));
          if (!generatorOk) return { ok: false, out: '' };
          writeFileSync(join(cwd, 'specs/studio/flashcards-needed.json'), '{"units":["gpks-402/2"]}\n');
          writeFileSync(join(cwd, 'static/studio/flashcards/gpks-402/unit-01.json'), '{"1":{"en":[{"term":"rewritten"}]}}\n');
          return { ok: true, out: '' };
        }
        try { return { ok: true, out: git(...args) }; }
        catch (error) { if (!allowFail) throw error; return { ok: false, out: '' }; }
      },
    });
    assert.equal(resolveConflicts(wt), generatorOk);
    assert.deepEqual(calls, [['scripts/build-studio-index.mjs', '--coverage']]);
    if (!generatorOk) {
      assert.match(git('diff', '--name-only', '--diff-filter=U'), /specs\/studio\/flashcards-needed\.json/);
      git('merge', '--abort');
      return;
    }
    assert.equal(git('status', '--porcelain'), '');
    assert.equal(readFileSync(coverage, 'utf8'), '{"units":["gpks-402/2"]}\n');
    assert.equal(readFileSync(deck, 'utf8'), '{"1":{"en":[]}}\n');
  });
}

test('common brief rules keep every worker scratch file inside its worktree', () => {
  const rules = briefRules;
  for (const self of [true, false]) {
    assert.match(rules({}, self), /keep all scratch files inside your worktree/);
    assert.match(rules({}, self), /never use `\/tmp`/);
  }
});

test('pruneScratch drops worker folders in .crew but keeps the dispatcher files', (t) => {
  const wt = fixture(t);
  mkdirSync(join(wt, '.crew', 'main-baseline', 'docs'), { recursive: true });
  writeFileSync(join(wt, '.crew', 'main-baseline', 'docs', 'a.md'), 'x');
  writeFileSync(join(wt, '.crew', 'brief.md'), 'brief');
  writeFileSync(join(wt, '.crew', 'content-final.log'), 'log');
  const prune = loadFunction('pruneScratch', '\n/**', { join, existsSync, readdirSync, rmSync });
  prune(wt);
  prune(join(wt, 'missing'));
  assert.equal(existsSync(join(wt, '.crew', 'main-baseline')), false);
  assert.equal(existsSync(join(wt, '.crew', 'brief.md')), true);
  assert.equal(existsSync(join(wt, '.crew', 'content-final.log')), true);
});

test('dropWaitingWorktrees removes folders of ready and batched jobs unless a running job uses them', (t) => {
  const base = fixture(t);
  const dirs = ['ready', 'batched', 'shared', 'running', 'open'].map((n) => { const d = join(base, n); mkdirSync(d); return d; });
  const removed = [];
  const drop = loadFunction('dropWaitingWorktrees', '\n/**', {
    DRY: false, ROOT: base, existsSync, console,
    sh(cmd, args) { removed.push(args.at(-1)); },
  });
  drop({ jobs: [
    { id: 'a', status: 'ready', worktree: dirs[0] },
    { id: 'b', status: 'batched', worktree: dirs[1] },
    { id: 'c', status: 'ready', worktree: dirs[2] },
    { id: 'c-cifix1', status: 'running', worktree: dirs[2] },
    { id: 'd', status: 'running', worktree: dirs[3] },
    { id: 'e', status: 'pr_open', worktree: dirs[4] },
    { id: 'f', status: 'ready', worktree: join(base, 'gone') },
    { id: 'g', status: 'ready' },
  ] });
  assert.deepEqual(removed, [dirs[0], dirs[1]]);
});

// 2026-W51 M4: closed, queued and blocked jobs release a spare folder. Real git, so each rule is
// checked against what git reports and what `worktree remove` does.
function idleRepo(t) {
  const dir = fixture(t);
  const repo = join(dir, 'repo');
  const wtDir = join(dir, 'wt');
  mkdirSync(repo);
  const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  git(repo, 'init', '-q', '-b', 'main');
  git(repo, 'config', 'user.email', 't@example.invalid');
  git(repo, 'config', 'user.name', 't');
  writeFileSync(join(repo, '.gitignore'), '.crew/\n');
  writeFileSync(join(repo, 'tracked.md'), 'base\n');
  git(repo, 'add', '.');
  git(repo, 'commit', '-qm', 'base');
  git(repo, 'update-ref', 'refs/remotes/origin/main', 'HEAD');
  const add = (name, root = wtDir) => {
    const path = join(root, name);
    git(repo, 'worktree', 'add', '-q', '-b', `crew/${name}`, path);
    return path;
  };
  const commit = (path) => git(path, 'commit', '-q', '--allow-empty', '-m', 'work');
  const logs = [];
  const run = (jobs, { DRY = false } = {}) => loadFunction('dropWaitingWorktrees', '\n/**', {
    DRY, ROOT: repo, WT_DIR: wtDir, TERMINAL, existsSync, resolve, sep,
    console: { log: (line) => logs.push(line) },
    sh(cmd, args, cwd = repo) { try { return { ok: true, out: git(cwd, ...args) }; } catch { return { ok: false, out: '' }; } },
  })({ jobs });
  const branches = () => git(repo, 'branch', '--format=%(refname:short)').split('\n');
  return { dir, git, add, commit, run, branches, logs };
}
const job = (id, status, worktree) => ({ id, status, worktree });

test('dropWaitingWorktrees releases clean folders of closed, queued and blocked jobs and keeps their branches', (t) => {
  const { add, commit, run, branches } = idleRepo(t);
  const jobs = ['closed', 'queued', 'blocked'].map((status) => job(status, status, add(status)));
  const ahead = job('closed-ahead', 'closed', add('closed-ahead'));
  commit(ahead.worktree);
  // Ignored dispatcher files do not make a folder dirty.
  mkdirSync(join(jobs[1].worktree, '.crew'));
  writeFileSync(join(jobs[1].worktree, '.crew', 'brief.md'), 'brief');
  run([...jobs, ahead]);
  for (const j of [...jobs, ahead]) {
    assert.ok(!existsSync(j.worktree), `${j.id} folder is removed`);
    assert.ok(branches().includes(`crew/${j.id}`), `${j.id} branch is kept`);
  }
});

test('dropWaitingWorktrees keeps idle folders with uncommitted or untracked files', (t) => {
  const { git, add, run } = idleRepo(t);
  const jobs = [];
  for (const status of ['closed', 'queued', 'blocked', 'gate_red', 'merged']) {
    for (const [kind, dirty] of [
      ['modified', (p) => writeFileSync(join(p, 'tracked.md'), 'changed\n')],
      ['staged', (p) => { writeFileSync(join(p, 'new.md'), 'x'); git(p, 'add', 'new.md'); }],
      ['untracked', (p) => writeFileSync(join(p, 'new.md'), 'x')],
    ]) {
      const j = job(`${status}-${kind}`, status, add(`${status}-${kind}`));
      dirty(j.worktree);
      jobs.push(j);
    }
  }
  // A repository setting that hides untracked files must not hide them from the check.
  git(jobs[0].worktree, 'config', 'status.showUntrackedFiles', 'no');
  run(jobs);
  for (const j of jobs) assert.ok(existsSync(j.worktree), `${j.id} is kept`);
});

test('dropWaitingWorktrees keeps a queued, blocked, gate_red or merged folder with commits ahead of origin/main, or when that is unknown', (t) => {
  const { git, add, commit, run } = idleRepo(t);
  const jobs = ['queued', 'blocked', 'gate_red', 'merged'].map((status) => job(status, status, add(status)));
  for (const j of jobs) commit(j.worktree);
  run(jobs);
  for (const j of jobs) assert.ok(existsSync(j.worktree), `${j.id} is kept`);
  for (const status of ['queued', 'gate_red']) {
    const unknown = job(`unknown-${status}`, status, add(`unknown-${status}`));
    git(unknown.worktree, 'update-ref', '-d', 'refs/remotes/origin/main');
    run([unknown]);
    assert.ok(existsSync(unknown.worktree), `a failing git command keeps the ${status} folder`);
  }
});

test('dropWaitingWorktrees keeps an idle folder used by a running job, shared with an open job, outside WT_DIR, or of another status', (t) => {
  const { dir, add, run } = idleRepo(t);
  const jobs = [];
  const keep = [];
  for (const other of ['running', 'gate_red', 'pr_open']) {
    const path = add(`shared-${other}`);
    keep.push(path);
    jobs.push(job(`closed-${other}`, 'closed', path), job(`other-${other}`, other, path));
  }
  // Two open jobs on one folder: neither may release it.
  const pair = add('open-pair');
  keep.push(pair);
  jobs.push(job('pair-queued', 'queued', pair), job('pair-blocked', 'blocked', pair));
  // The open job comes second for queued and blocked owners too.
  for (const status of ['queued', 'blocked']) {
    const path = add(`${status}-parent`);
    keep.push(path);
    jobs.push(job(status, status, path), job(`${status}-fix`, 'pr_open', path));
  }
  for (const status of ['closed', 'queued', 'blocked', 'gate_red', 'merged']) {
    const path = add(`${status}-outside`, join(dir, 'elsewhere'));
    keep.push(path);
    jobs.push(job(`${status}-outside`, status, path));
  }
  for (const status of ['pr_open']) {
    const path = add(status);
    keep.push(path);
    jobs.push(job(status, status, path));
  }
  run(jobs);
  for (const path of keep) assert.ok(existsSync(path), `${path} is kept`);
});

test('dropWaitingWorktrees removes a folder shared only with a finished job', (t) => {
  const { add, run } = idleRepo(t);
  const path = add('u01');
  run([job('a', 'merged', path), job('b', 'closed', path)]);
  assert.ok(!existsSync(path));
});

// 2026-W52 M3: W51 M4 released closed and queued folders but left the gate_red and merged class,
// so launches were held again by idle folders three days after that fix.
test('dropWaitingWorktrees releases clean gate_red and merged folders and keeps their branches', (t) => {
  const { add, run, branches } = idleRepo(t);
  const names = ['red', 'merged', 'review2'];
  const jobs = [
    job('gate-red', 'gate_red', add(names[0])),
    job('merged', 'merged', add(names[1])),
    // A merged review child keeps its folder because its own cleanup returns early for a parent.
    { id: 'maint-w52-m1-review2', parent: 'maint-w52-m1', status: 'merged', worktree: add(names[2]) },
  ];
  run(jobs);
  for (const [i, j] of jobs.entries()) {
    assert.ok(!existsSync(j.worktree), `${j.id} folder is removed`);
    assert.ok(branches().includes(`crew/${names[i]}`), `${j.id} branch is kept`);
  }
});

test('dropWaitingWorktrees keeps a gate_red or merged folder shared with a queued fix', (t) => {
  const { add, run } = idleRepo(t);
  const jobs = [];
  const keep = [];
  for (const status of ['gate_red', 'merged']) {
    const path = add(`${status}-parent`);
    keep.push(path);
    jobs.push(job(status, status, path), job(`${status}-cifix1`, 'queued', path));
  }
  run(jobs);
  for (const path of keep) assert.ok(existsSync(path), `${path} is kept for its queued fix`);
});

test('dropWaitingWorktrees dry run only prints', (t) => {
  const { add, run, logs } = idleRepo(t);
  const jobs = ['ready', 'closed', 'queued', 'blocked', 'gate_red', 'merged'].map((status) => job(status, status, add(status)));
  run(jobs, { DRY: true });
  for (const j of jobs) assert.ok(existsSync(j.worktree), `${j.id} is kept`);
  assert.deepEqual(logs, jobs.map((j) => `[dry-run] would remove the worktree of ${j.id}`));
});
