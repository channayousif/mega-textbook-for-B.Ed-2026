/**
 * The crew's workers and stages (ops/crew/README.md).
 *
 * A worker is one headless agent CLI with its own subscription. A stage is one
 * pipeline step with a RANKED chain of workers, so a worker that is cooling on a
 * quota or session limit is skipped and the job goes to the next one instead of
 * waiting. openclaw is deliberately absent: it is the owner's message channel
 * (notify.mjs), not a worker.
 */

/**
 * Feature 034 (quota efficiency): the `claude` worker's model and effort per stage, so the weekly
 * Max quota goes further. Opus where judgement dominates (authoring, reviewing, planning,
 * surveying); Sonnet where the worker follows a written brief (repairs, translation, figures,
 * decks, media and maintenance chores). A stage not listed uses `default`. Override one stage
 * without a code change: CREW_CLAUDE_MODEL_<STAGE>=opus, CREW_CLAUDE_EFFORT_<STAGE>=high
 * (stage name upper-cased). Measure the effect with scripts/ops/claude-usage.mjs.
 */
export const CLAUDE_ROUTING = {
  default: { model: 'sonnet', effort: 'medium' },
  author: { model: 'opus', effort: 'high' },
  review_en: { model: 'opus', effort: 'high' },
  review_ur: { model: 'opus', effort: 'high' },
  plan_illustrations: { model: 'opus', effort: 'medium' },
  teaser_script: { model: 'opus', effort: 'medium' },
  pack_prep: { model: 'opus', effort: 'medium' }, // writes the pack's angle and script (Feature 038)
  intel_distill: { model: 'opus', effort: 'medium' },
  maint_survey: { model: 'opus', effort: 'high' },
  maint_adr: { model: 'opus', effort: 'medium' },
  maint_review: { model: 'opus', effort: 'high' },
  triage: { model: 'opus', effort: 'medium' },
};

export function claudeRouting(stage, env = process.env) {
  const base = { ...CLAUDE_ROUTING.default, ...(CLAUDE_ROUTING[stage] || {}) };
  const key = String(stage || '').toUpperCase();
  return {
    model: env[`CREW_CLAUDE_MODEL_${key}`] || base.model,
    effort: env[`CREW_CLAUDE_EFFORT_${key}`] || base.effort,
  };
}

/**
 * The `qwen` worker's model per stage (owner, 2026-11-30, ADR-0039 amendment): qwen4-max where
 * judgement dominates or a gate is easy to fail (authoring, reviews, planning, surveying, Urdu
 * translation, SVG geometry, salvage, code refactoring, and the media stages that review generated
 * clips and audio); qwen3.8-flash for the brief-following chores, which is most of what a
 * last-ranked fallback worker is asked to do. The tiers mirror CLAUDE_ROUTING's Opus set and add the
 * Urdu, SVG, code and media-QA stages, so both workers agree on what counts as judgement work.
 * `teaser_clips` and `studio_media` generate and then visually review media, including cultural and
 * religious accuracy, so they stay on max (owner, 2026-11-30, after the first qwen clips job rejected
 * a drawn viewfinder overlay and a bindi-like mark); `audio_overview` is `studio_media`'s legacy alias
 * and follows it. Assembly and publish steps stay on flash. This CLI has `--model` but no `--effort`
 * flag, so the table holds model names only. Override one stage without a code change:
 * CREW_QWEN_MODEL_<STAGE>=qwen4-max (stage name upper-cased). CREW_QWEN_MODEL overrides every stage;
 * a per-stage value overrides it.
 */
export const QWEN_ROUTING = {
  default: 'qwen3.8-flash',
  author: 'qwen4-max',
  salvage: 'qwen4-max',
  review_en: 'qwen4-max',
  review_ur: 'qwen4-max',
  translate: 'qwen4-max',
  figures: 'qwen4-max',
  refresh_figures: 'qwen4-max',
  plan_illustrations: 'qwen4-max',
  teaser_script: 'qwen4-max',
  teaser_clips: 'qwen4-max',
  studio_media: 'qwen4-max',
  audio_overview: 'qwen4-max',
  // Content packs (Feature 038): the script and the media make/review steps need judgement; pack_finish
  // (metadata, placement) stays on the default flash model like studio_publish.
  pack_prep: 'qwen4-max',
  pack_make: 'qwen4-max',
  intel_distill: 'qwen4-max',
  maint_survey: 'qwen4-max',
  maint_refactor: 'qwen4-max',
  maint_adr: 'qwen4-max',
  maint_review: 'qwen4-max',
  triage: 'qwen4-max',
};

