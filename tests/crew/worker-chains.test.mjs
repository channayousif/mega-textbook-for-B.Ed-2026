import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WORKERS, STAGES, pickWorker, OPENCODE_MODEL, OPENCODE_SUBQ_MODEL, OPENCODE_ALLOWED, limitHit } from '../../scripts/crew/workers.mjs';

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
    'salvage': ['claude', 'agy_claude', 'codex', 'agy', 'claude_crew', 'qwen'],
    'author': ['claude', 'agy_claude', 'codex', 'agy', 'claude_crew', 'qwen'],
    'repair_en': ['claude', 'agy_claude', 'codex', 'agy', 'claude_crew', 'qwen'],
    'figures': ['codex', 'claude', 'agy_claude', 'agy', 'claude_crew', 'qwen'],
    'plan_illustrations': ['claude', 'agy_claude', 'qwen'],
    'illustrate': ['agy', 'codex', 'claude_crew'],
    'review_en': ['agy', 'agy2', 'codex', 'claude_crew', 'claude', 'agy_claude', 'agy2_claude', 'qwen'],
    'translate': ['codex', 'claude', 'agy_claude', 'agy', 'claude_crew', 'qwen'],
    'review_ur': ['claude', 'agy_claude', 'agy2_claude', 'agy', 'agy2', 'claude_crew', 'codex', 'qwen'],
    'fix': ['claude_crew', 'codex', 'agy', 'claude', 'agy_claude', 'qwen'],
    'refresh_figures': ['claude', 'agy_claude', 'codex', 'claude_crew', 'qwen'],
    'flashcards': ['claude', 'agy_claude', 'codex', 'claude_crew', 'qwen', 'opencode', 'opencode_subq'],
    'slides': ['claude', 'agy_claude', 'codex', 'claude_crew', 'qwen', 'opencode', 'opencode_subq'],
    'intel_distill': ['agy', 'agy2', 'codex', 'claude', 'agy_claude', 'agy2_claude', 'qwen', 'claude_crew', 'opencode', 'opencode_subq'],
    // Feature 030 media stages: MCP-bound steps run on claude, then claude_crew, then qwen (all three
    // carry the gflow, youtube-uploader and gemini-notebook-studio servers).
    'teaser_script': ['claude', 'agy_claude', 'claude_crew', 'qwen'],
    'teaser_clips': ['claude', 'claude_crew', 'qwen'],
    'media_assemble': ['claude', 'claude_crew', 'qwen'],
    'media_publish': ['claude', 'claude_crew', 'qwen'],
    'social_roundup': ['claude', 'agy_claude', 'claude_crew', 'codex', 'qwen', 'opencode', 'opencode_subq'],
    'studio_media': ['claude', 'claude_crew', 'qwen'],
    'studio_publish': ['claude', 'claude_crew', 'qwen'],
    'audio_overview': ['claude', 'claude_crew', 'qwen'],
    // Feature 038 content packs: MCP- and CDP-bound, like the Study Studio.
    'pack_prep': ['claude', 'claude_crew', 'qwen'],
    'pack_make': ['claude', 'claude_crew', 'qwen'],
    'pack_finish': ['claude', 'claude_crew', 'qwen'],
    'maint_survey': ['claude', 'agy_claude', 'codex', 'agy', 'claude_crew', 'qwen'],
    'maint_refactor': ['codex', 'claude', 'agy_claude', 'claude_crew', 'agy', 'qwen'],
    'maint_docs': ['claude', 'agy_claude', 'agy', 'codex', 'claude_crew', 'qwen', 'opencode', 'opencode_subq'],
    'maint_adr': ['claude', 'agy_claude', 'codex', 'agy', 'qwen', 'claude_crew'],
    'maint_skill': ['claude', 'agy_claude', 'codex', 'qwen', 'claude_crew'],
    'maint_review': ['agy', 'agy2', 'codex', 'claude', 'agy_claude', 'agy2_claude', 'claude_crew', 'qwen'],
    'triage': ['claude', 'codex', 'claude_crew', 'qwen'],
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

