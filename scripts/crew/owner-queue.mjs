// Owner Decisions queue (Feature 035): everything that waits on the owner, in one list the admin
// Decisions page (/app/admin/decisions) shows, and the command each decision runs.
//
// Pure: callers pass the crew board, the decisions file and readers for the repository ledgers,
// so tests run on fixtures. The waiting list is the crew's own view (board.media.owner,
// board.studio.watch, board.social.owner, open C-### decisions), so an item approved over WhatsApp
// leaves the page at the next tick. Decisions run through the existing `crew.mjs cmd` path and its
// checks; `digest` only lets decisions-sync refuse a decision made on an older version of the item.
// Do not import this file from any content gate (FR-018).
import { createHash } from 'node:crypto';
import { teaserNotes } from '../media/status.mjs';
import { STUDIO_ANSWERS } from './media.mjs';

export const SITE = 'https://textbook.com.pk';
const sha = (v) => createHash('sha256').update(typeof v === 'string' ? v : JSON.stringify(v)).digest('hex');
const course = (key) => key.replace(/-(ur|en)$/, '').toUpperCase();
const shortUrl = (id) => `https://youtube.com/shorts/${id}`;
const videoUrl = (id) => `https://youtu.be/${id}`;
const KEY_RE = /^[a-z0-9-]+$/;

/** Actions each kind offers; the RPC refuses any other (record_owner_decision). */
export const ACTIONS = {
  teaser_script: ['approve', 'reject'],
  short: ['publish', 'reject'],
  studio_unit: ['approve', 'remake'],
  social_post: ['post', 'reject'],
  crosspost: ['post', 'reject'],
  pack_gate: ['approve', 'reject'],
  crew_question: ['answer'],
  // Items another crew keeps (decisions-sources.json): titles and links only, decided by that crew's own command.
  external: ['approve', 'reject'],
  studio_progress: ['remake'],
  g3: [],
};
/** Actions that need a note saying what must change. */
export const NOTE_ACTIONS = ['reject', 'remake'];

/** One row per scene of a teaser script, as the page lists them and the owner comments on them. */
function shotRows(s, locale) {
  const narration = s?.locales?.[locale]?.narration ?? [];
  return (s?.shots ?? []).map((sh, i) => ({ n: sh.n, beat: sh.beat, visual: sh.visual, line: narration[i] ?? '' }));
}

function teaserScriptItem(key, { teaserItem, script, shaOf, voided = false }) {
  const item = teaserItem(key);
  const id = key.replace(/-(ur|en)$/, '');
  const s = script(id);
  const locale = item?.locale ?? 'ur';
  return {
    item_key: `teaser-script:${key}`, kind: 'teaser_script',
    title: `Teaser script: ${s?.title?.en ?? course(key)}`,
    summary: voided ? 'You approved an earlier version and the script has changed since, so that approval no longer counts. Read it again, then approve or reject it.'
      : 'Approve the script before any Veo credits are spent, or reject it with what must change.',
    details: {
      key, locale, recipe: s?.recipe ? `${s.recipe.name}@${s.recipe.version}` : null,
      qg0: item?.gates?.qg0?.verdict ?? null,
      shots: shotRows(s, locale),
      end_card: s?.locales?.[locale]?.end_card ?? null,
      sources: s?.sources ?? [],
    },
    links: [{ label: 'Script file', url: `https://github.com/channayousif/mega-textbook-for-B.Ed-2026/blob/main/specs/studio/teasers/${id}.json` }],
    // Past `scripted` the crew must rehash a changed script first; approve and reject would both be refused.
    actions: voided && item?.state !== 'scripted' ? [] : ACTIONS.teaser_script,
    digest: shaOf(id) ?? 'missing',
    waiting_since: item?.history?.at(-1)?.at ?? null,
  };
}

