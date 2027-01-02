/**
 * Media Studio stages for the crew (Feature 030 US1, ADR-0037, D-2026-0094): the crew drafts, the
 * owner gates. Pure, so tests/crew/media-stages.test.mjs can exercise it; crew.mjs gathers the facts.
 *
 *   teaser_script   draft a recipe-v2 script, QG0, stop at `scripted` (never spends credits)
 *   teaser_clips    only after the owner's `crew approve-script` on the current script hash
 *   media_assemble  assemble, QG1, upload PRIVATE, QG3, stop at `qa3-pass`
 *   media_publish   only after the owner's `crew publish`; the one stage that may set a video public
 *   studio_media    Study Studio (NotebookLM audio and video) for one unit: plan, generate, check,
 *                   upload PRIVATE, stop at `qa3-pass` for the owner's spot-check (`crew studio on`)
 *   studio_publish  only after the owner's `crew approve-studio`: set public, place the links
 *   audio_overview  the old name of studio_media, kept so old board rows still launch
 *
 * Jobs that write one ledger never overlap (FR-016, and two PRs appending to one JSON ledger
 * conflict): one teaser-ledger job at a time, one job per unit's Study Studio ledger
 * (resources.mjs ledgerOf). Each runs on its producer lane (resources.mjs). Teasers are off until
 * the owner turns them on (`crew media on`); Study Studio has its own switch (`crew studio on`).
 */
import { decideHint } from './links.mjs';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { publishPhase } from '../media/pack/publish.mjs';
import { logDecision, rejectedBefore, AUTO_VIA, RULING, RAMP } from './gate-ramp.mjs';
import { ledgerOf } from './resources.mjs';
import { CURRENT_TEASER_RECIPE } from '../media/recipes.mjs';

export const MEDIA_STAGES = ['teaser_script', 'teaser_clips', 'media_assemble', 'media_publish', 'audio_overview', 'studio_media', 'studio_publish', 'pack_prep', 'pack_make', 'pack_finish'];
/** Content Pack v2 phases (Feature 038, ADR-0040): one job runs every agent step of its phase up to an owner gate. */
export const PACK_STAGES = ['pack_prep', 'pack_make', 'pack_finish'];
export const PACK_PHASE = { intake: 'pack_prep', angle: 'pack_prep', script: 'pack_prep', notebooklm: 'pack_make', flow: 'pack_make', longform: 'pack_make', shorts: 'pack_make', static: 'pack_finish', metadata: 'pack_finish', qa: 'pack_finish', publish: 'pack_finish', learn: 'pack_finish' };
export const STUDIO_STAGES = ['studio_media', 'studio_publish', 'audio_overview'];
export const isMediaStage = (stage) => MEDIA_STAGES.includes(stage);
/** Scripts waiting for the owner, at most: drafting more only piles up review work. */
export const MAX_AWAITING_SCRIPTS = 6;
/** Finish what was started first: publish, then assemble, then clips, then new scripts. */
const PRIORITY = ['media_publish', 'studio_publish', 'media_assemble', 'teaser_clips', 'pack_finish', 'pack_make', 'studio_media', 'audio_overview', 'pack_prep', 'teaser_script'];

export const teaserKey = (code) => `${code.toLowerCase()}-ur`;

/**
 * The teaser targets: every course with a course overview under docs/, plus the licence track as one
 * target when licence/index.mdx exists (script kind "licence", id "licence", key "licence-ur"; its
 * Short links to /licence/). The licence track has no course code or overview, so the course walk
 * never finds it and, before this, its script could not reach the owner's decisions or the clip stage.
 */
export function teaserTargets(courses, root, exists = existsSync) {
  const out = courses.map((c) => ({ code: c.code }));
  const add = (code) => { if (!out.some((c) => c.code.toLowerCase() === code.toLowerCase())) out.push({ code }); };
  if (exists(join(root, 'licence', 'index.mdx'))) add('LICENCE');
  // One more Short per licence syllabus heading that has a script (licence-a to licence-e, ids and
  // keys like licence-a-ur); a heading without a script file is not drafted by the crew on its own.
  for (const h of LICENCE_HEADINGS) if (exists(join(root, 'specs', 'studio', 'teasers', `licence-${h}.json`))) add(`LICENCE-${h.toUpperCase()}`);
  return out;
}
const LICENCE_HEADINGS = ['a', 'b', 'c', 'd', 'e'];
const newer = (a, b) => Date.parse(a ?? 0) > Date.parse(b ?? 0);

/**
 * FR-012: clips only for a script the owner approved, and only while the file is still the one
 * approved. `approval` is the crew's record of `crew approve-script` ({ sha256, at, via }).
 */
export function clipsAllowed(item, approval, currentSha) {
  if (!item) return { ok: false, why: 'no ledger item' };
  if (!currentSha) return { ok: false, why: 'script file missing' };
  if (item.state === 'scripted') {
    if (!approval?.script) return { ok: false, why: 'awaiting the owner\'s script approval' };
    if (approval.script.sha256 !== currentSha || item.script_sha256 !== currentSha) {
      return { ok: false, void: true, why: 'the script changed after the owner approved it; approval void, ask again' };
    }
    return { ok: true };
  }
  if (['script-approved', 'clips-generated'].includes(item.state)) {
    const g = item.gates?.script;
    if (g?.verdict !== 'approve' || g.by !== 'owner') return { ok: false, why: 'ledger approval is not the owner\'s' };
    if (item.script_sha256 !== currentSha) return { ok: false, void: true, why: 'the script changed after approval; it goes back to the owner' };
    return { ok: true };
  }
  return { ok: false, why: `state ${item.state}` };
}

/**
 * What the teaser ledger needs next, per course with an overview page.
 * @param {object} p
 * @param {{code: string}[]} p.courses           courses that have a course-overview.mdx
 * @param {Record<string, object>} p.items       teaser ledger items by key
 * @param {Record<string, object>} p.approvals   crew approvals by key ({ script, publish, reject })
 * @param {(id: string) => string|undefined} p.shaOf   current script sha256, undefined when missing
 * @returns {{ jobs: {course, stage, key, note?}[], owner: { scripts: string[], spotCheck: string[], voided: string[], held: string[], scheduled: string[] } }}
 */
export function teaserNeeds({ courses, items, approvals = {}, shaOf }) {
  const jobs = [];
  const owner = { scripts: [], spotCheck: [], voided: [], held: [], scheduled: [] };
  for (const { code } of courses) {
    const key = teaserKey(code);
    const id = code.toLowerCase();
    const item = items[key];
    const ap = approvals[key] ?? {};
    const add = (stage, extra = {}) => jobs.push({ course: code, stage, key, ...extra });
    if (!item || item.state === 'planned') { add('teaser_script'); continue; }
    if (item.blocked) continue;
    const sha = shaOf(id);
    switch (item.state) {
      case 'scripted': {
        if (ap.reject && ap.reject.sha256 === sha && !newer(ap.script?.at, ap.reject.at)) { add('teaser_script', { note: ap.reject.note, progress: ap.reject.at }); break; }
        const c = clipsAllowed(item, ap, sha);
        if (c.ok) add('teaser_clips', { progress: `takes:${item.clips?.length ?? 0} ${sha}` });
        else if (c.void) owner.voided.push(key);
        else owner.scripts.push(key);
        break;
      }
      case 'script-approved':
      case 'clips-generated': {
        const c = clipsAllowed(item, ap, sha);
        if (c.ok) add('teaser_clips', { progress: `takes:${item.clips?.length ?? 0} ${sha}` }); else owner.voided.push(key);
        break;
      }
      case 'clips-qa': case 'assembled': case 'qa-pass': case 'uploaded-private':
        // The state is the progress: without it the loop guard ends a Short for good after two rounds (LICENCE-A, LICENCE-B).
        add('media_assemble', { progress: `state:${item.state}` });
        break;
      case 'qa3-pass':
        if (ap.reject?.state) owner.held.push(key);
        else if (ap.publish) add('media_publish'); else owner.spotCheck.push(key);
        break;
      case 'approved':
        // The owner scheduled it in YouTube (publish_at): YouTube makes it public, no job may.
        if (item.scheduled_publish_at) owner.scheduled.push(`${key} ${item.scheduled_publish_at}`);
        else add('media_publish');
        break;
      default: break;
    }
  }
  return { jobs, owner };
}