export function qwenRouting(stage, env = process.env) {
  const key = String(stage || '').toUpperCase();
  return env[`CREW_QWEN_MODEL_${key}`] || env.CREW_QWEN_MODEL || QWEN_ROUTING[stage] || QWEN_ROUTING.default;
}

/**
 * The `claude_crew` worker's LongCat model per stage (owner, 2026-12-25): LongCat-2.5 where judgement
 * dominates, LongCat-2.6-Flash-Preview (0.5x usage against the 5M daily token quota) for the
 * brief-following chores. The judgement set is QWEN_ROUTING's max tier, so both workers agree on what
 * counts as judgement work and a stage added there follows here. A stage not listed uses `default`.
 * Override one stage without a code change: CREW_CLAUDE_CREW_MODEL_<STAGE>=LongCat-2.5 (stage name
 * upper-cased). CREW_CLAUDE_CREW_MODEL overrides every stage; a per-stage value overrides it.
 */
export const CLAUDE_CREW_FULL = 'LongCat-2.5';
export const CLAUDE_CREW_LIGHT = 'LongCat-2.6-Flash-Preview';
export const CLAUDE_CREW_ROUTING = Object.fromEntries(
  Object.entries(QWEN_ROUTING).map(([stage, model]) => [stage, stage !== 'default' && model === 'qwen4-max' ? CLAUDE_CREW_FULL : CLAUDE_CREW_LIGHT]),
);

export function claudeCrewRouting(stage, env = process.env) {
  const key = String(stage || '').toUpperCase();
  // Max mode (maxmode.mjs) uses the per-stage table, so the global one-model override does not apply.
  return env[`CREW_CLAUDE_CREW_MODEL_${key}`] || (env.CREW_MAX_MODE === '1' ? '' : env.CREW_CLAUDE_CREW_MODEL) || CLAUDE_CREW_ROUTING[stage] || CLAUDE_CREW_ROUTING.default;
}

/** `family` is the model family; review stages never use the author's family. */
/**
 * Least privilege for tools (Feature 040, FR-010, #1099): the YouTube, Flow and NotebookLM MCP
 * servers act on the owner's accounts, so only the media stages (the skills that use them) keep
 * them. Every other stage runs with them denied (`--disallowedTools mcp__<server>` removes all of
 * that server's tools even under --dangerously-skip-permissions; verified 2026-12-11).
 */
export const MEDIA_MCP = ['mcp__youtube-uploader', 'mcp__gflow', 'mcp__gemini-notebook-studio', 'mcp__gemini-notebook-api'];
const MEDIA_SKILLS = new Set(['studio-teaser', 'studio-media', 'studio-pack', 'media-studio']);
export const mcpDeny = (stage) => (MEDIA_SKILLS.has(STAGES[stage]?.skill) ? [] : MEDIA_MCP);
const denyArgs = (stage) => { const d = mcpDeny(stage); return d.length ? ['--disallowedTools', ...d] : []; };

/**
 * Minimum minutes between two launches on the agy2 account (agy2 and agy2_claude share it), so its
 * use stays sparse (owner, 2026-12-16: the primary agy account was disabled by Google for a ToS violation).
 */
export const AGY2_MIN_GAP_MIN = Number(process.env.CREW_AGY2_MIN_GAP_MIN) || 30;