function shortItem(key, { teaserItem, script }) {
  const item = teaserItem(key);
  const id = item?.youtube_id;
  const locale = item?.locale ?? 'ur';
  return {
    item_key: `short:${key}`, kind: 'short',
    title: `Private Short: ${course(key)} (${locale})`,
    summary: 'Watch the private Short, then publish it or hold it with a note.',
    details: {
      key, youtube_id: id ?? null, locale,
      shots: shotRows(script?.(key.replace(/-(ur|en)$/, '')), locale),
      notes: item ? teaserNotes(item) : [],
      qa1: item?.gates?.qa1?.notes ?? null,
      qa3: item?.gates?.qa3?.notes ?? null,
    },
    links: id ? [{ label: 'Watch on YouTube (private)', url: shortUrl(id) }] : [],
    actions: ACTIONS.short,
    digest: id ?? 'missing',
    waiting_since: item?.uploaded_at ?? null,
  };
}

/** An uploaded lecture and everything that goes out with it, as `crew publish lecture-...` covers it (FR-14 of Feature 041). */
function lectureItem({ key, yt, script, digest, lang }) {
  const texts = [
    ['First comment', yt.pinned_comment], ['Poll', [yt.community_poll?.question, ...(yt.community_poll?.options ?? [])].filter(Boolean).join('\n')],
    ['Facebook Page and LinkedIn', yt.share_text], ...(yt.group_texts ?? []).map((t, i) => [`Facebook group text ${i + 1} (you press Post)`, t]),
  ].filter(([, t]) => t).map(([label, text]) => ({ label, text }));
  return {
    item_key: `lecture:${key}`, kind: 'short',
    title: `Lecture video: ${script?.title_en ?? key}`,
    summary: 'Watch the lecture and read every text that goes out with it. Your yes covers exactly this version.',
    details: { key, youtube_id: yt.youtube_id, locale: lang ?? 'ur', texts },
    links: [{ label: 'Watch on YouTube (not public)', url: videoUrl(yt.youtube_id) }],
    actions: ACTIONS.short, digest, waiting_since: null,
  };
}

const studioRow = (i, asked = {}) => ({
  asked: asked[i.key] ?? null, key: i.key, title: i.title ?? i.key, topic: i.topic ?? null, locale: i.locale ?? null, kind: i.kind ?? null,
  state: i.state, youtube_id: i.youtube_id ?? null, url: i.youtube_id ? videoUrl(i.youtube_id) : null,
  qa2: i.gates?.qa2?.notes ?? null, urdu_flag: i.gates?.qa2?.urdu_flag ?? null,
});

function studioUnitItem(watchKey, { studioLedger, studioAsked }) {
  const [C, u] = watchKey.split('#');
  const unit = Number(u);
  const items = (studioLedger(C, unit)?.items ?? []).filter((i) => i.state === 'qa3-pass' && !i.blocked);
  const asked = studioAsked(watchKey);
  return {
    item_key: `studio:${C}#${unit}`, kind: 'studio_unit',
    title: `Study Studio: ${C} Unit ${unit}`,
    summary: `Watch ${items.length} private item(s). Approve the unit (optionally keeping some private), or comment on any item to have it remade.`,
    details: { course: C, unit, items: items.map((i) => studioRow(i, asked)) },
    links: [],
    actions: ACTIONS.studio_unit,
    digest: sha(items.map((i) => [i.key, i.youtube_id ?? '', asked[i.key] ?? ''])),
    waiting_since: items.map((i) => i.uploaded_at).filter(Boolean).sort().at(-1) ?? null,
  };
}

/** Units with private items whose other items are still being made: shown, not decided yet. */
function studioProgressItems(ledgers, watch, studioAsked) {
  const out = [];
  for (const L of ledgers) {
    const key = `${L.course.toUpperCase()}#${Number(L.unit)}`;
    if (watch.includes(key)) continue;
    const live = (L.items ?? []).filter((i) => !i.blocked);
    const ready = live.filter((i) => i.state === 'qa3-pass');
    const making = live.filter((i) => !['qa3-pass', 'approved', 'public', 'placed'].includes(i.state));
    const asked = studioAsked(key);
    // A finished unit with a remake pending left the watch list; keep it on the page until it is redone.
    if (!ready.length || (!making.length && !ready.some((i) => asked[i.key]))) continue;
    out.push({
      item_key: `studio-progress:${key}`, kind: 'studio_progress',
      title: `Study Studio: ${L.course.toUpperCase()} Unit ${Number(L.unit)} (in progress)`,
      summary: `${ready.length} item(s) are private and ready to watch; ${making.length} still being made. Comment on any item now; you approve the unit once all are ready.`,
      details: { course: L.course.toUpperCase(), unit: Number(L.unit), items: ready.map((i) => studioRow(i, asked)), making: making.map((i) => ({ key: i.key, state: i.state })) },
      links: [], actions: ACTIONS.studio_progress, digest: sha(ready.map((i) => [i.key, asked[i.key] ?? ''])), waiting_since: null,
    });
  }
  return out;
}