/** Notebook Studio ledger items still `planned` (audio briefs): one audio_overview per unit. */
export function audioNeeds(units) {
  return units.filter((u) => u.items.some((i) => i.kind === 'audio' && i.state === 'planned'))
    .map((u) => ({ course: u.course, unit: u.unit, stage: 'audio_overview' }));
}

/** Study Studio ledger states, in order (scripts/notebook-studio/media-ledger.mjs STATES). */
export const STUDIO_STATES = ['planned', 'generated', 'downloaded', 'qa1-pass', 'encoded', 'qa2-pass',
  'uploaded-private', 'qa3-pass', 'approved', 'public', 'placed'];
const before = (state, edge) => STUDIO_STATES.indexOf(state) < STUDIO_STATES.indexOf(edge);
export const studioKey = (course, unit) => `${course.toUpperCase()}#${Number(unit)}`;
/** Units whose private items may wait for the owner's spot-check before no new unit is planned. */
export const MAX_AWAITING_WATCH = 2;
/** Units in progress at once. Owner, 2026-12-08: one unit at a time, so units finish instead of
 * stalling side by side (Feature 036 had one per NotebookLM account). */
export const STUDIO_IN_PROGRESS = 1;
/** The unit's item states as one string: a round that changed none of them made no progress. */
export const studioProgress = (items) => items.map((i) => `${i.key}:${i.state}${i.blocked ? '!' : ''}`).sort().join(',');

const PKT_MS = 5 * 3600e3;
const pktDay = (ms) => new Date(ms + PKT_MS).toISOString().slice(0, 10);
/**
 * The planner's loop guard for a unit's repeated rounds. After two merged rounds, a new round runs
 * only when the ledger moved since the last one (`progress` differs), or when the last round ended
 * on an earlier PKT day. A round that only met the daily upload or NotebookLM caps changes nothing,
 * and the caps reset each PKT day, so it gets one fresh round per day instead of a permanent stop.
 * EFMP-302 U1 stopped for three days (2026-12-09 to 12-12) on the old rule, and with one Studio unit
 * at a time that stopped the whole Studio. A round that cannot move for another reason costs at most
 * one round a day.
 * @param {object[]} merged   prior merged jobs of this unit and stage, oldest first
 * @param {string|undefined} progress   the unit's progress now (media rounds only)
 */
export function roundLoops(merged, progress, nowMs = Date.now()) {
  if (merged.length < 2) return false;
  if (!progress) return true;
  const last = merged.at(-1);
  if (last.progress !== progress) return false;
  const ended = Date.parse(last.readyAt ?? last.pushedAt ?? last.createdAt ?? '');
  return !(Number.isFinite(ended) && pktDay(ended) < pktDay(nowMs));
}

/**
 * What the Study Studio needs next (owner, 2026-11-25: the crew plans, schedules and manages it).
 * Per unit ledger: items before `qa3-pass` -> `studio_media` (resume from any state); items at
 * `qa3-pass` wait for the owner's `crew approve-studio` and then -> `studio_publish`, as do
 * approved or public items not yet placed. Only one unit gets `studio_media` at a time: the one with
 * the fewest items left before `qa3-pass` (owner, 2026-12-08). Each job carries `progress`, so the
 * planner can tell a round cut short by pacing (states moved) from one that changed nothing. When no
 * unit has work left before the owner, the next candidate (certified units without a ledger, in the
 * order given) is planned, and none while MAX_AWAITING_WATCH units wait for the owner.
 * @param {{course: string, unit: number, items: object[]}[]} units   existing ledgers
 * @param {{ candidates?: {course: string, unit: number}[], approvals?: object }} opts
 */
export function studioNeeds(units, { candidates = [], approvals = {} } = {}) {
  const jobs = [];
  const owner = { watch: [] };
  const studio = approvals.studio ?? {};
  const mid = [];
  for (const u of units) {
    const live = u.items.filter((i) => !i.blocked);
    const key = studioKey(u.course, u.unit);
    const ok = new Set(studio[key]?.keys ?? []);
    const kept = new Set(studio[key]?.except ?? []);
    const left = live.filter((i) => before(i.state, 'qa3-pass')).length;
    // A remake the owner asked for needs a job even when the unit is finished: the job takes the notes
    // at launch, so without one they would wait forever.
    const asked = Object.keys(approvals.studioRejects?.[key] ?? {}).length;
    if (left || asked) mid.push({ course: u.course, unit: u.unit, left: left || asked, progress: studioProgress(u.items) });
    else if (live.some((i) => i.state === 'qa3-pass' && !ok.has(i.key) && !kept.has(i.key))) owner.watch.push(key);
    if (live.some((i) => ['approved', 'public'].includes(i.state) || (i.state === 'qa3-pass' && ok.has(i.key)))) {
      jobs.push({ course: u.course, unit: u.unit, stage: 'studio_publish' });
    }
  }
  // Plan a new unit only while fewer units are mid-way than there are NotebookLM accounts (one per
  // notebook lane, Feature 036) and few wait for the owner, so budgets finish units instead of
  // starting many, and the owner's watch list stays short.
  // Closest to done first; the others wait their turn.
  mid.sort((a, b) => a.left - b.left);
  for (const m of mid.slice(0, STUDIO_IN_PROGRESS)) jobs.push({ course: m.course, unit: m.unit, stage: 'studio_media', progress: m.progress });
  if (mid.length < STUDIO_IN_PROGRESS && owner.watch.length < MAX_AWAITING_WATCH) {
    const have = new Set(units.map((u) => studioKey(u.course, u.unit)));
    const next = candidates.find((c) => !have.has(studioKey(c.course, c.unit)));
    if (next) jobs.push({ course: next.course, unit: next.unit, stage: 'studio_media', plan: true });
  }
  return { jobs, owner };
}

/**
 * Jobs writing one ledger never overlap: one teaser-ledger job, and one job per unit's Study Studio
 * ledger, in flight at a time (finish first: publish, then assemble, then clips, then studio, then
 * new scripts). New scripts only while fewer than MAX_AWAITING_SCRIPTS wait for the owner.
 */
export function limitMedia(added, inFlight, { awaitingScripts = 0 } = {}) {
  const media = added.filter((j) => isMediaStage(j.stage)).sort((a, b) => PRIORITY.indexOf(a.stage) - PRIORITY.indexOf(b.stage));
  const busy = new Set(inFlight.filter((j) => isMediaStage(j.stage)).map(ledgerOf));
  const keep = new Set();
  for (const j of media) {
    const ledger = ledgerOf(j);
    if (busy.has(ledger)) continue;
    if (j.stage === 'teaser_script' && awaitingScripts >= MAX_AWAITING_SCRIPTS) continue;
    keep.add(j);
    busy.add(ledger);
  }
  return added.filter((j) => !isMediaStage(j.stage) || keep.has(j));
}

/**
 * Checked again just before launch (the ledger or the script may have changed since planning).
 * Returns why the job must not start, or null.
 */
export function mediaLaunchProblem(j, { item, approval, currentSha }) {
  if (j.stage === 'teaser_clips') { const c = clipsAllowed(item, approval, currentSha); return c.ok ? null : c.why; }
  if (j.stage === 'studio_publish') return approval ? null : 'no owner approve-studio';
  if (j.stage === 'media_publish') {
    if (!approval?.publish) return 'no owner publish approval';
    if (!['qa3-pass', 'approved'].includes(item?.state)) return `state ${item?.state ?? 'missing'}`;
  }
  return null;
}

// ------------------------------------------------------------ owner commands (pure)

/** `crew approve-script <key>`: records the owner's approval of the script as it is now. */
export function approveScript(approvals, key, { item, sha, via, at, basis = null }) {
  if (!item) throw new Error(`no teaser ${key} in the ledger`);
  if (item.state !== 'scripted') throw new Error(`${key} is ${item.state}, not waiting for script approval`);
  if (!sha || item.script_sha256 !== sha) throw new Error(`${key}: the script file does not match its recorded hash; the crew must rehash it first`);
  const rec = approvals[key] ?? {};
  const auto = via === AUTO_VIA;
  logDecision(approvals, { gate: 'teaser.script', key, sha, verdict: 'approve', by: auto ? 'auto' : 'owner', unchanged: !rejectedBefore(approvals.gateLog, 'teaser.script', key), basis, at });
  rec.script = { sha256: sha, at, via };
  delete rec.reject;
  approvals[key] = rec;
  if (auto) return `accepted the ${key} script under ${RULING} (sha ${sha.slice(0, 12)})`;
  return `approved the ${key} script (sha ${sha.slice(0, 12)}); clips are generated when a clip producer is free`;
}