export const WORKERS = {
  claude: {
    family: 'anthropic',
    maxConcurrent: 1,
    cmd: (prompt, stage) => {
      const { model, effort } = claudeRouting(stage);
      return ['claude', ['-p', prompt, '--dangerously-skip-permissions', '--model', model, '--effort', effort, ...denyArgs(stage)]];
    },
  },
  codex: {
    family: 'openai',
    maxConcurrent: 1,
    cmd: (prompt) => ['codex', ['exec', '--dangerously-bypass-approvals-and-sandbox', '--skip-git-repo-check', prompt]],
  },
  agy: {
    family: 'google',
    maxConcurrent: 1,
    cmd: (prompt) => ['agy', ['-p', prompt, '--dangerously-skip-permissions', '--print-timeout', '0s']],
  },
  // agy also serves Claude through a quota separate from its Gemini one, so it is its own worker
  // with its own health. It is anthropic family: a review never pairs it with claude's work.
  agy_claude: {
    family: 'anthropic',
    maxConcurrent: 1,
    cmd: (prompt) => ['agy', ['-p', prompt, '--model', process.env.CREW_AGY_CLAUDE_MODEL || 'claude-opus-4-6-thinking', '--dangerously-skip-permissions', '--print-timeout', '0s']],
  },
  // Feature 034: a second Antigravity account, isolated by HOME (ops/crew/bin/agy2 runs agy with
  // HOME=~/.agy2, which keeps its own ~/.gemini). Its Gemini and Claude quotas are separate from
  // agy's and cool down on their own. LIGHT USE ONLY (owner, 2026-12-16): the primary agy account was
  // disabled by Google for a ToS violation, so agy2 and agy2_claude appear only in the low-volume
  // stages review_en, review_ur, intel_distill, maint_review and pr_review, never in authoring,
  // translation or other continuous loops. Not in illustrate: the image lane calls agy through
  // scripts/generate-illustration.mjs, not this table.
  agy2: {
    family: 'google',
    maxConcurrent: 1,
    account: 'agy2', minGapMin: AGY2_MIN_GAP_MIN,
    cmd: (prompt) => ['agy2', ['-p', prompt, '--dangerously-skip-permissions', '--print-timeout', '0s']],
  },
  agy2_claude: {
    family: 'anthropic',
    maxConcurrent: 1,
    account: 'agy2', minGapMin: AGY2_MIN_GAP_MIN,
    cmd: (prompt) => ['agy2', ['-p', prompt, '--model', process.env.CREW_AGY2_CLAUDE_MODEL || process.env.CREW_AGY_CLAUDE_MODEL || 'claude-opus-4-6-thinking', '--dangerously-skip-permissions', '--print-timeout', '0s']],
  },
  claude_crew: {
    family: 'longcat',
    maxConcurrent: 2,
    cmd: (prompt, stage) => ['claude-crew', ['-p', prompt, '--dangerously-skip-permissions', '--model', claudeCrewRouting(stage), ...denyArgs(stage)]],
  },
  // Qwen Code on the owner's Alibaba ModelStudio token plan (ADR-0030 amendment 2026-11-30). `--yolo`
  // is required, not a shortcut: a headless text run under auto or ask-permissions drops the shell,
  // monitor, edit and write_file tools, so the worker could not commit. The model is pinned per stage
  // by QWEN_ROUTING so the family recorded on the job matches the model that wrote the diff: the token
  // plan may route `auto` to deepseek or glm. It runs on the owner's ~/.qwen config; HOME isolation,
  // the way agy2 does it, is a follow-up if crew runs crowd the interactive history.
  qwen: {
    family: 'qwen',
    maxConcurrent: 1,
    cmd: (prompt, stage) => ['qwen', ['-p', prompt, '--yolo', '--model', qwenRouting(stage)]],
  },
  // OpenCode on its free-tier models only (owner, 2026-12-22): no key, no plan, so it costs nothing but
  // is the weakest worker. It takes LIGHT stages only (OPENCODE_STAGES), last in the chain, as spare
  // capacity while the paid workers cool. `--auto` approves tool use headlessly, the way
  // --dangerously-skip-permissions does for the others; `--print-logs --log-level ERROR` makes a
  // free-limit error reach the log (without it the CLI retries silently and the job looks hung).
  // QUOTA POOLS: the free models share ONE unpublished usage limit (a third-party test on 2026-10-23: every
  // free model answered "Free usage limit reached" at once, and switching models did not help), so
  // rotating through free models adds no capacity. The one exception was SubQ Savant, which the docs gave
  // "its own daily request limit"; Opencode retired it (2026-W52 M1, digest 2026-12-25 C1), so the subq
  // lane now runs hy4-flash-free on the shared pool. The two workers remain because each still keeps its
  // own health and cooldown, so a refusal on one lane does not cool the other.
  // `opencode` (DeepSeek V4.1 Flash, zero retention, no training) and `opencode_subq` (HY4 Flash).
  // Only models whose terms do not train on prompts are allowed (OPENCODE_ALLOWED);
  // never the stealth or Nemotron trial models. Free models come and go: when one is retired, set
  // CREW_OPENCODE_MODEL or CREW_OPENCODE_SUBQ_MODEL (`opencode models | grep opencode/`).
  opencode: {
    family: 'opencode',
    maxConcurrent: 1,
    cmd: () => { throw new Error('replaced below'); },
  },
  opencode_subq: {
    family: 'opencode_subq',
    maxConcurrent: 1,
    cmd: () => { throw new Error('replaced below'); },
  },
};
export const OPENCODE_MODEL = process.env.CREW_OPENCODE_MODEL || 'opencode/deepseek-v4.1-flash-free';
export const OPENCODE_SUBQ_MODEL = process.env.CREW_OPENCODE_SUBQ_MODEL || 'opencode/hy4-flash-free';
/** Free models whose terms (docs.opencode.ai, 2026-12-22) do not train on prompts. */
export const OPENCODE_ALLOWED = ['opencode/deepseek-v4.1-flash-free', 'opencode/hy4-flash-free'];
const opencodeCmd = (model) => (prompt) => ['opencode', ['run', '--auto', '--print-logs', '--log-level', 'ERROR', '-m', model, prompt]];
WORKERS.opencode.cmd = opencodeCmd(OPENCODE_MODEL);
WORKERS.opencode_subq.cmd = opencodeCmd(OPENCODE_SUBQ_MODEL);
/** The light, brief-following stages opencode may take: no judgement, no media, no review. */
export const OPENCODE_STAGES = ['flashcards', 'slides', 'maint_docs', 'social_roundup', 'intel_distill'];

