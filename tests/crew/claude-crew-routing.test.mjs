import test from 'node:test';
import assert from 'node:assert/strict';
import { CLAUDE_CREW_FULL, CLAUDE_CREW_LIGHT, QWEN_ROUTING, WORKERS, claudeCrewRouting } from '../../scripts/crew/workers.mjs';

// Owner, 2026-12-25: claude_crew runs LongCat-2.5 for complex (judgement) stages and
// LongCat-2.6-Flash-Preview (0.5x usage on the 5M daily token quota) for light, brief-following ones.
// The judgement set is QWEN_ROUTING's max tier, so both workers agree on what counts as judgement work.
const COMPLEX = ['author', 'salvage', 'review_en', 'review_ur', 'translate', 'figures', 'refresh_figures',
  'plan_illustrations', 'teaser_script', 'teaser_clips', 'studio_media', 'audio_overview', 'pack_prep', 'pack_make',
  'intel_distill', 'maint_survey', 'maint_refactor', 'maint_adr', 'maint_review', 'triage'];
const LIGHT = ['repair_en', 'fix', 'flashcards', 'slides', 'media_assemble', 'media_publish',
  'studio_publish', 'social_roundup', 'maint_docs', 'maint_skill', 'pack_finish', 'illustrate'];

test('complex stages run on LongCat-2.5', () => {
  for (const s of COMPLEX) assert.equal(claudeCrewRouting(s, {}), CLAUDE_CREW_FULL, s);
});

test('light stages and unknown stages run on LongCat-2.6-Flash-Preview', () => {
  for (const s of [...LIGHT, 'a_stage_nobody_listed', undefined]) assert.equal(claudeCrewRouting(s, {}), CLAUDE_CREW_LIGHT, String(s));
});

test('the model ids are the ones the LongCat account lists', () => {
  assert.equal(CLAUDE_CREW_FULL, 'LongCat-2.5');
  assert.equal(CLAUDE_CREW_LIGHT, 'LongCat-2.6-Flash-Preview');
});

test('the complex set is exactly the qwen max tier, so the two workers cannot drift', () => {
  const qwenMax = Object.keys(QWEN_ROUTING).filter((s) => s !== 'default' && QWEN_ROUTING[s] === 'qwen4-max').sort();
  assert.deepEqual(COMPLEX.slice().sort(), qwenMax);
});

test('a per-stage env override changes one stage only; the global override beats the table', () => {
  const one = { CREW_CLAUDE_CREW_MODEL_TRANSLATE: CLAUDE_CREW_LIGHT };
  assert.equal(claudeCrewRouting('translate', one), CLAUDE_CREW_LIGHT);
  assert.equal(claudeCrewRouting('author', one), CLAUDE_CREW_FULL);
  const all = { CREW_CLAUDE_CREW_MODEL: 'X', CREW_CLAUDE_CREW_MODEL_AUTHOR: 'Y' };
  assert.equal(claudeCrewRouting('fix', all), 'X');
  assert.equal(claudeCrewRouting('author', all), 'Y');
});

test('the claude_crew command passes --model for the stage', () => {
  const [bin, args] = WORKERS.claude_crew.cmd('task', 'review_en');
  assert.equal(bin, 'claude-crew');
  assert.equal(args[args.indexOf('--model') + 1], CLAUDE_CREW_FULL);
  const light = WORKERS.claude_crew.cmd('task', 'slides')[1];
  assert.equal(light[light.indexOf('--model') + 1], CLAUDE_CREW_LIGHT);
});