/** A video offered to the other platforms (owner, 2026-12-12, D-2026-0111). */
function crosspostItem(x) {
  const waiting = Object.entries(x.platforms ?? {}).filter(([, s]) => s.state !== 'posted').map(([p]) => p);
  return {
    // owner_queue.item_key allows one colon (0059), so the key's own colons become underscores.
    item_key: `crosspost:${x.key.replace(/:/g, '_')}`, kind: 'crosspost',
    title: `Cross-post: ${x.title}`,
    summary: `Post this ${x.kind === 'short' ? 'Short' : 'lesson'} to ${waiting.join(', ')}, one platform at a time and at least 5 hours apart, or reject it with a note.`,
    details: { key: x.key, kind: x.kind, course: x.course, locale: x.locale, platforms: waiting, caption: x.caption, youtube_id: x.youtube_id },
    links: [{ label: 'Watch on YouTube', url: `https://youtu.be/${x.youtube_id}` }],
    actions: ACTIONS.crosspost,
    digest: x.digest,
    waiting_since: x.proposed_at ?? null,
  };
}

function socialItem(p, post) {
  return {
    item_key: `social:${p.id}`, kind: 'social_post',
    title: `Social post: ${p.id}`,
    summary: 'Approve the post for Facebook, Instagram and LinkedIn, or reject it with a note.',
    details: {
      id: p.id, kind: post?.kind ?? null,
      headline: post?.headline?.en ?? null,
      highlights: (post?.highlights ?? []).map((h) => ({ en: h.en, ur: h.ur, link: h.link ? `${SITE}${h.link}` : null })),
    },
    links: p.card_url ? [{ label: 'Card image', url: p.card_url }] : [],
    actions: ACTIONS.social_post,
    digest: sha([p.id, p.card ?? '']),
    waiting_since: post?.collected_at ?? null,
  };
}

function questionItem(d) {
  return {
    item_key: `crew-q:${d.id}`, kind: 'crew_question',
    title: `${d.id}: crew question`,
    summary: d.question,
    details: { id: d.id, question: d.question, options: d.options, pr: d.pr ?? null, job: d.job ?? null, files: d.files ?? [] },
    links: d.pr ? [{ label: `PR #${d.pr}`, url: `https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/${d.pr}` }] : [],
    actions: ACTIONS.crew_question,
    digest: sha([d.id, d.askedAt ?? '']),
    waiting_since: d.askedAt ?? null,
  };
}

/** A video that stopped on a choice only the owner can make: the ledger says so at the start of its `blocked` text. */
export const RULING_RE = /^\s*(owner decision|waiting on owner)\s*[:,-]?\s*/i;
/** A blocked Study Studio item: the owner answers with a button, and a crew job acts on it (answerStudio). */
function studioRulingItem(L, i) {
  const course = L.course.toUpperCase(); const unit = Number(L.unit);
  return {
    item_key: `ruling:${course.toLowerCase()}-${unit}-${i.key}`, kind: 'crew_question',
    title: `${course} Unit ${unit}: ${i.title ?? i.key}`,
    summary: oneLine(i.blocked).replace(RULING_RE, '').replace(/^./, (c) => c.toUpperCase()),
    details: { course, unit, key: i.key, options: STUDIO_ANSWERS, what: `${i.kind ?? 'item'}${i.part ? `, part ${i.part}` : ''}, ${i.locale === 'ur' ? 'Urdu' : 'English'}` },
    links: [], actions: ACTIONS.crew_question, digest: sha([course, unit, i.key, i.blocked]),
    waiting_since: i.history?.at(-1)?.at ?? null,
  };
}
function rulingItem(key, name, item) {
  return {
    item_key: `ruling:${key}`, kind: 'crew_question',
    title: `Your choice: ${name}`,
    summary: `${oneLine(item.blocked).replace(RULING_RE, '')} Answer with: crew note ${key}: <your choice>`,
    details: { id: key, question: oneLine(item.blocked), options: [] },
    links: [], actions: [], digest: sha([key, item.blocked]),
    waiting_since: item.history?.at(-1)?.at ?? null,
  };
}
const rulingItems = (teasers, ledgers, studioAsked) => [
  ...teasers.filter((i) => RULING_RE.test(i.blocked ?? '')).map((i) => rulingItem(i.key, `Short ${course(i.key)}`, i)),
  // An answered one leaves the list at once, although the ledger only changes when the crew's job has merged.
  ...ledgers.flatMap((L) => { const asked = studioAsked(`${L.course.toUpperCase()}#${Number(L.unit)}`); return (L.items ?? []).filter((i) => RULING_RE.test(i.blocked ?? '') && !asked[i.key]).map((i) => studioRulingItem(L, i)); }),
];