/** `crew reject <key> <note>`: the script is redrafted with the note; or a private Short is held. */
export function rejectMedia(approvals, key, note, { item, sha, via, at, basis = null }) {
  if (!item) throw new Error(`no teaser ${key} in the ledger`);
  if (!note) throw new Error('usage: crew reject <key> <what must change>');
  const rec = approvals[key] ?? {};
  if (item.state === 'scripted') {
    rec.reject = { note, sha256: sha, at, via };
    delete rec.script;
    logDecision(approvals, { gate: 'teaser.script', key, sha, verdict: 'reject', by: 'owner', basis, at });
    approvals[key] = rec;
    return `rejected the ${key} script; the crew redrafts it with your note`;
  }
  if (['uploaded-private', 'qa3-pass'].includes(item.state)) {
    rec.reject = { note, at, via, state: item.state };
    delete rec.publish;
    approvals[key] = rec;
    return `held ${key}; it stays private. Your note is kept for the redo`;
  }
  throw new Error(`${key} is ${item.state}; nothing to reject`);
}

/** `crew publish <key>`: the owner watched the private Short; the crew may make it public. */
export function approvePublish(approvals, key, { item, via, at }) {
  if (!item) throw new Error(`no teaser ${key} in the ledger`);
  if (item.state !== 'qa3-pass') throw new Error(`${key} is ${item.state}; only a checked private Short (qa3-pass) can be published`);
  const rec = approvals[key] ?? {};
  rec.publish = { at, via, youtube_id: item.youtube_id };
  approvals[key] = rec;
  return `publishing ${key} (https://youtube.com/shorts/${item.youtube_id}) at the next tick`;
}

/**
 * `crew publish lecture-<key>-<lang>` (Feature 041, FR-14): the owner watched the lecture and read what goes out
 * with it. The yes covers making it public and the drafted comment, poll, subtitles, end screen and thumbnails,
 * and is tied to their digest, so a changed text needs a new yes. Nothing runs by itself: the lecture session
 * runs `after-publish.mjs run`. `crew reject` with a note takes the yes back.
 */
export function approveLecture(approvals, key, { pkg, via, at }) {
  if (pkg.problems.length) throw new Error(`${key} is not ready: ${pkg.problems.join('; ')}`);
  if (!pkg.yt.youtube_id) throw new Error(`${key} is not uploaded yet`);
  (approvals.lectures ??= {})[key] = { at, via, youtube_id: pkg.yt.youtube_id, sha256: pkg.digest };
  return `recorded your yes for ${key} (https://youtu.be/${pkg.yt.youtube_id}, texts ${pkg.digest.slice(0, 12)}): public, comment, poll, subtitles, end screen, Facebook Page and LinkedIn posts, and the Facebook group texts (you press Post in each group). It goes out with after-publish.mjs run ${pkg.key}`;
}
export function withdrawLecture(approvals, key, note, { via, at, sha256 }) {
  if (!note) throw new Error('usage: crew reject <lecture key> <what must change>');
  delete approvals.lectures?.[key];
  (approvals.lectureRejects ??= {})[key] = { note, at, via, ...(sha256 ? { sha256 } : {}) };
  return `took back the yes for ${key}. Steps already sent stay as they are; your note is kept`;
}

/**
 * `crew approve-studio <course> <unit> [except <key>...]`: the owner watched the private Study Studio
 * items of a unit (the spot-check, studio-media step 9). Items named after `except` stay private
 * and are blocked for a redo with `crew reject-studio`.
 */
export function approveStudio(approvals, course, unit, { items, except = [], via, at }) {
  const ready = (items ?? []).filter((i) => i.state === 'qa3-pass' && !i.blocked);
  if (!ready.length) throw new Error(`${course} Unit ${unit} has no checked private item (qa3-pass) to approve`);
  const unknown = except.filter((k) => !ready.some((i) => i.key === k));
  if (unknown.length) throw new Error(`not a qa3-pass item of ${course} Unit ${unit}: ${unknown.join(', ')}`);
  const st = (approvals.studio ??= {});
  st[studioKey(course, unit)] = { at, via, except, keys: ready.filter((i) => !except.includes(i.key)).map((i) => i.key) };
  return `approved ${st[studioKey(course, unit)].keys.length} item(s) of ${course} Unit ${unit}${except.length ? ` (kept private: ${except.join(', ')})` : ''}; they go public and onto the unit page at the next media hours`;
}

/** `crew reject-studio <course> <unit> <key> <note>`: the item is blocked and remade with the note. */
export function rejectStudio(approvals, course, unit, key, note, { items, via, at }) {
  if (!key || !note) throw new Error('usage: crew reject-studio <course> <unit> <item key> <what must change>');
  if (!(items ?? []).some((i) => i.key === key)) throw new Error(`no item ${key} in ${course} Unit ${unit}`);
  const st = (approvals.studioRejects ??= {});
  (st[studioKey(course, unit)] ??= {})[key] = { note, at, via };
  return `${key} of ${course} Unit ${unit} will be blocked and remade with your note; it stays private`;
}

/** The owner's choice on an item that is blocked for a ruling: try again, or leave it out (`crew answer-studio`). */
export const STUDIO_ANSWERS = ['try-again', 'leave-out'];
export function answerStudio(approvals, course, unit, key, answer, note, { items, via, at }) {
  if (!STUDIO_ANSWERS.includes(answer)) throw new Error(`answer one of: ${STUDIO_ANSWERS.join(', ')}`);
  const item = (items ?? []).find((i) => i.key === key);
  if (!item) throw new Error(`no item ${key} in ${course} Unit ${unit}`);
  if (!item.blocked) throw new Error(`${key} does not wait for a choice any more`);
  ((approvals.studioRejects ??= {})[studioKey(course, unit)] ??= {})[key] = { answer, note: note ?? '', at, via };
  return answer === 'leave-out' ? `${key} of ${course} Unit ${unit} will be left out` : `the crew tries ${key} of ${course} Unit ${unit} again at the next media hours`;
}

/** One line for the owner: what waits on them. */
export function ownerLine(owner) {
  const parts = [];
  if (owner.scripts.length) parts.push(`scripts to approve: ${owner.scripts.join(', ')}`);
  if (owner.spotCheck.length) parts.push(`private Shorts to watch: ${owner.spotCheck.join(', ')}`);
  if (owner.held?.length) parts.push(`held private by you: ${owner.held.join(', ')}`);
  if (owner.scheduled?.length) parts.push(`scheduled to go public: ${owner.scheduled.join(', ')}`);
  if (owner.voided.length) parts.push(`approval void (script changed): ${owner.voided.join(', ')}`);
  if (owner.watch?.length) parts.push(`Study Studio units to watch (private): ${owner.watch.join(', ')} - reply \`crew approve-studio <course> <unit>\``);
  return decideHint(parts.join(' · ') || 'nothing');
}

// ------------------------------------------------------------ briefs

const T = 'node scripts/notebook-studio/teaser.mjs';
const NEVER_PUBLIC = 'Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner\'s `crew publish` starts the one job that may publish (FR-013).';
const NO_CREDITS = 'Never call gflow, Flow, Veo or any image or video generator in this job, and never record an approval: no credit may be spent before the owner approves the script (FR-012).';

/** The task text of a media stage's brief (scripts/crew/crew.mjs STAGE_TASK). */
/** YouTube uploads go through MCP, so the agent paces them with the CLI (D-2026-0100). */
/** D-2026-0108: setting videos public in bulk reads as a bot, so each one is paced on its own. */
export const PACE_PUBLISH = 'Make each video public only with `node scripts/media/youtube.mjs publish <youtube_id> --studio <COURSE>#<unit>:<item key>` (or `--teaser <key>` for a teaser), never with `update_video`: it checks the owner\'s recorded approval, the stop switch and the pacing in code, and records the action so it never runs twice (Feature 040). If it prints `hold`, set nothing more public, keep the ledger at the state reached (the rest stay `approved`), commit what you advanced, print one CREW-HANDOFF line with the next allowed time and stop; the crew runs this job again then. If it says `refused`, leave that video private and name the reason in the handoff. Any other later `update_video` (a new thumbnail, description or playlist on an existing video) is paced the same way on `youtube.update`.';
/**
 * A media job killed by the job timeout (exit 124) after it committed work and printed its
 * CREW-HANDOFF line has finished its round: the time went on waiting, not on the work. Pure.
 */
