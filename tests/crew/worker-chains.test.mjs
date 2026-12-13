import test from 'node:test';
import assert from 'node:assert/strict';
import { WORKERS, STAGES, pickWorker } from '../../scripts/crew/workers.mjs';

test('agy_claude stands in for claude when claude is cooling', () => {
  const health = { claude: { state: 'cooling', until: new Date(Date.now() + 36e5).toISOString() } };
  assert.equal(pickWorker('author', { health, running: [] }), 'agy_claude');
});

test('agy_claude is anthropic, so it never reviews claude-authored work', () => {
  assert.equal(WORKERS.agy_claude.family, 'anthropic');
  // qwen (2026-11-30) is a fifth family, so the review is no longer stranded here; it waits (null)
  // only when qwen is down as well.
  const down = (workers) => Object.fromEntries(workers.map((w) => [w, { state: 'down' }]));
  assert.equal(pickWorker('review_en', { health: down(['agy', 'agy2', 'codex', 'claude_crew']), running: [], excludeFamilies: ['anthropic'] }), 'qwen');
  assert.equal(pickWorker('review_en', { health: down(['agy', 'agy2', 'codex', 'claude_crew', 'qwen']), running: [], excludeFamilies: ['anthropic'] }), null);
});

test('every chain names only known workers', () => {
  for (const [stage, { chain }] of Object.entries(STAGES)) for (const w of chain) assert.ok(WORKERS[w], `${stage}: ${w}`);
});

test('2026-W49 M1: the distill and owner-gated maintenance chains end with claude_crew', () => {
  const expected = {
    'salvage': ['claude', 'agy_claude', 'agy2_claude', 'codex', 'agy', 'agy2', 'claude_crew', 'qwen'],
    'author': ['claude', 'agy_claude', 'agy2_claude', 'codex', 'agy', 'agy2', 'claude_crew', 'qwen'],
    'repair_en': ['claude', 'agy_claude', 'agy2_claude', 'codex', 'agy', 'agy2', 'claude_crew', 'qwen'],
    'figures': ['codex', 'claude', 'agy_claude', 'agy2_claude', 'agy', 'agy2', 'claude_crew', 'qwen'],
    'plan_illustrations': ['claude', 'agy_claude', 'agy2_claude', 'qwen'],
    'illustrate': ['agy', 'codex', 'claude_crew'],
    'review_en': ['agy', 'agy2', 'codex', 'claude_crew', 'claude', 'agy_claude', 'agy2_claude', 'qwen'],
    'translate': ['codex', 'claude', 'agy_claude', 'agy2_claude', 'agy', 'agy2', 'claude_crew', 'qwen'],
    'review_ur': ['claude', 'agy_claude', 'agy2_claude', 'agy', 'agy2', 'claude_crew', 'codex', 'qwen'],
    'fix': ['claude_crew', 'codex', 'agy', 'agy2', 'claude', 'agy_claude', 'agy2_claude', 'qwen'],
    'refresh_figures': ['claude', 'agy_claude', 'agy2_claude', 'codex', 'claude_crew', 'qwen'],
    'flashcards': ['claude', 'agy_claude', 'agy2_claude', 'codex', 'claude_crew', 'qwen'],
    'slides': ['claude', 'agy_claude', 'agy2_claude', 'codex', 'claude_crew', 'qwen'],
    'intel_distill': ['agy', 'agy2', 'codex', 'claude', 'agy_claude', 'agy2_claude', 'qwen', 'claude_crew'],
    // Feature 030 media stages: MCP-bound steps run on claude, then claude_crew, then qwen (all three
    // carry the gflow, youtube-uploader and gemini-notebook-studio servers).
    'teaser_script': ['claude', 'agy_claude', 'agy2_claude', 'claude_crew', 'qwen'],
    'teaser_clips': ['claude', 'claude_crew', 'qwen'],
    'media_assemble': ['claude', 'claude_crew', 'qwen'],
    'media_publish': ['claude', 'claude_crew', 'qwen'],
    'social_roundup': ['claude', 'agy_claude', 'agy2_claude', 'claude_crew', 'codex', 'qwen'],
    'studio_media': ['claude', 'claude_crew', 'qwen'],
    'studio_publish': ['claude', 'claude_crew', 'qwen'],
    'audio_overview': ['claude', 'claude_crew', 'qwen'],
    // Feature 038 content packs: MCP- and CDP-bound, like the Study Studio.
    'pack_prep': ['claude', 'claude_crew', 'qwen'],
    'pack_make': ['claude', 'claude_crew', 'qwen'],
    'pack_finish': ['claude', 'claude_crew', 'qwen'],
    'maint_survey': ['claude', 'agy_claude', 'agy2_claude', 'codex', 'agy', 'agy2', 'claude_crew', 'qwen'],
    'maint_refactor': ['codex', 'claude', 'agy_claude', 'agy2_claude', 'claude_crew', 'agy', 'agy2', 'qwen'],
    'maint_docs': ['claude', 'agy_claude', 'agy2_claude', 'agy', 'agy2', 'codex', 'claude_crew', 'qwen'],
    'maint_adr': ['claude', 'agy_claude', 'agy2_claude', 'codex', 'agy', 'agy2', 'qwen', 'claude_crew'],
    'maint_skill': ['claude', 'agy_claude', 'agy2_claude', 'codex', 'qwen', 'claude_crew'],
    'maint_review': ['agy', 'agy2', 'codex', 'claude', 'agy_claude', 'agy2_claude', 'claude_crew', 'qwen'],
    // Independent review of non-crew PRs for the reviewer account: never the anthropic family.
    'pr_review': ['agy', 'agy2', 'codex'],
  };
  assert.deepEqual(Object.fromEntries(Object.entries(STAGES).map(([stage, { chain }]) => [stage, chain])), expected);
});