/**
 * Stage -> ranked worker chain. `skill` is the repo skill the brief names
 * (.claude/skills/<skill>/SKILL.md); every worker can read it as a file.
 * `reviewOf` names the stage (or stages) whose producer family a review must exclude.
 * `qwen` is appended last wherever it appears: it is added capacity for when every ranked
 * worker is cooling, never a re-ranking of who authors a stage's work (ADR-0030, 2026-11-30).
 * 2026-W49 M1 is the one exception: on `intel_distill`, `maint_adr` and `maint_skill`,
 * `claude_crew` is the final fallback after qwen, so those stages still launch when qwen is
 * cooling too.
 */
export const STAGES = {
  salvage:    { chain: ['claude', 'agy_claude', 'codex', 'agy', 'claude_crew', 'qwen'], skill: null },
  author:     { chain: ['claude', 'agy_claude', 'codex', 'agy', 'claude_crew', 'qwen'], skill: 'author-unit' },
  repair_en:  { chain: ['claude', 'agy_claude', 'codex', 'agy', 'claude_crew', 'qwen'], skill: 'revise-topic' },
  figures:    { chain: ['codex', 'claude', 'agy_claude', 'agy', 'claude_crew', 'qwen'], skill: 'generate-figures' },
  // Claude owns raster prompts and alt text (ADR-0024); the skill reference is named in the task.
  plan_illustrations: { chain: ['claude', 'agy_claude', 'qwen'], skill: null },
  // The worker only runs generate-illustration.mjs pinned to its lane's producer and inspects the result;
  // Claude may produce through Gemini (ADR-0029). claude_crew joins so a Gemini lane has a worker while
  // agy is retired and codex cools (owner, 2026-12-13).
  illustrate: { chain: ['agy', 'codex', 'claude_crew'], skill: 'generate-figures' },
  // claude_crew joins the three Feature 032 chains (owner, 2026-12-12): with claude paused, codex and
  // qwen cooling and agy retired, nothing else could run them.
  // Feature 032 phase D: redraw a unit's placed schematics to the improved SVG standard (owner switch `crew refresh on`).
  refresh_figures: { chain: ['claude', 'agy_claude', 'codex', 'claude_crew', 'qwen'], skill: 'generate-figures' },
  // Feature 032 phase C: author a unit's flashcard deck in specs/studio/flashcards/ (owner switch `crew flashcards on`).
  flashcards: { chain: ['claude', 'agy_claude', 'codex', 'claude_crew', 'qwen', 'opencode', 'opencode_subq'], skill: null },
  review_en:  { chain: ['agy', 'agy2', 'codex', 'claude_crew', 'claude', 'agy_claude', 'agy2_claude', 'qwen'], skill: 'review-unit', reviewOf: ['author', 'repair_en'] },
  translate:  { chain: ['codex', 'claude', 'agy_claude', 'agy', 'claude_crew', 'qwen'], skill: 'translate-unit' },
  review_ur:  { chain: ['claude', 'agy_claude', 'agy2_claude', 'agy', 'agy2', 'claude_crew', 'codex', 'qwen'], skill: 'review-unit', reviewOf: 'translate' },
  fix:        { chain: ['claude_crew', 'codex', 'agy', 'claude', 'agy_claude', 'qwen'], skill: null },
  // Feature 032 phase B: a unit's slide outline, web deck and PowerPoint (owner switch `crew slides on`).
  slides: { chain: ['claude', 'agy_claude', 'codex', 'claude_crew', 'qwen', 'opencode', 'opencode_subq'], skill: null },
  // Media Studio (Feature 030, scripts/crew/media.mjs). Clips, uploads and NotebookLM need the gflow,
  // youtube-uploader and gemini-notebook-studio MCP servers, which the claude, claude_crew and qwen
  // workers have (~/.claude-crew/.claude.json and ~/.qwen/settings.json carry the same servers, and the
  // uploader's sign-in is one shared working_dir, which the youtube lane's one-job limit keeps safe); a
  // script draft needs none. claude_crew stands in when claude is cooling, so one cooling worker no
  // longer stalls media (2026-11-25), and qwen takes the job when both are (2026-11-30).
  // claude_crew joins (2026-12-13): a queued script with no live worker held the one teaser ledger, so an
  // approved publish could not queue behind it. The owner still approves every script before credits.
  teaser_script:  { chain: ['claude', 'agy_claude', 'claude_crew', 'qwen'], skill: 'studio-teaser' },
  teaser_clips:   { chain: ['claude', 'claude_crew', 'qwen'], skill: 'studio-teaser' },
  media_assemble: { chain: ['claude', 'claude_crew', 'qwen'], skill: 'studio-teaser' },
  media_publish:  { chain: ['claude', 'claude_crew', 'qwen'], skill: 'studio-teaser' },
  // The roundup runs scripts and gh only (no MCP), so any worker can carry it.
  social_roundup: { chain: ['claude', 'agy_claude', 'claude_crew', 'codex', 'qwen', 'opencode', 'opencode_subq'], skill: 'social-updates' },
  studio_media:   { chain: ['claude', 'claude_crew', 'qwen'], skill: 'studio-media' },
  studio_publish: { chain: ['claude', 'claude_crew', 'qwen'], skill: 'studio-media' },
  // Content packs (Feature 038): MCP-bound (NotebookLM, youtube-uploader) and CDP-bound (Gemini, ElevenLabs on davinci),
  // so they follow the Study Studio chain, qwen last.
  pack_prep: { chain: ['claude', 'claude_crew', 'qwen'], skill: 'studio-pack' },
  pack_make: { chain: ['claude', 'claude_crew', 'qwen'], skill: 'studio-pack' },
  pack_finish: { chain: ['claude', 'claude_crew', 'qwen'], skill: 'studio-pack' },
  // The old name of studio_media, kept so board rows queued before the rename still launch.
  audio_overview: { chain: ['claude', 'claude_crew', 'qwen'], skill: 'studio-media' },
  // Self-maintenance (scripts/crew/maintenance.mjs, intel.mjs). The distill job leads with agy and
  // codex so the daily model call does not spend the Claude quota the weekly survey needs.
  // 2026-W49 M1: claude_crew is the final fallback on intel_distill, maint_adr and maint_skill,
  // after qwen, so the daily distill and the owner-gated maintenance stages still launch when
  // agy, codex and qwen are all cooling. Evidence: the 2026-12-01 C2 digest and the six-day
  // distill stall (intel-2026-12-02-distill queued 2026-12-01T22:00Z; pickWorker returned null
  // for all three stages on 2026-12-07). This revisits W45 M1's exclusion of claude_crew.
  intel_distill:  { chain: ['agy', 'agy2', 'codex', 'claude', 'agy_claude', 'agy2_claude', 'qwen', 'claude_crew', 'opencode', 'opencode_subq'], skill: 'intel-distill' },
  maint_survey:   { chain: ['claude', 'agy_claude', 'codex', 'agy', 'claude_crew', 'qwen'], skill: 'weekly-maintenance' },
  maint_refactor: { chain: ['codex', 'claude', 'agy_claude', 'claude_crew', 'agy', 'qwen'], skill: 'weekly-maintenance' },
  maint_docs:     { chain: ['claude', 'agy_claude', 'agy', 'codex', 'claude_crew', 'qwen', 'opencode', 'opencode_subq'], skill: 'weekly-maintenance' },
  maint_adr:      { chain: ['claude', 'agy_claude', 'codex', 'agy', 'qwen', 'claude_crew'], skill: 'weekly-maintenance' },
  maint_skill:    { chain: ['claude', 'agy_claude', 'codex', 'qwen', 'claude_crew'], skill: 'weekly-maintenance' },
  // The daily look at red work (scripts/crew/triage.mjs, Feature 042): mostly reading our own code.
  triage:         { chain: ['claude', 'codex', 'claude_crew', 'qwen'], skill: null },
  // `reviewOf: 'parent'`: never the family of the job whose PR is under review.
  maint_review:   { chain: ['agy', 'agy2', 'codex', 'claude', 'agy_claude', 'agy2_claude', 'claude_crew', 'qwen'], skill: 'weekly-maintenance', reviewOf: 'parent' },
  // Independent review of a non-crew PR for the reviewer account (scripts/crew/reviewer.mjs). Those
  // PRs come from the owner's Claude sessions, so only other model families may judge them.
  pr_review:      { chain: ['agy', 'agy2', 'codex'], skill: null },
};