export const timedOutAfterHandoff = ({ code, stage, tail = '', ahead = 0 }) =>
  code === 124 && MEDIA_STAGES.includes(stage) && ahead > 0 && /CREW-HANDOFF/.test(tail);

/** The brief for drafting a new teaser script. New scripts follow the current recipe (teaser@5 since D-2026-0115). */
function draftTask(j, id, key) {
  const licence = id.startsWith('licence');
  const where = !licence ? '' : id === 'licence'
    ? ' This is the licence overview Short: "kind": "licence", no heading, sources from `licence/` and `catalog/licence-objectives.json`.'
    : ` This is the licence heading ${id.slice(-1).toUpperCase()} Short: "kind": "licence" and "heading": "${id.slice(-1)}", with every source taken from \`licence/pedagogy/<that heading's directory in catalog/licence-objectives.json>/\` (facts only from those pages).`;
  if (CURRENT_TEASER_RECIPE.version >= 5) {
    return `Draft the Urdu ${licence ? 'licence-track' : 'course'} teaser script for ${j.course} (studio-teaser skill, steps 1-3) at \`specs/studio/teasers/${id}.json\`, following recipe teaser@5 (\`specs/studio/recipes/teaser@5.json\`, \`"recipe": { "name": "teaser", "version": 5 }\`; D-2026-0113, D-2026-0115).${where} Model it on \`specs/studio/teasers/guhq-400.json\`. The rules, all enforced by \`${T} check ${id}\`: 8 to 10 shots (each is one paid Veo Lite clip, so 80 to 100 credits; use only as many as the unit earns), 40 to 60 s once assembled. Shot 1 is the hook: a presenter speaking to the camera, the first sentence at most 8 words naming a concrete scene, number or surprising claim, no greeting; \`hook_text\` (3 to 6 words, Roman Urdu) is shown big from the first frame. Every later shot teaches one thing a teacher can use in class tomorrow, each opening with a short re-hook ("Step 3.", "Ab trap."); open a loop near 40% of the Short and answer it in the last shot. Narration is Urdu, at most 18 words a line; \`narration_roman\` gives the same lines in Roman Urdu, one per shot, with \`*word*\` around key words (English terms stay as written). Owner style (rejection notes 2026-12-17): say "step", not "qadam"; a male lecturer may lead the narration; end each line but the last with a short example starting "jaise ke ...". The last shot is the presenter and carries exactly one spoken subscribe line (for example "Roz ek teacher tip. Subscribe karein."); the site, the price and the course name stay out of narration. Add a \`comment_question\` (one A-or-B question the Short raised, shown on the end card). Up to four shots (never the first or last) may use \`"layout": "pip"\` with \`"show": { "url": "https://textbook.com.pk/ur/...", "selector": "..." }\`: the page appears full screen and the presenter in a corner circle; pick a URL that is live and a selector that captures the right element (figures are lazy: use \`#fig-ID img\`). Each action shot names a camera move (push-in, crane, dolly, tracking, whip-pan...). No maps, flags, emblems, scripture or readable text in the picture; Pakistani school settings and modest dress. Take every fact from the course overview, \`catalog/courses.json\` and the pages you list in \`sources\`. Run \`${T} check ${id}\` until it passes, then \`${T} plan ${id} ur\` (unless the item exists) and \`${T} advance ${key} scripted --json '{"script_sha256":"<sha256sum of the file>","gates":{"qg0":{"verdict":"pass","by":"teaser.mjs"}}}'\`.`;
  }
  return `Draft the Urdu course teaser script for ${j.course} (studio-teaser skill, steps 1-3) at \`specs/studio/teasers/${id}.json\`, following recipe teaser@4 (\`specs/studio/recipes/teaser@4.json\`, \`"recipe": { "name": "teaser", "version": 4 }\`): beats hook → value → value → ... (one hook, then one value line per shot), so about 90% of the Short teaches and about 10% brands (D-2026-0107). Pick the depth the unit earns: 5, 6 or 7 shots (reviewer, 2026-12-02: the Short may run 30 to 60 s, not a hard 30), and each shot is one paid Veo clip, so a dense unit that genuinely has six classroom-usable ideas gets six value lines and a thin one stays at four. Shot 1 poses the question the course answers; every shot after it teaches one thing a teacher can use in class tomorrow - a rule, a distinction, a number, a misconception - never a list of units and never the site, the price or a subscription, which QG0 rejects in a spoken line. An on-screen presenter speaks to the camera in shot 1 and the last shot, an unseen woman narrator speaks over action in between, each with a named camera move (push-in, crane, dolly, tracking, whip-pan...), at most 18 Urdu words a line, no maps, flags, emblems or readable text, Pakistani school settings and modest dress. Take every fact from the course overview, \`catalog/courses.json\` and the unit topic pages you list in \`sources\`, and model the shape on an existing script in \`specs/studio/teasers/\` (ignore their older advert beats). Run \`${T} check ${id}\` until it passes, then \`${T} plan ${id} ur\` (unless the item exists) and \`${T} advance ${key} scripted --json '{"script_sha256":"<sha256sum of the file>","gates":{"qg0":{"verdict":"pass","by":"teaser.mjs"}}}'\`.`;
}

/**
 * Every media brief ends a hold the same way. EFMP-302 U1 r7 (2026-12-12) met the upload cap, then
 * "scheduled chained hourly wakeups" to wait for the reset, and was killed by the 3 h job timeout.
 *
 * 2026-W51 M2 (digests 2026-12-13 C2, 2026-12-14 C1): the crew refunds the attempt only on a
 * MEDIA-HOLD line (mediaHold), so every hold asks for it as well as the CREW-HANDOFF line. The
 * publish briefs name the governed door, never `update_video` (digest 2026-12-13 C5).
 */
export const HOLD_STOP = 'Never wait out a hold or a cap: no sleep, no polling loop, no scheduled wakeups or background timers. Commit what you advanced, print `MEDIA-HOLD: quota until <the next allowed time, ISO> - <channel> <reason>` on a line of its own (the channel that held, e.g. youtube.upload) and the CREW-HANDOFF line, and end your turn at once; the crew relaunches this job after the reset.';

export const PACE_UPLOAD = 'Before every YouTube upload run `node scripts/media/youtube.mjs upload-intent <item key> --title "<exact upload title>"` (item key: `<course>-<unit>:<item key>` for Study Studio, e.g. `efmp-301-4:t3-en-video`, or the teaser key). It prints `go ...` (upload now), `done <youtube_id>` (this item is already on YouTube: never upload it again, use that ID) or `hold: ...` (exit 4: upload nothing more, keep the ledger at the state reached, print one CREW-HANDOFF line with the next allowed time and stop). Right after a successful upload run `node scripts/media/youtube.mjs upload-done <item key> <youtube_id>`; if `upload_video` failed before anything was uploaded, run `node scripts/media/youtube.mjs upload-failed <item key> "<error>"`.' + ' ' + HOLD_STOP;

