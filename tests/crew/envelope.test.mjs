import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { envelopeOf, outside, envelopeWhy, ownWork } from '../../scripts/crew/envelope.mjs';

const PHR = 'history/prompts/030-media-studio/1-x.green.prompt.md';

test('Study Studio jobs may change only their unit studio files', () => {
  const j = { stage: 'studio_media', course: 'EFMP-301', unit: 4 };
  const ok = ['specs/studio/efmp-301/media-unit-04.json', 'specs/studio/efmp-301/unit-04.json', 'specs/studio/efmp-301/unit-04-topic-02-mindmap-labels.json', 'static/studio/efmp-301/unit-04/topic-02/mindmap.ur.json', PHR];
  assert.deepEqual(outside(j, ok), { mode: 'enforce', files: [] });
  const bad = outside(j, [...ok, 'specs/studio/efmp-301/unit-05.json', 'scripts/crew/crew.mjs', 'docs/semester-1/efmp-301/unit-04/topic-01.mdx']);
  assert.deepEqual(bad.files, ['specs/studio/efmp-301/unit-05.json', 'scripts/crew/crew.mjs', 'docs/semester-1/efmp-301/unit-04/topic-01.mdx']);
  assert.match(envelopeWhy(j, bad.files), /^This studio_media job may change only the files its Scope names.*Revert these.*unit-05\.json/);
});

test('pack, teaser, social, intel and survey envelopes', () => {
  const pack = { stage: 'pack_make', course: 'GENG-300', unit: 1, topic: 2 };
  assert.deepEqual(outside(pack, ['specs/studio/packs/geng-300/unit-01/topic-02/cuts.json', 'static/studio/geng-300/unit-01/topic-02/poster.webp', 'specs/studio/geng-300/unit-01.json']).files, []);
  assert.deepEqual(outside(pack, ['specs/studio/packs/geng-300/unit-01/topic-03/cuts.json']).files, ['specs/studio/packs/geng-300/unit-01/topic-03/cuts.json']);
  const teaser = { stage: 'teaser_clips', course: 'EFMP-406', unit: 0 };
  assert.deepEqual(outside(teaser, ['specs/studio/teasers/media-teasers.json', 'specs/studio/teasers/efmp-406.json']).files, []);
  assert.deepEqual(outside(teaser, ['specs/studio/teaser-stats.json']).files, ['specs/studio/teaser-stats.json']);
  assert.deepEqual(outside({ ...teaser, stage: 'media_publish' }, ['specs/studio/teaser-stats.json']).files, []);
  assert.deepEqual(outside({ stage: 'social_roundup', course: 'SOCIAL' }, ['specs/social/updates.json', 'src/pages/index.tsx']).files, ['src/pages/index.tsx']);
  assert.deepEqual(outside({ stage: 'intel_distill', course: 'INTEL' }, ['specs/intelligence/daily/2026-12-11.md']).files, []);
  assert.deepEqual(outside({ stage: 'maint_survey', week: '2026-W50' }, ['specs/maintenance/2026-W50/spec.md', 'specs/maintenance/2026-W49/spec.md']).files, ['specs/maintenance/2026-W49/spec.md']);
});

test('corpus stages are observed, not enforced; open stages are unchecked', () => {
  const j = { stage: 'author', course: 'GCCE-400', unit: 6 };
  assert.equal(envelopeOf(j).mode, 'observe');
  assert.deepEqual(outside(j, ['docs/semester-2/gcce-400/unit-06/topic-01.mdx', 'specs/content/gcce-400/tasks.md', 'static/img/figures/gcce-400/unit-06/f1.svg', 'glossary.json']), { mode: 'observe', files: ['glossary.json'] });
  for (const stage of ['fix', 'salvage', 'maint_refactor', 'pr_review']) assert.deepEqual(outside({ stage, course: 'X' }, ['anything.js']), { mode: null, files: [] });
});

test('finishSuccess enforces before pushing and only logs observed files', () => {
  const src = readFileSync(new URL('../../scripts/crew/crew.mjs', import.meta.url), 'utf8');
  const fn = src.slice(src.indexOf('function finishSuccess('));
  const at = fn.indexOf('envelopeOutside(looked || j, ownWork(produced, branchDiff))');
  assert.ok(at > 0 && at < fn.indexOf('crewPush('), 'the envelope runs before the push');
  assert.match(fn, /env\.mode === 'enforce' && env\.files\.length\) return \{ ok: false, why: envelopeWhy/);
  assert.match(fn, /env\.mode === 'observe' && env\.files\.length\) log\(board, j/);
});

test('main merged into a job branch is not the job\'s own work', () => {
  const own = ['docs/semester-3/guhq-301/unit-07/index.mdx', 'static/img/figures/guhq-301/unit-07/fig-U7-4.webp'];
  const fromMain = ['.claude/skills/studio-pack/SKILL.md', 'specs/content/efmp-304/reviews/unit-02/G3/summary.md'];
  const j = { stage: 'illustrate', course: 'GUHQ-301', unit: 7 };
  assert.deepEqual(ownWork([...own, ...fromMain], [...own, '']), own);
  assert.deepEqual(outside(j, ownWork([...own, ...fromMain], own)).files, []);
  // A real stray file stays visible: it differs from main on the branch too.
  assert.deepEqual(outside(j, ownWork([...own, 'scripts/crew/crew.mjs'], [...own, 'scripts/crew/crew.mjs'])).files, ['scripts/crew/crew.mjs']);
  // No branch diff to compare (git failed): fall back to everything produced.
  assert.deepEqual(ownWork(fromMain, ['']), fromMain);
});