/**
 * Launch order among queued jobs of equal course priority (crew.mjs queueOrder). Every key of
 * STAGES must appear here (tests/crew/stage-order.test.mjs): a stage left out sorts at index -1,
 * AHEAD of everything. That is how refresh_figures, flashcards and slides, added without an entry,
 * took the single claude slot every time it freed and starved the claude-only teaser_clips job
 * for a day (2026-11-23/24). Side work that can wait goes last.
 */
/** Stages whose workers call outside media services (Flow, Gemini, NotebookLM, YouTube, Meta);
 * crew.mjs launches them only in media hours (scripts/media/pacing.mjs, D-2026-0100). */
export const OUTSIDE_SERVICE_STAGES = ['illustrate', 'teaser_clips', 'audio_overview', 'studio_media', 'studio_publish', 'media_assemble', 'media_publish', 'social_roundup'];

export const STAGE_ORDER = ['salvage', 'fix', 'maint_review', 'pr_review', 'maint_survey', 'maint_refactor', 'maint_docs', 'maint_adr', 'maint_skill', 'triage', 'intel_distill',
  'repair_en', 'review_en', 'review_ur', 'translate', 'figures', 'plan_illustrations', 'illustrate', 'author',
  'media_publish', 'studio_publish', 'media_assemble', 'teaser_clips', 'pack_finish', 'pack_make', 'studio_media', 'audio_overview', 'pack_prep', 'teaser_script', 'social_roundup',
  'refresh_figures', 'flashcards', 'slides'];