export function mediaTask(j) {
  const id = j.course.toLowerCase();
  const key = j.key ?? teaserKey(j.course);
  switch (j.stage) {
    case 'teaser_script':
      return `${j.note ? `The owner rejected the current ${key} script: "${j.note}". Revise \`specs/studio/teasers/${id}.json\` to answer that note (keep what was not criticised), run \`${T} check ${id}\` until it passes, then \`${T} rehash ${key}\`.`
        : draftTask(j, id, key)} Stop at \`scripted\`: the owner approves with \`crew approve-script ${key}\`. ${NO_CREDITS} ${NEVER_PUBLIC}`;
    case 'teaser_clips':
      const autoScript = j.approval?.via === AUTO_VIA;
      return `${autoScript ? `The crew accepted the ${key} script under owner ruling ${RULING} (sampled, not approved item by item; at ${j.approval.at}, script sha256 ${j.approval.sha256})` : `The owner approved the ${key} script with \`crew approve-script\`${j.approval ? ` (via ${j.approval.via} at ${j.approval.at}, script sha256 ${j.approval.sha256})` : ''}`}. If the ledger item is still \`scripted\`, record it first: \`${T} advance ${key} script-approved --json '{"gates":{"script":{"verdict":"approve","by":"${autoScript ? 'crew-auto' : 'owner'}","date":"${(j.approval?.at ?? '').slice(0, 10)}","note":"${autoScript ? `auto-accept under ${RULING}` : `crew approve-script via ${j.approval?.via ?? 'owner'}`}"}}}'\` (it refuses if the script changed). Then run \`node scripts/media/teaser-clips.mjs ${id}\`: it makes every missing shot through gflow (recovering a clip Flow finished but did not report, never paying twice), records each take, and prints the QG1 result and the QG2 transcript match with a 3-frame strip. Read every strip image and transcript: fail a take with a drawn camera interface, readable text, a map or flag, wrong dress, or speech that misses the line; record each verdict with \`${T} clipqa ${key} <shot> <take> --json '{"verdict":"pass|pass-with-notes|fail","by":"claude","notes":"..."}'\`. Retake a failed shot once with \`node scripts/media/teaser-clips.mjs ${id} --shots <n>\` (at most two retakes per shot; never retake a shot because gflow timed out, the script recovers it). When every shot has a passing take, advance to \`clips-generated\` and then \`clips-qa\` with \`{"gates":{"clips":{"verdict":"pass","by":"claude"}}}\`. If teaser-clips.mjs exits 3, 4 or 5 (MEDIA-HOLD: quota, no producer, or held for the owner), stop: commit any takes it recorded, print its MEDIA-HOLD line as a CREW-HANDOFF line, and exit. ${NEVER_PUBLIC}`;
    case 'media_assemble':
      return `Assemble and upload the ${key} Short PRIVATE (studio-teaser skill, steps 8-10). If any shot of the script has \`\"layout\": \"pip\"\` (teaser@5), first take its page screenshots on davinci: \`node scripts/media/screenshot.mjs ${id}\` writes \`~/studio-media/teasers/${id}/shots/pip-<n>.png\` through the media tunnel (127.0.0.1:18802; if the tunnel is down, print a CREW-HANDOFF line and stop, never substitute another picture). Open every \`pip-<n>.png\`, check it shows what that shot's line says and no account name, avatar or browser window, and retake one with \`--only <n>\` if not; it never goes into git. Then, from the ledger's chosen takes, run \`scripts/heavy.sh node scripts/notebook-studio/assemble-teaser.mjs ${id} ur ~/studio-media/teasers/${id}/ur/teaser.mp4 <shot1> ... <shotN>\` (add \`--pip-dir ~/studio-media/teasers/${id}/shots\` when there are pip shots; one path per shot of the script, so 8 to 10 for teaser@5 and 5 to 7 for teaser@4; its speed and length band come from the script's recipe: teaser@2 and teaser@3 fail over 30 s, teaser@4 runs 30 to 60 s, teaser@5 runs 40 to 60 s), then \`scripts/heavy.sh node scripts/notebook-studio/media-qa.mjs <out> --kind short --stage encoded\`, look at the end card and thumbnail, and advance to \`assembled\` and \`qa-pass\`. Upload with youtube-uploader \`upload_video\` using \`${T} meta ${key}\` (privacy_status private, the AI-content disclosure on), then \`update_video\` with the playlist and thumbnail, and advance to \`uploaded-private\`. ${PACE_UPLOAD} QG3: \`list_videos\` shows it private and processed, title and description intact; advance to \`qa3-pass\`. Continue from whatever state the item is in. The owner watches it and replies \`crew publish ${key}\` or \`crew reject ${key} <note>\`. ${NEVER_PUBLIC}`;
    case 'media_publish':
      if (!j.publish?.at) throw new Error(`${j.id}: media_publish needs the owner's crew publish approval`);
      return `The owner approved publishing ${key} (\`crew publish\` via ${j.publish.via} at ${j.publish.at}, video ${j.publish.youtube_id}). If the item is \`qa3-pass\`, advance it: \`${T} advance ${key} approved --json '{"gates":{"owner":{"verdict":"approve","by":"owner","date":"${j.publish.at.slice(0, 10)}","note":"crew publish via ${j.publish.via}"}}}'\`. ${PACE_PUBLISH} Then make exactly that video public with \`node scripts/media/youtube.mjs publish ${j.publish.youtube_id} --teaser ${key}\`, confirm with \`list_videos\`, and advance to \`public\` with \`{"published_at":"<now ISO>"}\`. Then run \`node scripts/notebook-studio/teaser-stats.mjs\` and commit \`specs/studio/teaser-stats.json\` (the home page ranks teasers by it). Change no other video.`;
    case 'audio_overview':
    case 'studio_media':
      return studioTask(j);
    case 'studio_publish':
      return studioPublishTask(j);
    case 'pack_prep':
    case 'pack_make':
    case 'pack_finish':
      return packTask(j);
    default:
      throw new Error(`not a media stage: ${j.stage}`);
  }
}

const L = 'node scripts/notebook-studio/media-ledger.mjs';
/** NotebookLM artifact creation goes through MCP too, so the agent paces it like uploads. */
export const paceNlm = (channel = 'nlm.studio') => `Before every NotebookLM \`studio_create\` run \`node scripts/media/pacing.mjs check ${channel}\`: on \`hold\`, create nothing more, print \`MEDIA-HOLD: quota until <the next allowed time it printed, ISO> - ${channel} <its reason>\` on a line of its own and one CREW-HANDOFF line with the next allowed time, commit nothing, and stop: the crew requeues the job without using an attempt. Right after each successful creation run \`node scripts/media/pacing.mjs record ${channel}\`.`;
export const PACE_NLM = paceNlm();

/**
 * The NotebookLM account a studio job uses, from its lane (Feature 036): `notebook` is the first
 * Google account (nlm profile `default`), `notebook2` the second (profile `second`, channel nlm2.studio).
 */
export function nlmAccount(lane) {
  if (lane !== 'notebook2') return { profile: 'default', channel: 'nlm.studio', note: '' };
  return {
    profile: 'second', channel: 'nlm2.studio',
    note: 'This job holds the SECOND NotebookLM account (lane notebook2): pass `--profile second` to every `nlm` command, and if you use the NotebookLM MCP tools, first call `profile` with action `switch` and name `second` (never `make_default`). Create the notebook in that account; never use the default profile in this job. ',
  };
}

function studioTask(j) {
  const c = j.course, u = j.unit, pad = String(u).padStart(2, '0');
  const acct = nlmAccount(j.lane);
  const plan = j.plan
    ? `This unit has no Study Studio ledger yet: plan it first (studio-media skill, step 1) with the owner-approved LEAN recipe (\`specs/029-notebook-studio/rollout.md\`, 2026-11-27). For every topic of the unit, plan one audio brief (part 1) in English with \`${L} plan ${c} ${u} --json '...'\` (prompt \`specs/studio/prompts/audio.md\`, a title and alt text from the topic itself), and the same in Urdu when the topic's Urdu mirror exists. Plan ONE video per language for the whole unit, recorded on topic 1 (prompt \`specs/studio/prompts/video-unit.md\`, titled as the unit overview, with the whole unit as its source pack); Urdu only when every topic of the unit has its Urdu mirror. Plan no per-topic videos and no "go deeper" parts unless the owner names this unit for the full recipe. For every topic also plan one English mind map (kind \`mindmap\`, prompt \`specs/studio/prompts/mindmap.md\`), and plan ONE study guide per language for the whole unit on topic 1 (kind \`studyguide\`, prompt \`specs/studio/prompts/study-guide.md\`; Urdu only when every topic has its Urdu mirror). Build the source pack and the notebook as the skill says. `
    : '';
  // An answer to a choice on a blocked item (answerStudio) comes the same way as a remake note.
  const all = Object.entries(j.rejects ?? {});
  const answers = all.filter(([, r]) => r.answer).map(([k, r]) => (r.answer === 'leave-out'
    ? `The owner chose to LEAVE OUT ${k}: run \`${L} block ${c} ${u} ${k} "Left out by the owner (${String(r.at).slice(0, 10)})"\` and never make it. `
    : `The owner answered the block on ${k}: TRY AGAIN, their part is done. Unblock it and carry it on from its present state.${r.note ? ` Their note: "${r.note}".` : ''} If the same obstacle is still there, block it again with a text that starts with "Waiting on owner:" and says plainly what is still needed. `)).join('');
  const rejects = all.filter(([, r]) => !r.answer).map(([k, r]) => `${k}: "${r.note}"`);
  const redo = rejects.length ? `The owner asked for these items to be remade: ${rejects.join('; ')}. Block each with \`${L} block ${c} ${u} <key> "<the owner's words>"\`, regenerate it with a prompt that answers the note, then unblock it and carry it through the steps again. ` : '';
  return `Run the Study Studio of ${c} Unit ${u} (studio-media skill): audio, video, mind maps and study guides. ${acct.note}${plan}${answers}${redo}Read \`${L} status ${c} ${u}\` and carry every audio and video item that is not blocked from its current state up to \`qa3-pass\`: generate, download, QG1, encode, QG2 (your own transcript check against the topic text; get the transcript with \`node scripts/media/transcribe.mjs <file> --lang ur|en --out <file>.txt\`), upload PRIVATE, QG3. Mind maps and study guides take the short path \`planned\` -> \`generated\` -> \`downloaded\` -> \`qa2-pass\` -> \`placed\` and are never uploaded: create them with NotebookLM (\`nlm mindmap create <notebook> --title "<topic title>"\`; \`nlm report create <notebook> --format 'Study Guide'\` in English, \`--format 'Create Your Own' --prompt "<study-guide prompt + Urdu register suffix>"\` in Urdu), download them under ~/studio-media/${c.toLowerCase()}/unit-${pad}/, and for QG2 check every node or section against the topic text. For a mind map write \`specs/studio/${c.toLowerCase()}/unit-${pad}-topic-NN-mindmap-labels.json\` (\`en_fix\` for corrected labels, \`ur\` with an Urdu label for every node, \`ur_title\`). At \`qa2-pass\` run \`node scripts/notebook-studio/place-media.mjs ${c.toLowerCase()} ${u}\`, which cleans each study guide of answer and rubric sections, writes the files under \`static/studio/\`, adds the manifest rows and advances them to \`placed\`; then run \`node scripts/check-studio-manifest.mjs\`. Never edit the ledger by hand; every change goes through \`${L} advance\`. ${paceNlm(acct.channel)} ${PACE_UPLOAD} A hold is normal: commit what you advanced and stop with the CREW-HANDOFF line; the crew resumes in the next media hours. When every audio and video item is at \`qa3-pass\` (and every mind map and study guide \`placed\`), run \`${L} sheet ${c} ${u}\` and print one CREW-HANDOFF line with the private links the owner should watch and "reply \`crew approve-studio ${c} ${u}\`". If \`nlm\` reports expired cookies, stop and print one CREW-HANDOFF line asking the owner to run \`nlm login${acct.profile === 'second' ? ' --profile second' : ''}\`; commit nothing else. Commit \`specs/studio/${c.toLowerCase()}/media-unit-${pad}.json\`, any placed mind map and study guide files, their labels files and manifest rows, with your PHR. ${NEVER_PUBLIC}`;
}

