/** scripts/check-concept-graph.mjs: prerequisites that cross units and courses (#828, style guide v4.7). */
import { describe, it, expect, afterEach } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const GATE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'scripts', 'check-concept-graph.mjs');
let root;
afterEach(() => { if (root) rmSync(root, { recursive: true, force: true }); root = undefined; });

/** `units`: { 'efmp-302/1': { 'CON:EFMP-302-1-1': '-' } }, one concept table per unit. */
function run(units) {
  root = mkdtempSync(join(tmpdir(), 'bed-concepts-'));
  for (const [key, concepts] of Object.entries(units)) {
    const [course, n] = key.split('/');
    const unit = `unit-0${n}`;
    mkdirSync(join(root, 'docs', 'semester-1', course, unit), { recursive: true });
    writeFileSync(join(root, 'docs', 'semester-1', course, unit, 'index.mdx'), '---\ntitle: x\n---\n');
    mkdirSync(join(root, 'specs', 'content', course, 'concepts'), { recursive: true });
    writeFileSync(join(root, 'specs', 'content', course, 'concepts', `${unit}.md`), [
      '| Concept ID | Label EN | Label UR | Prerequisites | Topic | SLO refs | Assessment item IDs |',
      '|---|---|---|---|---|---|---|',
      ...Object.entries(concepts).map(([id, pre]) => `| ${id} | a | b | ${pre} | ${n}.1 | SLO:X | - |`), ''].join('\n'));
  }
  const res = spawnSync('node', [GATE], { env: { ...process.env, CONTENT_ROOT: root }, encoding: 'utf8' });
  return { code: res.status, out: (res.stdout || '') + (res.stderr || '') };
}

describe('concept graph across units', () => {
  it('accepts a prerequisite from an earlier unit and from another course', () => {
    const { code, out } = run({
      'efmp-301/2': { 'CON:EFMP-301-2-1': '-' },
      'efmp-302/1': { 'CON:EFMP-302-1-1': '-' },
      'efmp-302/2': { 'CON:EFMP-302-2-1': 'CON:EFMP-302-1-1, CON:EFMP-301-2-1' },
    });
    expect(out).toMatch(/consistent/);
    expect(code).toBe(0);
  });
  it('rejects a prerequisite that exists nowhere', () => {
    expect(run({ 'efmp-302/1': { 'CON:EFMP-302-1-1': 'CON:EFMP-302-9-9' } }).out).toMatch(/not a concept in any unit/);
  });
  it('rejects a prerequisite from a later unit of the same course', () => {
    expect(run({
      'efmp-302/1': { 'CON:EFMP-302-1-1': 'CON:EFMP-302-2-1' },
      'efmp-302/2': { 'CON:EFMP-302-2-1': '-' },
    }).out).toMatch(/later unit of the same course/);
  });
  it('rejects a cycle that runs through two courses', () => {
    expect(run({
      'efmp-301/1': { 'CON:EFMP-301-1-1': 'CON:EFMP-302-1-1' },
      'efmp-302/1': { 'CON:EFMP-302-1-1': 'CON:EFMP-301-1-1' },
    }).out).toMatch(/cycle across units/);
  });
});