/** Text in a worker's log that means "out of quota", not "bad work". */
// "hit your weekly limit" (claude) and "model is at capacity" (codex) slipped past this on
// 2026-10-22, so eight jobs spent all three attempts on quota errors and went gate_red.
export const QUOTA_RE = /rate.?limit|quota|usage limit|session limit|weekly limit|too many requests|\b429\b|resource.?exhausted|insufficient (credits|balance)|hit your ([\w-]+ )?limit|limit reached|credit balance|at capacity/i;

/**
 * Text in a worker's log that means the provider refused the worker itself (a model name the
 * account cannot use, or an authentication failure), not "bad work". reapOne treats it like
 * QUOTA_RE: the worker cools and the attempt is refunded, so the job moves to the next worker.
 * 2026-W47 M3, from digests 2026-11-14 C1 (Claude "Failed to authenticate. API Error: 403" behind
 * Cloudflare) and 2026-11-19 C1 (Codex "model is not supported when using Codex with a ChatGPT
 * account" and agy "UNAUTHENTICATED (code 401)" spent all attempts of 3 jobs). 2026-12-04: agy's
 * "Eligibility check failed ... not eligible for Antigravity" and its headless sign-in prompt
 * ("authentication timed out") spent all three attempts of 14 jobs in one night.
 * 2026-W52 M1 (digest 2026-12-25 C1): Opencode's retired-model refusal
 * ("ProviderModelNotFoundError: Model not found: opencode/subq-savant-1.4-free") did not match, so
 * every opencode_subq launch burned an attempt instead of cooling the worker and refunding it.
 * 2026-12-30: qwen's "[API Error: 403 Access to model denied..." used up the last attempt of gnas-301-u01-studio_media-r4.
 */