function studioPublishTask(j) {
  if (!j.studioApproval?.at) throw new Error(`${j.id}: studio_publish needs the owner's crew approve-studio`);
  const a = j.studioApproval, c = j.course, u = j.unit;
  return `The owner watched the private Study Studio items of ${c} Unit ${u} and approved them with \`crew approve-studio\` (via ${a.via} at ${a.at}). Approved keys: ${a.keys.join(', ')}${a.except?.length ? `; kept private: ${a.except.join(', ')} (change nothing about them)` : ''}. For each approved key still at \`qa3-pass\`: \`${L} advance ${c} ${u} <key> approved --json '{"gates":{"owner":{"verdict":"approve","by":"owner","date":"${a.at.slice(0, 10)}","note":"crew approve-studio via ${a.via}"}}}'\`. ${PACE_PUBLISH} Then for each approved item (and any already \`approved\` from an earlier run), one at a time, make exactly that video public with \`node scripts/media/youtube.mjs publish <youtube_id> --studio ${c}#${u}:<key>\`, confirm with \`list_videos\`, and \`${L} advance ${c} ${u} <key> public --json '{"published_at":"<now ISO>"}'\`. Then run \`node scripts/notebook-studio/place-media.mjs ${c} ${u}\`, \`node scripts/check-studio-manifest.mjs\` and \`node scripts/build-studio-index.mjs\`, and commit the ledger, the unit's Studio manifest and your PHR. Change no other video.`;
}

/** The owner gates of a pack and the file each one approves (its sha256 is the decision's digest). */
export const PACK_GATE_OF = { script: 'script', longform: 'cuts', shorts: 'shorts' };
export const PACK_GATE_FILE = { script: 'script.md', cuts: 'cuts.json', shorts: 'highlights.json' };
export const packKey = (course, unit, topic) => `${String(course).toLowerCase()}-${Number(unit)}-${Number(topic)}`;

/**
 * Pack jobs from each pack's derived stages (scripts/media/pack/pack.mjs derive). A pack whose first open
 * stage waits for the owner gets no job and is listed for the owner (and in `gates`, for the console
 * buttons), unless the owner already decided that gate on the current file (`approvals.packs`, same
 * sha256): then a job records the decision in git and carries on. QA, publish and learn are the owner's.
 * At most one pack job per pack; the caller limits how many run.
 */
/**
 * A pack's state as one string, for the planner's loop guard (roundLoops): every stage's status, and
 * the owner's decision when one is waiting to be recorded. Pack jobs used to carry none, so after two
 * merged rounds of a topic, the owner's next approval never queued the third. GENG-300 1.1-1.3 stalled
 * with their cut points and Shorts approved (2026-12-10 to 12-12).
 */
export const packProgress = (p, decision = null) => p.stages.map((x) => `${x.stage}:${x.status}`).join(',') + (decision ? `|${decision.gate}:${decision.verdict}:${decision.at}` : '');

export function packNeeds(packs, approvals = {}, nowMs = Date.now()) {
  const jobs = []; const owner = []; const gates = []; const steps = [];
  for (const p of packs) {
    const open = p.stages.find((x) => !['done', 'skipped'].includes(x.status));
    if (!open) continue;
    const base = { course: p.course.toUpperCase(), unit: p.unit, topic: p.topic, progress: packProgress(p) };
    // Publishing (pack/publish.mjs): upload private, the owner's yes, then one video a day.
    if (open.stage === 'publish' && p.publish) {
      const d = approvals.packs?.[packKey(p.course, p.unit, p.topic)]; const phase = publishPhase(p.publish, d, nowMs);
      const progress = `publish ${p.publish.progress}`; const who = { course: p.course.toLowerCase(), unit: p.unit, topic: p.topic, title: p.title ?? '' };
      if (phase === 'gate') { owner.push(`${p.course} ${p.unit}.${p.topic}: publish`); gates.push({ ...base, ...who, gate: 'publish', sha: p.publish.sha, note: '', items: p.publish.items }); }
      else if (phase === 'tomorrow') steps.push({ ...who, stage: 'publish', note: p.publish.progress });
      else if (phase !== 'done') jobs.push({ ...base, progress: phase === 'rework' ? `${progress}|${d.at}` : progress, stage: 'pack_finish', step: phase, ...(phase === 'upload' ? {} : { ownerGate: d }) });
      continue;
    }
    // A finished pack with faults a script can see goes back to work, whatever was decided on it, and is not shown to the owner.
    if (open.stage === 'qa' && p.problems?.length) {
      const d = approvals.packs?.[packKey(p.course, p.unit, p.topic)]; const back = d?.gate === 'qa' && d.verdict === 'reject' ? d : null;
      jobs.push({ ...base, progress: `${packProgress(p, back)}|faults:${p.problems.join(';')}`.slice(0, 900), stage: 'pack_make', step: 'fix', problems: p.problems.slice(0, 30), ...(back ? { ownerGate: back } : {}) });
      continue;
    }
    // The final check is a gate too: on the videos the page shows (preview.mjs), not on one file in git.
    if (open.status === 'waiting-owner' || ['qa', 'learn'].includes(open.stage) || (open.stage === 'publish' && !p.hasLinks)) {
      const gate = open.stage === 'qa' ? 'qa' : open.status === 'waiting-owner' ? PACK_GATE_OF[open.stage] : null;
      const sha = gate ? p.gateSha?.[gate] : null;
      const d = gate ? approvals.packs?.[packKey(p.course, p.unit, p.topic)] : null;
      if (d && d.gate === gate && sha && d.sha === sha) {
        jobs.push({ ...base, progress: packProgress(p, d), stage: d.verdict === 'reject' && gate === 'script' ? 'pack_prep' : gate === 'qa' && d.verdict === 'approve' ? 'pack_finish' : 'pack_make', step: open.stage, ownerGate: d });
        continue;
      }
      owner.push(`${p.course} ${p.unit}.${p.topic}: ${open.stage}${open.note ? ` (${open.note})` : ''}`);
      if (!(gate && sha) && open.status !== 'waiting-owner') steps.push({ course: p.course.toLowerCase(), unit: p.unit, topic: p.topic, title: p.title ?? '', stage: open.stage, note: open.note ?? '' });
      if (gate && sha) gates.push({ ...base, course: p.course.toLowerCase(), title: p.title ?? '', gate, sha, note: open.note ?? '', ...(gate === 'shorts' ? { candidates: p.candidates ?? [] } : {}), ...(gate === 'qa' ? { videos: p.videos ?? [], about: p.about ?? {} } : {}) });
      continue;
    }
    jobs.push({ ...base, stage: PACK_PHASE[open.stage], step: open.stage });
  }
  return { jobs, owner, gates, steps };
}

