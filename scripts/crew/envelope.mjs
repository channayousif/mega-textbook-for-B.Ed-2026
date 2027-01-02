/**
 * Authority envelope in code (Feature 040, FR-010, #1098): the case study's least privilege for the
 * files a job may change. The brief's "Scope" section says it in prose; this checks it after the
 * job, before anything is pushed.
 *
 * - enforce: stages whose scope is exact (media, packs, Study Studio, teasers, social, the daily
 *   intelligence note, the maintenance survey). A file outside it fails the job, which then
 *   gets the list back as feedback ("revert these").
 *   The daily look (triage) may change scripts, tests and skills, but not what approves, publishes or gates.
 * - observe: corpus stages, which legitimately touch shared files (glossary, registries). Files
 *   outside the course are only logged on the job, to learn the real envelope before enforcing it.
 * - none: everything else (fix, salvage, maintenance tasks, batches), which may touch anything
 *   their task names; maintenance PRs are already reviewed by another model family.
 *
 * PHRs (history/prompts/) and crew scratch files are always allowed.
 */
import { PACK_STAGES, STUDIO_STAGES } from './media.mjs';

const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const pad2 = (n) => String(n).padStart(2, '0');
const ALWAYS = [/^history\/prompts\//, /^\.crew\//, /^node_modules/];

const TEASER_STAGES = ['teaser_script', 'teaser_clips', 'media_assemble', 'media_publish'];
const CORPUS_STAGES = ['author', 'repair_en', 'translate', 'figures', 'illustrate', 'plan_illustrations', 'refresh_figures', 'flashcards', 'slides'];

/** What the daily look may never change: gates, approvals, merging, publishing, pacing and its own limits. */
const TRIAGE_DENY = [/^scripts\/lib\/gates\.mjs$/, /^scripts\/check-/, /^scripts\/(prepare-gate-evidence|review-evidence)\.mjs$/, /^scripts\/deploy/,
  /^scripts\/crew\/(crew|envelope|triage|gate-ramp|reviewer|signoff-sync|decisions-sync|owner-queue|weekly|stops|maintenance|maintjobs|brief)\.mjs$/, /^scripts\/media\/(youtube|pacing|actions)\.mjs$/];

/** The envelope of a job: { mode: 'enforce'|'observe', allow: RegExp[], deny?: RegExp[] } or null (unchecked). */
export function envelopeOf(j) {
  const c = String(j.course || '').toLowerCase();
  const u = pad2(j.unit);
  if (PACK_STAGES.includes(j.stage)) {
    const t = pad2(j.topic);
    return { mode: 'enforce', allow: [
      new RegExp(`^specs/studio/packs/${esc(c)}/unit-${u}/topic-${t}/`),
      new RegExp(`^static/studio/${esc(c)}/unit-${u}/topic-${t}/`),
      new RegExp(`^specs/studio/${esc(c)}/unit-${u}\\.json$`),
    ] };
  }
  if (STUDIO_STAGES.includes(j.stage)) {
    return { mode: 'enforce', allow: [
      new RegExp(`^specs/studio/${esc(c)}/(media-)?unit-${u}(-topic-\\d+-mindmap-labels)?\\.json$`),
      new RegExp(`^static/studio/${esc(c)}/unit-${u}/`),
    ] };
  }
  if (TEASER_STAGES.includes(j.stage)) {
    return { mode: 'enforce', allow: [
      new RegExp(`^specs/studio/teasers/(${esc(c)}|media-teasers)\\.json$`),
      ...(j.stage === 'media_publish' ? [/^specs\/studio\/teaser-stats\.json$/] : []),
    ] };
  }
  if (j.stage === 'triage') return { mode: 'enforce', deny: TRIAGE_DENY, allow: [/^scripts\//, /^tests\//, /^\.claude\/skills\//, ...(j.targetKind === 'short' ? [/^specs\/studio\/teasers\/media-teasers\.json$/] : [])] };
  if (j.stage === 'social_roundup') return { mode: 'enforce', allow: [/^specs\/social\/updates\.json$/] };
  if (j.stage === 'intel_distill') return { mode: 'enforce', allow: [/^specs\/intelligence\//] };
  if (j.stage === 'maint_survey' && j.week) return { mode: 'enforce', allow: [new RegExp(`^specs/maintenance/${esc(j.week)}/`)] };
  if (CORPUS_STAGES.includes(j.stage) && c) return { mode: 'observe', allow: [new RegExp(`(^|/)${esc(c)}(/|\\.|-unit)`)] };
  return null;
}

/** Files the job changed outside its envelope (empty when unchecked or clean). */
export function outside(j, files) {
  const env = envelopeOf(j);
  if (!env) return { mode: null, files: [] };
  const bad = files.filter((f) => f && !ALWAYS.some((re) => re.test(f)) && (!env.allow.some((re) => re.test(f)) || env.deny?.some((re) => re.test(f))));
  return { mode: env.mode, files: bad };
}

/**
 * The job's own changes: files it produced since it started that its branch also changes against
 * main (`origin/main...HEAD`). A worker that merges main in, or a branch rebuilt on a newer base,
 * otherwise counts every file main changed meanwhile as its own (GUHQ-301 U7, 2026-12-13: 2512
 * "outside" files for a 19-file diff). With no branch diff (it could not be read) all files count.
 */
export function ownWork(produced, branchDiff) {
  const own = new Set(branchDiff.filter(Boolean));
  return own.size ? produced.filter((f) => own.has(f)) : produced;
}

export function envelopeWhy(j, files) {
  return `This ${j.stage} job may change only the files its Scope names (Feature 040 least privilege). Revert these to origin/main and redo the work inside the scope: ${files.slice(0, 20).join(', ')}${files.length > 20 ? ` and ${files.length - 20} more` : ''}`;
}