export const PROVIDER_RE = /model is not supported|failed to authenticate|UNAUTHENTICATED \(code 401\)|eligibility check failed|not eligible for antigravity|authentication (failed or )?timed out|providermodelnotfounderror|model not found:|access to model denied/i;

/**
 * An exhausted IMAGE quota (agy's Gemini image model), reported by scripts/generate-illustration.mjs
 * or retold by the worker. It is not the worker's text quota: the worker stays healthy for other
 * stages and only `illustrate` waits (scripts/lib/image-quota.mjs).
 */
/**
 * Whether a finished worker run hit a limit (quota) or was refused by its provider, from the last
 * 1,500 characters of its log. A run that exited 0 and printed its own CREW-SUMMARY or CREW-VERDICT
 * line finished its work, so limit words in it are content, not a limit: on 2026-12-10 a passing
 * review of PR #1050 (reset-time parsing) quoted "resets Dec 8, 8am", which cooled claude for a
 * week and threw the verdict away.
 */
export function limitHit(end, code, ahead) {
  const finished = code === 0 && /^CREW-(SUMMARY|VERDICT):/m.test(end);
  if (finished) return { quota: false, provider: false };
  const quota = QUOTA_RE.test(end) && (code !== 0 || !ahead);
  const provider = PROVIDER_RE.test(end) && !QUOTA_RE.test(end) && (code !== 0 || !ahead);
  return { quota, provider };
}

export const IMAGE_QUOTA_RE = /QUOTA_EXHAUSTED|image[- ](generation )?quota[^\n]{0,80}(exhausted|reached|used up)/i;

/** The reset time an image-quota message names ("until 2026-11-17T11:00:06Z"), or null. */
export function imageQuotaReset(text) {
  const m = /(?:until|resets? at)\s+(\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?Z)/i.exec(text);
  return m ? m[1] : null;
}

/**
 * Which image producer an image-quota message is about (scripts/lib/image-quota.mjs PRODUCERS).
 * generate-illustration.mjs names the producer first ("gflow image quota reached", "codex image
 * limit reached"); a worker retelling agy's limit names the Gemini image model, so agy is the default.
 */
export function imageQuotaProducer(text) {
  const t = String(text);
  if (/\bgflow2\b/i.test(t)) return 'gflow2';
  if (/\bgflow\b|nano.?banana|RateLimitError|model quota reached/i.test(t)) return 'gflow';
  if (/\bcodex\b[^\n]{0,40}(image|limit)|image_gen/i.test(t)) return 'codex';
  if (/\bmeta(\.ai)?\b[^\n]{0,40}(image|limit|quota)/i.test(t)) return 'meta';
  if (/\bagy2\b/i.test(t)) return 'agy2';
  return 'agy';
}

/**
 * Files a job produced that count as work. Its own PHR and crew scratch do not: an illustrate
 * job blocked by the image quota used to commit only its PHR, which passed as success and
 * shipped ~25 PHR-only batch PRs on 2026-11-15/16.
 */
export function workFiles(files) {
  return files.filter((f) => f && !f.startsWith('history/prompts/') && !f.startsWith('.crew/') && !f.startsWith('node_modules'));
}

/** Backoff ladder for a worker that keeps hitting its limit, in minutes. */
export const COOLDOWN_MIN = [30, 120, 360];

/** Month name (first three letters) to month index, for the dated reset forms below. */
const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