/** Where a content pack stands when there is nothing to press (packNeeds `steps`): shown for information. */
const PACK_STEP = {
  qa: ['Final check', 'The crew is preparing the videos for you to watch here. You will get buttons when they are ready'],
  publish: ['Going out', 'You approved this pack. One of its videos goes public each day, the lesson first'],
  learn: ['Results', 'The pack is out. Its results are collected before the next one is made'],
};
function packStepItem(s) {
  const ref = `${s.course.toLowerCase()}-${s.unit}-${s.topic}`;
  const [title, what] = PACK_STEP[s.stage];
  return {
    item_key: `pack-${s.stage}:${ref}`, kind: 'pack_gate',
    title: `${title}: ${s.course.toUpperCase()} ${s.unit}.${s.topic}${s.title ? ` ${s.title}` : ''}`,
    summary: `${what}.`,
    details: { course: s.course.toLowerCase(), unit: s.unit, topic: s.topic, gate: s.stage, note: s.note ?? '' },
    links: [{ label: 'Open the Content packs page', url: `${SITE}/app/admin/content-packs` }],
    actions: [], digest: sha([ref, s.stage, s.note ?? '']), waiting_since: null,
  };
}

/** TikTok's API only saves a draft in the app. Nothing tells us when the owner posts one, so the owner clears the list. */
export const openDrafts = (crossposts) => crossposts.filter((x) => x.platforms?.tiktok?.state === 'draft' && !x.platforms.tiktok.cleared_at);
function draftsItem(list) {
  return {
    item_key: 'tiktok-drafts', kind: 'crosspost',
    title: `TikTok drafts: ${list.length}`,
    summary: 'These Shorts wait as drafts in the TikTok app inbox. Post the ones you want there, then press the button to clear this list. The button posts nothing.',
    details: { count: list.length, drafts: list.map((x) => ({ title: x.title, youtube_id: x.youtube_id })) },
    links: [], actions: ['post'], digest: sha(list.map((x) => [x.key, x.platforms.tiktok.at ?? ''])),
    waiting_since: list.map((x) => x.platforms.tiktok.at).filter(Boolean).sort()[0] ?? null,
  };
}

