import test from 'node:test';
import assert from 'node:assert/strict';
import { QWEN_ROUTING, STAGES, WORKERS, qwenRouting } from '../../scripts/crew/workers.mjs';

// Owner, 2026-11-30 (ADR-0039 amendment): per-stage model for the qwen worker. qwen4-max where
// judgement dominates or a gate is easy to fail, qwen3.8-flash for the brief-following chores.
// The media stages that generate and then visually review media stay on max (owner, 2026-11-30).
const MAX = ['author', 'salvage', 'review_en', 'review_ur', 'translate', 'figures', 'refresh_figures',
  'plan_illustrations', 'teaser_script', 'teaser_clips', 'studio_media', 'audio_overview', 'pack_prep', 'pack_make',
  'intel_distill', 'maint_survey', 'maint_refactor', 'maint_adr', 'maint_review', 'triage'];
const FLASH = ['repair_en', 'fix', 'flashcards', 'slides', 'media_assemble', 'media_publish',
  'studio_publish', 'social_roundup', 'maint_docs', 'maint_skill', 'pack_finish'];

test('judgement, Urdu, SVG, code and media-QA stages run on qwen4-max', () => {
  for (const s of MAX) assert.equal(qwenRouting(s, {}), 'qwen4-max', s);
});

test('media generation and review stay on max while assembly and publish stay on flash', () => {
  for (const s of ['teaser_clips', 'studio_media', 'audio_overview']) assert.equal(qwenRouting(s, {}), 'qwen4-max', s);
  for (const s of ['media_assemble', 'media_publish', 'studio_publish']) assert.equal(qwenRouting(s, {}), 'qwen3.8-flash', s);
  // audio_overview is studio_media's legacy alias: the same work must not route to a different model
  assert.equal(qwenRouting('audio_overview', {}), qwenRouting('studio_media', {}));
});

test('brief-following stages run on qwen3.8-flash', () => {
  for (const s of FLASH) assert.equal(qwenRouting(s, {}), 'qwen3.8-flash', s);
});

test('the two tiers partition exactly the stages that carry qwen', () => {
  const qwenStages = Object.keys(STAGES).filter((s) => STAGES[s].chain.includes('qwen')).sort();
  assert.deepEqual([...MAX, ...FLASH].sort(), qwenStages);
  assert.deepEqual(Object.keys(QWEN_ROUTING).filter((s) => s !== 'default').sort(), MAX.slice().sort());
});

test('a per-stage env override changes one stage only', () => {
  const env = { CREW_QWEN_MODEL_TRANSLATE: 'qwen3.8-flash' };
  assert.equal(qwenRouting('translate', env), 'qwen3.8-flash');
  assert.equal(qwenRouting('author', env), 'qwen4-max');
  assert.equal(qwenRouting('fix', env), 'qwen3.8-flash');
});

test('CREW_QWEN_MODEL overrides the table, and a stage value overrides it', () => {
  const env = { CREW_QWEN_MODEL: 'qwen4-max' };
  assert.equal(qwenRouting('fix', env), 'qwen4-max');
  assert.equal(qwenRouting('fix', { ...env, CREW_QWEN_MODEL_FIX: 'qwen3.8-flash' }), 'qwen3.8-flash');
});

test('an absent or unknown stage falls back to flash', () => {
  assert.equal(qwenRouting(undefined, {}), 'qwen3.8-flash');
  assert.equal(qwenRouting('not_a_stage', {}), 'qwen3.8-flash');
});

test('the qwen worker passes --model for its stage and keeps --yolo', () => {
  const [bin, args] = WORKERS.qwen.cmd('do it', 'review_en');
  assert.equal(bin, 'qwen');
  assert.ok(args.includes('--yolo'));
  assert.deepEqual(args.slice(args.indexOf('--model')), ['--model', 'qwen4-max']);
  const [, fixArgs] = WORKERS.qwen.cmd('do it', 'fix');
  assert.deepEqual(fixArgs.slice(-2), ['--model', 'qwen3.8-flash']);
});

test('every routed stage exists and carries qwen', () => {
  for (const s of Object.keys(QWEN_ROUTING)) {
    if (s === 'default') continue;
    assert.ok(STAGES[s], s);
    assert.ok(STAGES[s].chain.includes('qwen'), s);
  }
});