/** Codex's dated reset: "try again at Dec 18th, 2026 8:11 PM" (no zone, read as host local time). */
const DATED_TRY_AGAIN_RE = /\btry\s+again\s+at\s+([a-z]{3})[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\s+(\d{1,2})(?::(\d{2}))?\s*([ap]m)\b/i;
/** Claude's dated reset: "resets Dec 3, 11pm (Etc/GMT-5)" (a fixed-offset Etc zone). */
const DATED_ZONE_RE = /\bresets?\s+([a-z]{3})[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{1,2})(?::(\d{2}))?\s*([ap]m)\s*\(\s*etc\/gmt([+-]\d{1,2})\s*\)/i;

/** Minutes from `now` until a future instant, rounded up and capped at one week; null when past. */
function minutesUntil(t, now) {
  if (!(t > now)) return null;
  return Math.min(10080, Math.ceil((t - now) / 60000));
}

/** The dated reset forms, or null when the text carries no dated reset we understand. */
function datedResetMinutes(text, now) {
  const tryAgain = DATED_TRY_AGAIN_RE.exec(text);
  if (tryAgain) {
    const month = MONTHS[tryAgain[1].slice(0, 3).toLowerCase()];
    const hour = Number(tryAgain[4]);
    const minute = Number(tryAgain[5] || 0);
    if (month === undefined || hour < 1 || hour > 12 || minute > 59) return null;
    const hour24 = (hour % 12) + (tryAgain[6].toLowerCase() === 'pm' ? 12 : 0);
    return minutesUntil(new Date(Number(tryAgain[3]), month, Number(tryAgain[2]), hour24, minute).getTime(), now);
  }
  const zone = DATED_ZONE_RE.exec(text);
  if (zone) {
    const month = MONTHS[zone[1].slice(0, 3).toLowerCase()];
    const hour = Number(zone[3]);
    const minute = Number(zone[4] || 0);
    if (month === undefined || hour < 1 || hour > 12 || minute > 59) return null;
    const hour24 = (hour % 12) + (zone[5].toLowerCase() === 'pm' ? 12 : 0);
    const year = new Date(now).getFullYear();
    const wall = Date.UTC(year, month, Number(zone[2]), hour24, minute);
    // Etc/GMT-5 is UTC+5: the Etc zones invert the POSIX sign.
    return minutesUntil(wall + Number(zone[6]) * 3600000, now);
  }
  return null;
}

/** Provider reset duration in minutes, rounded up and capped at one week.
 * 2026-W49 M4: besides the relative "resets in NhNm", parse the dated forms codex and claude
 * print, so a worker whose quota is days away cools for that long instead of being re-dispatched
 * every wake-up (2026-11-27 C2, 2026-11-29 C6, 2026-12-01 C3; extends I-0013). A dated reset at or
 * past `now` returns null, so strike backoff applies. Undated clock times ("resets 11pm") carry
 * no date, so they still return null. `now` is injectable for tests.
 */
export function resetMinutes(text, now = Date.now()) {
  const match = /\bresets?\s+in\s+(?:(\d+)h\s*)?(?:(\d+)m\s*)?(?:(\d+)s)?(?!\w)/i.exec(text);
  if (match && match.slice(1).some((part) => part !== undefined)) {
    const [, hours = '0', minutes = '0', seconds = '0'] = match;
    return Math.min(10080, Math.ceil(Number(hours) * 60 + Number(minutes) + Number(seconds) / 60));
  }
  return datedResetMinutes(text, now);
}

/**
 * First worker in the stage's chain that is healthy, below its concurrency cap,
 * and not of an excluded family. Returns null when none is eligible, so the job
 * waits while jobs of other stages keep flowing.
 */
export function pickWorker(stage, { health, running, excludeFamilies = [], avoid = [], lastStart = {}, extra = [] }) {
  const chain = STAGES[stage]?.chain;
  if (!chain) throw new Error(`unknown stage ${stage}`);
  const now = Date.now();
  for (const name of [...chain, ...extra.filter((n) => !chain.includes(n))]) {
    const w = WORKERS[name];
    const h = health[name] || {};
    if (h.state === 'down') continue;
    if (h.state === 'cooling' && h.until && Date.parse(h.until) > now) continue;
    if (excludeFamilies.includes(w.family) || avoid.includes(name)) continue;
    if (running.filter((j) => j.worker === name).length >= w.maxConcurrent) continue;
    // A worker with a minimum gap waits that long after the last launch on its account (shared by siblings).
    if (w.minGapMin && now - (lastStart[w.account || name] || 0) < w.minGapMin * 60000) continue;
    return name;
  }
  return null;
}