const GATE_TITLE = { script: 'Script', cuts: 'Cut points', shorts: 'Shorts to make', qa: 'Final check', publish: 'Publish' };
/** What to look for in the finished pack: the owner's part of the list in contentPacks.ts. */
export const QA_CHECKS = ['The lesson opens with the problem in the first 30 seconds', 'No NotebookLM logo at the start or the end', 'The voice is clear and nothing it says is wrong', 'Each Short makes sense without the lesson', 'The pictures suit a Pakistani classroom'];
function packGateItem(g) {
  const ref = `${g.course.toUpperCase()} ${g.unit}.${g.topic}`;
  return {
    item_key: `pack-${g.gate}:${g.course}-${g.unit}-${g.topic}`, kind: 'pack_gate',
    title: `${GATE_TITLE[g.gate]}: ${ref}${g.title ? ` ${g.title}` : ''}`,
    summary: { script: 'Read the script on the Content packs page, then approve it or reject it with what must change.',
      cuts: 'Check the stills of what is kept and what is trimmed, then approve the cut points or reject them.',
      shorts: 'Pick the Short candidates worth making, or reject them all with a note.',
      qa: 'Watch the finished lesson and its Shorts here, then approve the pack or send it back with what must change. Your yes publishes nothing: the crew uploads the videos as private and asks you again.',
      publish: `The lesson and ${(g.items ?? []).length - 1} Short(s) are on YouTube as private. Your yes makes the lesson public first, then one Short a day, with these titles and descriptions.` }[g.gate],
    details: { course: g.course, unit: g.unit, topic: g.topic, gate: g.gate, note: g.note ?? '', ...(g.gate === 'shorts' ? { candidates: g.candidates ?? [] } : {}), ...(g.gate === 'publish' ? { items: (g.items ?? []).map((i) => ({ ...i, url: videoUrl(i.youtube_id) })) } : {}), ...(g.gate === 'qa' ? { videos: g.videos ?? [], checks: QA_CHECKS, ...g.about } : {}) },
    links: ['qa', 'publish'].includes(g.gate) ? [] : [{ label: 'Open the Content packs page', url: `${SITE}/app/admin/content-packs` }],
    actions: ACTIONS.pack_gate, digest: g.sha, waiting_since: null,
  };
}

function g3Item(units) {
  return {
    item_key: 'g3', kind: 'g3',
    title: `G3 sign-offs: ${units.length} unit(s)`,
    summary: 'Units only a person can certify at G3. Decide them on the G3 sign-off desk.',
    details: { count: units.length, units: units.slice(0, 12).map((u) => ({ course: u.course, unit: u.unit, disposition: u.disposition ?? null })) },
    links: [{ label: 'Open the G3 sign-off desk', url: `${SITE}/app/admin/g3-signoff` }],
    actions: [], digest: sha(units.map((u) => `${u.course}#${u.unit}`)), waiting_since: null,
  };
}

/**
 * Every item waiting on the owner.
 * @param {object} p
 * @param {object} p.board            crew board.json
 * @param {object} p.decisions        crew decisions.json
 * @param {(key: string) => object|undefined} p.teaserItem   teaser ledger item by key
 * @param {(id: string) => object|undefined} p.script        teaser script by id
 * @param {(id: string) => string|undefined} p.shaOf         current script sha256
 * @param {object[]} [p.teasers]      every teaser ledger item, to find the ones that need a ruling
 * @param {(course: string, unit: number) => object|undefined} p.studioLedger
 * @param {object[]} [p.studioLedgers]  every Study Studio ledger ({course, unit, items})
 * @param {(id: string) => object|undefined} [p.socialPost]  social ledger post by id
 * @param {(unitKey: string) => Record<string, string>} [p.studioAsked]  remake notes not yet done, by item key
 * @param {object[]} [p.lectures]  uploaded lectures without a yes: { key, yt, script, digest, lang }
 * @param {object[]} [p.external]  items from decisions-sources.json, already through externalItems()
 */
export function buildOwnerQueue({ board, decisions, teasers = [], teaserItem, script, shaOf, studioLedger, studioLedgers = [], socialPost = () => undefined, crossposts = [], lectures = [], studioAsked = () => ({}), external = [] }) {
  const owner = board?.media?.owner ?? {};
  const watch = board?.studio?.watch ?? owner.watch ?? [];
  const items = [
    ...(owner.scripts ?? []).map((k) => teaserScriptItem(k, { teaserItem, script, shaOf })),
    ...(owner.voided ?? []).map((k) => teaserScriptItem(k, { teaserItem, script, shaOf, voided: true })),
    ...(owner.spotCheck ?? []).map((k) => shortItem(k, { teaserItem, script })),
    ...lectures.map(lectureItem),
    ...watch.map((k) => studioUnitItem(k, { studioLedger, studioAsked })),
    ...studioProgressItems(studioLedgers, watch, studioAsked),
    ...(board?.social?.owner?.awaitingOwner ?? []).map((p) => socialItem(p, socialPost(p.id))),
    ...(decisions?.items ?? []).filter((d) => d.status === 'open').map(questionItem),
    ...rulingItems(teasers, studioLedgers, studioAsked),
    ...(board?.packs?.steps ?? []).filter((s) => PACK_STEP[s.stage]).map(packStepItem),
    ...(board?.packs?.gates ?? []).filter((g) => g.sha).map(packGateItem),
    ...crossposts.filter((x) => x.state === 'proposed' && x.digest).map(crosspostItem),
  ];
  const drafts = openDrafts(crossposts);
  if (drafts.length) items.push(draftsItem(drafts));
  const g3 = board?.awaitingG3?.units ?? [];
  if (g3.length) items.push(g3Item(g3));
  items.push(...external);
  return items;
}