// 2026-W49 M1: the distill stalled six days because its chain had no claude_crew and agy, codex and
// qwen were all cooling (2026-12-01 C2). claude_crew is now the final fallback, after qwen.
test('2026-W49 M1: intel_distill falls back to claude_crew when every earlier worker is unavailable', () => {
  const until = new Date(Date.now() + 36e5).toISOString();
  const health = Object.fromEntries(
    ['agy', 'agy2', 'codex', 'claude', 'agy_claude', 'agy2_claude'].map((w) => [w, { state: 'down' }]),
  );
  health.qwen = { state: 'cooling', until };
  assert.equal(pickWorker('intel_distill', { health, running: [] }), 'claude_crew');
});

test('Feature 034: agy2 follows agy and agy2_claude follows agy_claude, never in illustrate', () => {
  assert.equal(WORKERS.agy2.family, 'google');
  assert.equal(WORKERS.agy2_claude.family, 'anthropic');
  assert.equal(WORKERS.agy2.cmd('x')[0], 'agy2');
  for (const [stage, { chain }] of Object.entries(STAGES)) {
    if (chain.includes('agy') && stage !== 'illustrate') assert.equal(chain[chain.indexOf('agy') + 1], 'agy2', stage);
    if (chain.includes('agy_claude')) assert.equal(chain[chain.indexOf('agy_claude') + 1], 'agy2_claude', stage);
  }
  assert.deepEqual(STAGES.illustrate.chain, ['agy', 'codex', 'claude_crew']);
});

test('agy2 stands in for agy when agy is cooling', () => {
  const health = { agy: { state: 'cooling', until: new Date(Date.now() + 36e5).toISOString() } };
  assert.equal(pickWorker('review_en', { health, running: [] }), 'agy2');
});

// qwen was added on 2026-11-30 as capacity for the week every worker was cooling at once (0 running,
// 26 queued). The owner ruled it a fallback only: no stage's authorship order may change.
test('qwen is a fallback: it never ranks first in any chain', () => {
  for (const [stage, { chain }] of Object.entries(STAGES)) {
    assert.notEqual(chain[0], 'qwen', stage);
    if (chain.includes('qwen')) {
      // 2026-W49 M1: claude_crew is the final fallback on intel_distill, maint_adr and maint_skill,
      // so only claude_crew may follow qwen; everywhere else qwen is still the last entry.
      const after = chain.slice(chain.indexOf('qwen') + 1);
      assert.ok(after.every((w) => w === 'claude_crew'), `${stage}: only claude_crew may follow qwen`);
    }
  }
});

test('qwen is its own family, so it may review any existing worker\'s work', () => {
  assert.equal(WORKERS.qwen.family, 'qwen');
  assert.equal(WORKERS.qwen.maxConcurrent, 1);
  const health = {};
  // every original family can still be excluded and leave a reviewer for a qwen-eligible stage
  for (const fam of ['anthropic', 'openai', 'google', 'longcat']) {
    assert.ok(pickWorker('review_en', { health, running: [], excludeFamilies: [fam] }), fam);
  }
  // and a qwen-authored unit stays reviewable by the seven original workers
  assert.equal(pickWorker('review_en', { health, running: [], excludeFamilies: ['qwen'] }), 'agy');
});

test('qwen carries a job when every ranked worker is cooling', () => {
  const until = new Date(Date.now() + 36e5).toISOString();
  const all = ['claude', 'agy_claude', 'agy2_claude', 'codex', 'agy', 'agy2', 'claude_crew'];
  const health = Object.fromEntries(all.map((w) => [w, { state: 'cooling', until }]));
  assert.equal(pickWorker('author', { health, running: [] }), 'qwen');
  assert.equal(pickWorker('review_en', { health, running: [] }), 'qwen');
  // one slot, and an unrelated worker cooling must not push text work onto qwen
  assert.equal(pickWorker('author', { health: {}, running: [{ worker: 'qwen' }] }), 'claude');
  const qwenBusy = Object.fromEntries(all.map((w) => [w, { state: 'cooling', until }]));
  assert.equal(pickWorker('author', { health: qwenBusy, running: [{ worker: 'qwen' }] }), null);
});