/**
 * Record the owner's decision on a pack gate (crew approve-pack / reject-pack, also from the console).
 * Checked against the current file: `sha` is the gate file's sha256 now. Returns the reply line.
 */
export function decidePack(approvals, { course, unit, topic, gate, verdict, sha, ids = [], candidates = [], note = '', waiting, via, at, basis = null }) {
  const key = packKey(course, unit, topic);
  const gatesOf = [...Object.values(PACK_GATE_OF), 'qa', 'publish'];
  if (!gatesOf.includes(gate)) throw new Error(`gate must be one of: ${gatesOf.join(', ')}`);
  if (waiting !== gate) throw new Error(`${key} is not waiting for your ${gate} decision${waiting ? ` (it waits for: ${waiting})` : ''}`);
  if (!sha) throw new Error(`${key}: no ${PACK_GATE_FILE[gate] ?? 'finished videos'} to decide on`);
  const rec = { gate, verdict, sha, at, via };
  if (verdict === 'reject') {
    if (String(note).trim().length < 3) throw new Error('say what must change');
    rec.note = String(note).trim().slice(0, 1000);
  } else if (gate === 'shorts') {
    const known = new Set(candidates.map((c) => c.id));
    const bad = ids.filter((i) => !known.has(i));
    if (bad.length) throw new Error(`not a candidate: ${bad.join(', ')}`);
    if (!ids.length) throw new Error('name at least one Short to approve (or reject with a note)');
    rec.ids = [...new Set(ids)];
  }
  approvals.packs = { ...(approvals.packs ?? {}), [key]: rec };
  const g = `pack.${gate}`;
  const auto = via === AUTO_VIA;
  const keptAll = gate !== 'shorts' || verdict !== 'approve' || candidates.every((c) => rec.ids.includes(c.id));
  // The final check has no ramp: the owner sees every pack before it can go anywhere.
  if (RAMP[g]) logDecision(approvals, { gate: g, key, sha, verdict, by: auto ? 'auto' : 'owner', unchanged: verdict === 'approve' && keptAll && !rejectedBefore(approvals.gateLog, g, key), basis, at });
  const what = { script: 'script', cuts: 'cut points', qa: 'finished pack', publish: 'publication', shorts: `Shorts ${rec.ids?.join(', ') ?? ''}`.trim() }[gate];
  if (auto) return `accepted the ${key} ${what} under ${RULING} (sha ${sha.slice(0, 12)}; 1 in ${RAMP[g].audit} of these go to the owner)`;
  return verdict === 'reject'
    ? `rejected the ${key} ${what}: the next pack job revises it with your note`
    : `approved the ${key} ${what} (sha ${sha.slice(0, 12)}); the next pack job records it and carries on`;
}

/** The first lines of a pack brief when the owner decided a gate on the console or over chat. */
function ownerGateLines(j, ref) {
  const d = j.ownerGate; if (!d) return '';
  if (d.gate === 'publish') return d.verdict === 'reject'
    ? `The owner saw the private uploads of this pack and did NOT approve publishing (${d.via}, ${d.at}): "${d.note}". Make nothing public. Change only what the note names. A title or description: edit \`metadata.json\`, run \`metadata.mjs check\`, then set the same text on the private video with \`update_video\`. The picture or sound of a video cannot be changed after upload: say so in one CREW-HANDOFF line. Then stop; the crew asks the owner again. `
    : `The owner APPROVED publishing this pack (${d.via}, ${d.at}). Run \`node scripts/media/pack/publish.mjs release ${ref}\` once: it makes the next due video public through the checked route, and never more than one a day. Never use \`update_video\` for that. On \`hold:\` or \`refused\` change nothing and name the reason in one CREW-HANDOFF line. After a release run \`node scripts/media/pack/embed.mjs ${ref} --links specs/studio/packs/${j.course.toLowerCase()}/unit-${String(j.unit).padStart(2, '0')}/topic-${String(j.topic).padStart(2, '0')}/links.json --place --review-by "curriculum owner (${d.via} ${String(d.at).slice(0, 10)})"\`, \`node scripts/check-studio-manifest.mjs\` and \`node scripts/build-studio-index.mjs\`, commit, and stop. `;
  const auto = d.via === AUTO_VIA;
  const by = auto ? `"crew auto-accept under ${RULING} (${String(d.at).slice(0, 10)})"` : `"curriculum owner (${d.via} ${String(d.at).slice(0, 10)})"`;
  const spec = `specs/studio/packs/${j.course.toLowerCase()}/unit-${String(j.unit).padStart(2, '0')}/topic-${String(j.topic).padStart(2, '0')}`;
  if (d.gate === 'qa') return d.verdict === 'reject'
    ? `The owner watched the finished pack and sent it BACK (${d.via}, ${d.at}) with this note: "${d.note}". Fix what the note names and nothing else: remake the lesson or the Short it is about from the existing renders where you can, keep the approved script and the lesson's cut points, and check the metadata again. A Short's times come only from \`node scripts/media/pack/shorts-check.mjs ranges ${ref}\`, and \`shorts-check.mjs run ${ref}\` must pass at the end. Then stop: the crew puts the new videos on the page for another check. Ignore any later step \`pack.mjs status\` names. `
    : `The owner watched the finished pack and APPROVED it (${d.via}, ${d.at}). Record exactly that, which is the owner's and not yours: \`node scripts/media/pack/preview.mjs pass ${ref} --sha ${d.sha} --by ${by}\`. If it refuses, change nothing and print one CREW-HANDOFF line with its reason. Then stop: upload and publish nothing. `;
  const check = `First check that the sha256 of \`${spec}/${PACK_GATE_FILE[d.gate]}\` is ${d.sha}; if it is not, the file changed after the owner decided: change nothing for this gate, stop and print one CREW-HANDOFF line saying so.`;
  if (d.verdict === 'reject') return `The owner REJECTED the ${d.gate === 'cuts' ? 'cut points' : d.gate} of this pack (${d.via}, ${d.at}) with this note: "${d.note}". ${check} Then revise it to meet the note (the script with specs/studio/prompts/pack/script.md; cut points with \`debrand.mjs detect\` or \`confirm\` options only after the owner says which; Shorts by re-ranking with \`highlights.mjs\`), leave it waiting for the owner again, and stop. `;
  const record = d.gate === 'script' ? `\`node scripts/media/pack/pack.mjs approve-script ${ref} --by ${by}\``
    : d.gate === 'cuts' ? `\`node scripts/media/pack/debrand.mjs confirm ${spec}/cuts.json --by ${by}\``
      : `set \`"approved": true\` on exactly ${d.ids.join(', ')} in \`${spec}/highlights.json\` and nothing else`;
  const what = d.gate === 'cuts' ? 'cut points' : d.gate === 'shorts' ? `Shorts ${d.ids.join(', ')}` : 'script';
  if (auto) return `The crew ACCEPTED the ${what} of this pack under owner ruling ${RULING} (${d.at}): this gate has a clean run of owner approvals, so it is sampled, not approved item by item. ${check} Then record it exactly as an auto-accept, never as the owner's approval: ${record}. Then continue as below. `;
  return `The owner APPROVED the ${what} of this pack (${d.via}, ${d.at}). ${check} Then record that approval, which is the owner's and not yours: ${record}. Then continue as below. `;
}

/** Uploading a checked pack, private. Every exact text comes from publish.mjs, so nothing is written here by the agent. */
function packUploadTask(j, ref) {
  return `Upload the videos of the content pack ${j.course} Unit ${j.unit} Topic ${j.topic} to YouTube, all PRIVATE. The owner watched and approved these files. Repeat until it says every video is uploaded or a hold stops you: run \`node scripts/media/pack/publish.mjs next ${ref}\`; it prints the item, its \`key\`, the file and the exact \`upload_video\` fields. Use them unchanged, on the channel UC7cQfkGkdNABCiyjmV5ZaFQ, with the printed \`key\` as the item key. For the lesson also set the printed \`thumbnail\` with \`update_video\` in the same step, after looking at it: no cut-off words, no covered face. Then record it with the \`then\` command, which checks the video on YouTube; if it refuses, put right what it names and run it again. ${PACE_UPLOAD} ${NEVER_PUBLIC} Commit \`uploads.json\` and your PHR.`;
}