const oneLine = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

/** Prefixes of the crew's own item keys: a source may not use one. */
export const CORE_PREFIXES = ['teaser-script', 'short', 'lecture', 'studio', 'studio-progress', 'social', 'crosspost', 'crew-q', 'ruling', 'pack-script', 'pack-cuts', 'pack-shorts', 'pack-qa', 'pack-publish', 'pack-learn', 'g3'];
export const SOURCE_PREFIX_RE = /^[a-z][a-z0-9]{1,19}$/;

/**
 * Items from an external source, made safe to show and to decide: the key must carry the source's
 * prefix, the kind is forced to `external`, text is clipped, links must be https, and only
 * approve and reject can be offered. Anything else in an item is dropped, never trusted.
 * @param {string} prefix  the source's prefix
 * @param {unknown} raw    what its queue command printed
 * @param {{stale?: boolean}} [opts]
 */
export function externalItems(prefix, raw, { stale = false } = {}) {
  if (!SOURCE_PREFIX_RE.test(prefix) || CORE_PREFIXES.includes(prefix)) throw new Error(`bad source prefix ${prefix}`);
  if (!Array.isArray(raw)) throw new Error(`source ${prefix} did not print a list`);
  const clip = (s, n) => oneLine(s).slice(0, n);
  const out = [];
  for (const r of raw.slice(0, 100)) {
    const key = String(r?.item_key ?? '');
    if (!key.startsWith(`${prefix}:`) || !/^[a-z0-9_-]+:[A-Za-z0-9#_-]+$/.test(key) || !r.digest) continue;
    out.push({
      item_key: key, kind: 'external',
      title: clip(r.title, 160) || key,
      summary: `${clip(r.summary, 400)}${stale ? ' (out of date: its source did not answer this time)' : ''}`.trim() || null,
      details: {
        group: clip(r.details?.group, 40) || prefix,
        lines: (Array.isArray(r.details?.lines) ? r.details.lines : []).slice(0, 10).map((l) => clip(l, 200)).filter(Boolean),
      },
      links: (Array.isArray(r.links) ? r.links : []).filter((l) => /^https:\/\//.test(String(l?.url))).slice(0, 5).map((l) => ({ label: clip(l.label, 60) || 'Open', url: String(l.url).slice(0, 500) })),
      actions: (Array.isArray(r.actions) ? r.actions : []).filter((a) => ACTIONS.external.includes(a)),
      digest: clip(r.digest, 200),
      waiting_since: r.waiting_since ?? null,
    });
  }
  return out;
}

/** The note a rejected teaser carries: the general note, then each commented scene of this item. */
function withScenes(note, payload, details) {
  const shots = new Set((details.shots ?? []).map((sh) => sh.n));
  const scenes = (Array.isArray(payload.scenes) ? payload.scenes : [])
    .filter((x) => shots.has(x?.n) && oneLine(x.comment))
    .map((x) => `Shot ${x.n}: ${oneLine(x.comment)}`);
  return [note, ...scenes].join(' | ');
}

/**
 * The crew command a decision runs (`crew.mjs cmd`), or throws when the decision does not fit the
 * item. Keys are checked against the item, never taken from the page as free text.
 * @param {{action: string, note?: string, payload?: object}} decision
 * @param {object} item   the current queue item
 */
export function commandFor(decision, item) {
  const { action } = decision;
  const note = oneLine(decision.note);
  const payload = decision.payload ?? {};
  if (!item) throw new Error('no longer waiting on you');
  if (!item.actions.includes(action)) throw new Error(`${action} is not offered for ${item.item_key}`);
  if (NOTE_ACTIONS.includes(action) && note.length < 3) throw new Error(`${action} needs a note saying what must change`);
  const d = item.details;
  switch (item.kind) {
    case 'teaser_script':
    case 'short':
      if (!KEY_RE.test(d.key)) throw new Error(`bad key ${d.key}`);
      if (action === 'approve') return `crew approve-script ${d.key}`;
      if (action === 'publish') return `crew publish ${d.key}`;
      return `crew reject ${d.key} ${withScenes(note, payload, d)}`;
    case 'studio_progress':
    case 'studio_unit': {
      const keys = new Set(d.items.map((i) => i.key));
      if (action === 'approve') {
        const except = (payload.except ?? []).filter(Boolean);
        const bad = except.filter((k) => !keys.has(k));
        if (bad.length) throw new Error(`not an item of this unit: ${bad.join(', ')}`);
        if (except.length >= keys.size) throw new Error('keeping every item private is not an approval; remake them instead');
        return `crew approve-studio ${d.course} ${d.unit}${except.length ? ` except ${except.join(' ')}` : ''}`;
      }
      // One command per commented item; `payload.key` is the earlier one-item form of the page.
      const asked = Array.isArray(payload.remakes) ? payload.remakes : [{ key: payload.key, comment: note }];
      if (!asked.length) throw new Error('choose which item to remake');
      return asked.map((r) => {
        if (!keys.has(r?.key)) throw new Error('choose which item to remake');
        if (oneLine(r.comment).length < 3) throw new Error(`remake needs a note saying what must change (${r.key})`);
        return `crew reject-studio ${d.course} ${d.unit} ${r.key} ${oneLine(r.comment)}`;
      }).join('\n');
    }
    case 'social_post':
      if (!/^[\w-]+$/.test(d.id)) throw new Error(`bad post id ${d.id}`);
      return action === 'post' ? `crew post ${d.id}` : `crew reject-post ${d.id} ${note}`;
    case 'crosspost':
      if (item.item_key === 'tiktok-drafts') return 'crew drafts-done';
      if (!/^(teaser|studio|pack):[a-z0-9#:-]+$/i.test(d.key)) throw new Error(`bad cross-post key ${d.key}`);
      return action === 'post' ? `crew crosspost ${d.key}` : `crew reject-crosspost ${d.key} ${note}`;
    case 'pack_gate': {
      if (!/^[a-z]{2,6}-\d{3}$/.test(d.course) || !Number.isInteger(d.unit) || !Number.isInteger(d.topic) || !['script', 'cuts', 'shorts', 'qa', 'publish'].includes(d.gate)) throw new Error('bad pack reference');
      const ref = `${d.course} ${d.unit} ${d.topic} ${d.gate}`;
      if (action === 'reject') return `crew reject-pack ${ref} ${note}`;
      if (d.gate !== 'shorts') return `crew approve-pack ${ref}`;
      const known = new Set((d.candidates ?? []).map((c) => c.id));
      const ids = [...new Set((payload.approve ?? []).map(String))];
      if (!ids.length) throw new Error('tick at least one Short to approve');
      const bad = ids.filter((i) => !known.has(i) || !/^[a-z0-9-]+$/.test(i));
      if (bad.length) throw new Error(`not a candidate: ${bad.join(', ')}`);
      return `crew approve-pack ${ref} ${ids.join(' ')}`;
    }
    case 'crew_question': {
      const answer = String(payload.answer ?? '').toLowerCase();
      if (!d.options.includes(answer)) throw new Error(`answer one of: ${d.options.join(', ')}`);
      if (item.item_key.startsWith('ruling:')) {
        if (!/^[A-Z]{2,6}-\d{3}$/.test(d.course) || !Number.isInteger(d.unit) || !KEY_RE.test(d.key)) throw new Error('bad Study Studio reference');
        return `crew answer-studio ${d.course} ${d.unit} ${d.key} ${answer}${note ? ` ${note}` : ''}`;
      }
      return `${d.id} ${answer}${note ? ` ${note}` : ''}`;
    }
    case 'external':
      // Never run by the crew command path: decisions-sync hands it to the source's own apply command.
      return `external ${item.item_key} ${action}`;
    default:
      throw new Error(`${item.kind} has no decision`);
  }
}