test('agy2 and agy2_claude are light-use only: review, distill and PR-review stages, never authoring loops', () => {
  assert.equal(WORKERS.agy2.family, 'google');
  assert.equal(WORKERS.agy2_claude.family, 'anthropic');
  assert.equal(WORKERS.agy2.cmd('x')[0], 'agy2');
  const light = ['review_en', 'review_ur', 'intel_distill', 'maint_review', 'pr_review'];
  for (const [stage, { chain }] of Object.entries(STAGES)) {
    const has = chain.includes('agy2') || chain.includes('agy2_claude');
    if (!light.includes(stage)) assert.ok(!has, `${stage} must not use agy2 (owner light-use ruling 2026-12-16)`);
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
      // so only claude_crew may follow qwen; everywhere else qwen is still the last entry. opencode
      // (free models, light stages only, 2026-12-22) is the one worker ranked after qwen.
      const after = chain.slice(chain.indexOf('qwen') + 1);
      assert.ok(after.every((w) => w === 'claude_crew' || w.startsWith('opencode')), `${stage}: only claude_crew or opencode may follow qwen`);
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

test('agy2 and agy2_claude share one minimum gap between launches (light use)', () => {
  const ok = Object.fromEntries(['agy', 'codex', 'claude_crew', 'claude', 'agy_claude', 'qwen'].map((w) => [w, { state: 'down' }]));
  const recent = { agy2: Date.now() - 5 * 60000 };
  assert.equal(pickWorker('review_en', { health: ok, running: [], lastStart: recent }), null);
  assert.equal(pickWorker('review_en', { health: ok, running: [], lastStart: { agy2: Date.now() - 31 * 60000 } }), 'agy2');
  assert.equal(pickWorker('review_en', { health: { ...ok, agy2: { state: 'down' } }, running: [], lastStart: { agy2: Date.now() - 31 * 60000 } }), 'agy2_claude');
  assert.equal(pickWorker('review_en', { health: { ...ok, agy2: { state: 'down' } }, running: [], lastStart: recent }), null);
});

test('opencode takes only light stages, always last, on free models that do not train on prompts', async () => {
  const { STAGES, WORKERS, OPENCODE_STAGES, OPENCODE_MODEL, OPENCODE_SUBQ_MODEL, OPENCODE_ALLOWED } = await import('../../scripts/crew/workers.mjs');
  const withIt = Object.entries(STAGES).filter(([, s]) => s.chain.some((w) => w.startsWith('opencode'))).map(([k]) => k).sort();
  assert.deepEqual(withIt, [...OPENCODE_STAGES].sort());
  for (const k of OPENCODE_STAGES) assert.deepEqual(STAGES[k].chain.slice(-2), ['opencode', 'opencode_subq'], k);
  // The free models share one limit, so the two workers must run different models (one per pool).
  assert.notEqual(OPENCODE_MODEL, OPENCODE_SUBQ_MODEL);
  for (const m of [OPENCODE_MODEL, OPENCODE_SUBQ_MODEL]) assert.ok(OPENCODE_ALLOWED.includes(m), m);
  assert.deepEqual(WORKERS.opencode.cmd('do it'), ['opencode', ['run', '--auto', '--print-logs', '--log-level', 'ERROR', '-m', OPENCODE_MODEL, 'do it']]);
  assert.equal(WORKERS.opencode_subq.cmd('x')[1].at(-2), OPENCODE_SUBQ_MODEL);
  assert.notEqual(WORKERS.opencode.family, WORKERS.opencode_subq.family);
});

// 2026-W52 M1 (digest 2026-12-25 C1): Opencode retired subq-savant-1.4-free, so every opencode_subq
// launch answered "ProviderModelNotFoundError: Model not found: ...". The subq lane now runs
// hy4-flash-free (already vetted for the shared pool) and the dead id leaves OPENCODE_ALLOWED.
test('2026-W52 M1: the opencode_subq lane runs a live free model and the retired id is gone', async () => {
  const source = readFileSync(new URL('../../scripts/crew/workers.mjs', import.meta.url), 'utf8');
  // Read the defaults from the source, not the imported constants: a developer's shell override
  // would otherwise hide a regression in the literal.
  const literal = (name) => new RegExp(`${name} = process\\.env\\.${name.replace(/^OPENCODE_/, 'CREW_OPENCODE_')} \\|\\| '([^']+)'`).exec(source)?.[1];
  assert.equal(literal('OPENCODE_SUBQ_MODEL'), 'opencode/hy4-flash-free');
  assert.equal(literal('OPENCODE_MODEL'), 'opencode/deepseek-v4.1-flash-free');
  assert.ok(OPENCODE_ALLOWED.includes('opencode/hy4-flash-free'), 'the subq default is in OPENCODE_ALLOWED');
  assert.ok(!OPENCODE_ALLOWED.includes('opencode/subq-savant-1.4-free'), 'retired id gone from OPENCODE_ALLOWED');
  // The retired id may appear in a comment that cites the digest; it must be gone from the code.
  const codeLines = source.split('\n').filter((l) => !/^\s*(\/\/|\/\*|\*)/.test(l)).join('\n');
  assert.ok(!codeLines.includes('subq-savant'), 'the retired id is gone from the executable lines');
  // A per-lane env override still wins, and the CLI shape is unchanged.
  process.env.CREW_OPENCODE_SUBQ_MODEL = 'opencode/override-test-free';
  try {
    const overridden = await import('../../scripts/crew/workers.mjs?subq-override=1');
    assert.equal(overridden.OPENCODE_SUBQ_MODEL, 'opencode/override-test-free');
    assert.deepEqual(overridden.WORKERS.opencode_subq.cmd('x'), ['opencode', ['run', '--auto', '--print-logs', '--log-level', 'ERROR', '-m', 'opencode/override-test-free', 'x']]);
  } finally {
    delete process.env.CREW_OPENCODE_SUBQ_MODEL;
  }
  assert.notEqual(OPENCODE_MODEL, OPENCODE_SUBQ_MODEL);
});

// 2026-W52 M1: the retired-model refusal must cool opencode_subq and refund the attempt, like any
// other provider refusal, but a finished run that merely quotes the phrase is still not a limit.
test('2026-W52 M1: a retired-model refusal is a provider failure, and a finished run quoting it is not', () => {
  for (const tail of [
    'ProviderModelNotFoundError: Model not found: opencode/subq-savant-1.4-free\nworker exited 1:',
    'Error: Model not found: opencode/subq-savant-1.4-free',
  ]) {
    assert.deepEqual(limitHit(tail, 1, 0), { quota: false, provider: true }, tail);
  }
  // The class name on its own, without the "Model not found:" clause: the reviewer caught a
  // misspelled PROVIDER_RE alternative ("providermodelfounderror") that the combined fixture above
  // masked, because the second alternative matched that same tail anyway.
  assert.deepEqual(limitHit('ProviderModelNotFoundError: opencode/subq-savant-1.4-free\nworker exited 1:', 1, 0), { quota: false, provider: true });
  // The 2026-12-10 rule: a run that exited 0 and printed its own CREW-SUMMARY finished its work,
  // so the same words in it are content, not a limit. reapOne then lands the round instead of
  // refunding and requeuing.
  for (const phrase of ['ProviderModelNotFoundError', 'Model not found: opencode/subq-savant-1.4-free']) {
    const summary = `- **Retired model**: the log says "${phrase}".\n\nCREW-SUMMARY: the model was replaced.\n`;
    assert.deepEqual(limitHit(summary, 0, 0), { quota: false, provider: false }, phrase);
  }
  // qwen, 2026-12-30: a model the account may not use is the provider's refusal, not bad work.
  assert.deepEqual(limitHit('[API Error: 403 Access to model denied. Please make sure you are eligible for using the model.]', 1, 0), { quota: false, provider: true });
  // QUOTA_RE keeps precedence when a tail carries both: a real quota is never mislabelled provider.
  assert.deepEqual(limitHit('RESOURCE_EXHAUSTED (code 429): quota reached\nModel not found: x', 1, 0), { quota: true, provider: false });
});