/** Putting right a finished pack whose Shorts or sound fail shorts-check.mjs, with the owner's note when there is one. */
function packFixTask(j, ref) {
  const d = j.ownerGate; const C = `node scripts/media/pack/shorts-check.mjs`;
  const c = j.course.toLowerCase(); const dir = `packs/${c}/unit-${String(j.unit).padStart(2, '0')}/topic-${String(j.topic).padStart(2, '0')}`;
  return `${d ? `The owner watched the finished pack ${j.course} Unit ${j.unit} Topic ${j.topic} and sent it BACK (${d.via}, ${d.at}) with this note: "${d.note}". ` : ''}Put right the videos of the content pack ${j.course} Unit ${j.unit} Topic ${j.topic} (studio-pack skill, stage 7). The check found:\n${j.problems.map((x) => `- ${x}`).join('\n')}\n`
    + `Work in this order. (1) If \`~/studio-media/${dir}/longform.en.words.json\` is missing, or a problem says the lesson has no transcript or no full stops, run \`node scripts/media/pack/captions.mjs ~/studio-media/${dir}/longform.mp4 --lang en --out-dir ~/studio-media/${dir}\`. `
    + `If a problem says the voice is ahead of the picture or cannot be made out, first put the narration's own sound back: \`ffmpeg -y -i longform.gemini.mp4 -i narration.mp4 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k longform.synced.mp4\` in that folder, then \`node scripts/media/pack/frame.mjs longform.synced.mp4 --out longform.mp4\`, then the transcript; every Short was cut from the wrong sound, so make all of them again. `
    + `(2) For each Short that is named, choose its range from \`${C} ranges ${ref} --from <s> --to <s>\`; never type a time of your own. Read the whole range: one idea that somebody who has not seen the lesson understands from the first sentence, and that is finished in the last one. In \`highlights.json\` set \`start\`, \`end\`, \`duration\`, \`text\` and \`idea\` (one sentence: what this Short teaches), and make \`hook\` say what the Short really delivers. Two Shorts never share an idea; where no range is left for one, set it to \`"approved": false\` with the reason in \`reasons\`, delete its \`shorts/short-NN.mp4\`, and name it in your handoff. Put the same \`start\`, \`end\` and \`hook\` in \`metadata.json\`. Run \`${C} plan ${ref}\` until it is clean, before you make anything. `
    + `(3) Make only the named Shorts again, from the lesson's narration at exactly those times, as in stage 7, ending with \`frame.mjs\`, which now keeps the sound from clipping. Do not render a Short again that no problem names, unless the owner's note does. One named only for a missing \`idea\`, its times in the metadata or a missing check is not made again when its range stays. For a sound problem alone run only \`frame.mjs\` again on the file before it (\`longform.synced.mp4\` when there is one, else \`longform.gemini.mp4\`, for the lesson; the base render for a Short). A lesson that \`uploads.json\` lists is on YouTube: never change it. `
    + `(4) Run \`${C} run ${ref}\` and \`node scripts/media/pack/metadata.mjs check\`; repeat until both are clean. Then stop: the crew shows the new videos to the owner. Never write \`shorts-check.json\` or \`qa.json\` by hand, change the script, or upload anything. If a producer holds, commit what you have, print \`MEDIA-HOLD: quota until <the next allowed time, ISO> - <channel> <reason>\` and one CREW-HANDOFF line, and stop. Run every long step in the foreground and wait for it. Commit the pack's text files and your PHR. ${NEVER_PUBLIC}`;
}

function packTask(j) {
  const ref = `${j.course.toLowerCase()} ${j.unit} ${j.topic}`;
  if (j.step === 'fix') return packFixTask(j, ref);
  if (j.step === 'upload') return packUploadTask(j, ref);
  if (['release', 'rework'].includes(j.step) && j.ownerGate?.gate === 'publish') return `${ownerGateLines(j, ref)}${NEVER_PUBLIC.replace('Never make', 'Apart from that one command, never make')}`;
  const phase = { pack_prep: 'intake, angle and the script draft', pack_make: 'the NotebookLM pack, the long-form lesson and the Shorts', pack_finish: 'static assets, metadata and the site embed' }[j.stage];
  return `${ownerGateLines(j, ref)}Work the content pack for ${j.course} Unit ${j.unit} Topic ${j.topic} (studio-pack skill), phase ${j.stage}: ${phase}. Start with \`node scripts/media/pack/pack.mjs status ${ref}\` and do each next step it names, in order, until a stage waits for the owner, the phase ends, or a producer holds. Follow the skill for each step: prompts in \`specs/studio/prompts/pack/\`, the Gemini skills in \`specs/studio/gemini/skills/\` through \`scripts/media/pack/gemini-task.mjs\` (always Neon), images through \`scripts/generate-illustration.mjs\`, voices and sound effects through \`scripts/media/pack/elevenlabs.mjs\` (free plan: short lines only, credit line in descriptions). Never approve the script, cut points, Shorts or publication on your own judgement: those are the owner's, and you only record a decision this brief names as the owner's (\`pack.mjs approve-script\`, \`debrand.mjs confirm\`, highlights approval, the private spot-check). Every claim must trace to the topic page. Upload only PRIVATE. ${PACE_UPLOAD} ${paceNlm()} A hold is normal, including a Gemini task hold (\`gemini-task.mjs\` exits 3; channel \`gemini.task\` or \`gemini2.task\`): commit what you advanced, print \`MEDIA-HOLD: quota until <the next allowed time, ISO> - <channel> <reason>\` on a line of its own and one CREW-HANDOFF line naming that time, and stop. Run every long step (Gemini task, render, \`scripts/heavy.sh\` jobs) in the foreground and wait for it in this turn: you cannot receive background notifications, and ending your turn while a step runs kills the job (EFMP-301 4.1, 2026-12-09). If a step outlasts one command timeout, rerun its status check until it ends. Reuse renders an earlier attempt left in ~/studio-media/packs/ for this topic instead of making them again. Finish with \`node scripts/media/pack/pack.mjs sync ${ref}\` and print one CREW-HANDOFF line with what now waits for the owner. Commit the pack's text files and your PHR. ${NEVER_PUBLIC}`;
}

/** Files a media job may touch. */
export function mediaScope(j) {
  if (PACK_STAGES.includes(j.stage)) {
    const c = j.course.toLowerCase(), pad = String(j.unit).padStart(2, '0'), tp = String(j.topic).padStart(2, '0');
    return `${j.course} Unit ${j.unit} Topic ${j.topic} content pack only: \`specs/studio/packs/${c}/unit-${pad}/topic-${tp}/\`, its static assets under \`static/studio/${c}/unit-${pad}/topic-${tp}/\`, its rows in \`specs/studio/${c}/unit-${pad}.json\`, the built Studio index, plus your PHR. Video, audio and images in progress live under ~/studio-media/packs and never enter git.`;
  }
  if (STUDIO_STAGES.includes(j.stage)) {
    const c = j.course.toLowerCase(), pad = String(j.unit).padStart(2, '0');
    return `${j.course} Unit ${j.unit} Study Studio only: \`specs/studio/${c}/media-unit-${pad}.json\`, the unit's manifest \`specs/studio/${c}/unit-${pad}.json\`, its mind map labels files \`specs/studio/${c}/unit-${pad}-topic-NN-mindmap-labels.json\` and the placed mind map and study guide files under \`static/studio/${c}/unit-${pad}/\`, plus your PHR. Audio and video files live under ~/studio-media and never enter git.`;
  }
  return `The ${j.course} teaser only: \`specs/studio/teasers/${j.course.toLowerCase()}.json\` and its own item in \`specs/studio/teasers/media-teasers.json\` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.`;
}

/** The MEDIA-HOLD line teaser-clips.mjs printed, as { kind, resetAt, reason }, or null. */
export function mediaHold(text) {
  const m = /MEDIA-HOLD: (quota|unavailable|held)(?: until (\S+))?(?: - (.*))?/.exec(String(text));
  return m ? { kind: m[1], resetAt: m[2] ?? null, reason: (m[3] ?? '').trim() } : null;
}
