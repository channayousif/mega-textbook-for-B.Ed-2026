/**
 * The Owner Decisions page's pure half (Feature 035): groups what waits on the owner
 * (`owner_queue`, pushed by scripts/crew/decisions-sync.mjs) with the owner's latest decision on
 * each item (`owner_decisions`), decides which buttons may be pressed, and previews the crew
 * command a decision runs.
 *
 * Free of `@site/...` value imports, like `g3Desk.ts`, so vitest can import it directly. The crew
 * side (scripts/crew/owner-queue.mjs `commandFor`) is the authority on commands; the preview here
 * only mirrors it for the "Copy crew command" fallback.
 */

export type ItemKind = 'teaser_script' | 'short' | 'studio_unit' | 'studio_progress' | 'social_post' | 'crosspost' | 'crew_question' | 'pack_gate' | 'g3' | 'external';
export type Action = 'approve' | 'reject' | 'publish' | 'remake' | 'post' | 'answer';
export type Link = { label: string; url: string };

export type QueueItem = {
  item_key: string;
  kind: ItemKind;
  title: string;
  summary: string | null;
  details: Record<string, any>;
  links: Link[];
  actions: Action[];
  digest: string;
  waiting_since: string | null;
  first_seen: string;
  snapshot_at: string;
};

export type DecisionRow = {
  id: string;
  item_key: string;
  kind: string;
  action: Action;
  note: string | null;
  payload: Record<string, any>;
  digest: string;
  title: string | null;
  decided_at: string;
  status: 'queued' | 'applied' | 'refused' | 'withdrawn';
  command: string | null;
  result: string | null;
  synced_at: string | null;
};

export const GROUPS: { kind: ItemKind; title: string; lead: string }[] = [
  { kind: 'teaser_script', title: 'Teaser scripts', lead: 'No Veo credits are spent until you approve a script.' },
  { kind: 'short', title: 'Private Shorts and lectures', lead: 'Watch each video on YouTube, then publish it or hold it with a note.' },
  { kind: 'studio_unit', title: 'Study Studio units', lead: 'Watch the private audio and video of a unit, comment on any item to have it remade, or approve the unit.' },
  { kind: 'studio_progress', title: 'Study Studio in progress', lead: 'Items you can already watch and comment on; the unit is approved once everything is ready.' },
  { kind: 'social_post', title: 'Social posts', lead: 'Feature posts wait for you before Facebook, Instagram and LinkedIn.' },
  { kind: 'crosspost', title: 'Cross-posts', lead: 'Public YouTube videos for Instagram, Facebook, TikTok and LinkedIn. Approved ones go out one platform at a time, at least 5 hours apart.' },
  { kind: 'crew_question', title: 'Questions for you', lead: 'The crew stopped and needs your choice.' },
  { kind: 'pack_gate', title: 'Content packs', lead: 'Watch a finished pack here and approve it. Scripts, cut points and Shorts are decided on the Content packs page, next to their files.' },
  { kind: 'g3', title: 'G3 sign-offs', lead: 'Decided on the G3 sign-off desk.' },
];

/** What the owner has typed on a card. `scenes` is keyed by shot number, `items` by Study Studio item key. */
export type FormState = { note: string; except?: string[]; answer?: string; scenes?: Record<number, string>; items?: Record<string, string> };
export type Remake = { key: string; comment: string };
export type SceneComment = { n: number; comment: string };

export const ACTION_LABEL: Record<Action, string> = {
  approve: 'Approve', reject: 'Reject', publish: 'Publish', remake: 'Send for remake', post: 'Post', answer: 'Answer',
};
export const NOTE_ACTIONS: Action[] = ['reject'];

/** Minutes since the crew last pushed the queue; the page warns after STALE_MINUTES. */
export const STALE_MINUTES = 30;
export function minutesSince(iso: string | null | undefined, now = Date.now()): number | null {
  if (!iso) return null;
  const t = Date.parse(iso);
  return Number.isNaN(t) ? null : Math.max(0, Math.round((now - t) / 60000));
}

/** The newest decision per item. */
export function latestDecisions(rows: DecisionRow[]): Map<string, DecisionRow> {
  const out = new Map<string, DecisionRow>();
  for (const r of rows) {
    const cur = out.get(r.item_key);
    if (!cur || Date.parse(r.decided_at) > Date.parse(cur.decided_at)) out.set(r.item_key, r);
  }
  return out;
}

export type Card = { item: QueueItem; decision: DecisionRow | null; canDecide: boolean };

/**
 * Cards per group, oldest waiting first. A card can be decided unless a decision on it is queued;
 * an applied or refused decision on an older version (other digest) no longer counts.
 */
export type CardGroup = { id: string; kind: ItemKind; title: string; lead: string; cards: Card[] };
export function groupCards(items: QueueItem[], rows: DecisionRow[]): CardGroup[] {
  const latest = latestDecisions(rows);
  const when = (i: QueueItem) => Date.parse(i.waiting_since ?? i.first_seen) || 0;
  const card = (item: QueueItem): Card => {
    const d = latest.get(item.item_key) ?? null;
    const decision = d && (d.status === 'queued' || d.digest === item.digest) ? d : null;
    return { item, decision, canDecide: item.actions.length > 0 && decision?.status !== 'queued' };
  };
  // Items another crew keeps, one section per source group (for example "Career").
  // Array.from, not a spread: the site's compiler does not iterate a spread Set.
  const names = Array.from(new Set(items.filter((i) => i.kind === 'external').map((i) => String(i.details.group ?? 'Other')))).sort();
  const external: CardGroup[] = names.map((name) => ({
    id: `external-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, kind: 'external', title: name,
    lead: 'Only titles and links are shown here. Open the link for the full text, then decide.',
    cards: items.filter((i) => i.kind === 'external' && String(i.details.group ?? 'Other') === name).sort((a, b) => when(a) - when(b)).map(card),
  }));
  const core: CardGroup[] = GROUPS.map((g) => ({
    id: g.kind,
    ...g,
    cards: items.filter((i) => i.kind === g.kind).sort((a, b) => when(a) - when(b)).map((item) => {
      const d = latest.get(item.item_key) ?? null;
      const decision = d && (d.status === 'queued' || d.digest === item.digest) ? d : null;
      return card(item);
    }),
  }));
  return [...core, ...external].filter((g) => g.cards.length > 0);
}

/** The plain meaning of an answer whose word alone does not say it. */
const OPTION_TEXT: Record<string, string> = {
  'try-again': 'Try again: I have done my part, the crew may go on',
  'leave-out': 'Leave it out: the unit goes on without this item',
};
export const optionText = (o: string): string => OPTION_TEXT[o] ?? o.replace(/-/g, ' ');

/** Gates decided on their own page, next to the files. */
export const decidedElsewhere = (i: QueueItem): boolean => i.kind === 'g3' || (i.kind === 'pack_gate' && !['qa', 'publish'].includes(i.details.gate));

/**
 * The page's two halves: what the owner can act on, and what is only shown. An item with nothing to press is never
 * mixed with the ones that ask for something (owner, 2027-01-01: "Nothing is there to submit").
 */
export function splitGroups(groups: CardGroup[]): { act: CardGroup[]; info: CardGroup[] } {
  const acts = (c: Card) => c.item.kind !== 'studio_progress' && (c.canDecide || c.item.kind === 'g3' || c.decision?.status === 'queued');
  const part = (keep: (c: Card) => boolean) => groups.map((g) => ({ ...g, cards: g.cards.filter(keep) })).filter((g) => g.cards.length > 0);
  return { act: part(acts), info: part((c) => !acts(c)) };
}

/** Decision log (every decision, newest first): the filters the page offers. */
export type LogFilter = { kind: string; status: string; q: string };
export const LOG_PAGE = 50;

/** The label of a decision's type, from its stored kind. */
export function kindLabel(kind: string): string {
  return GROUPS.find((g) => g.kind === kind)?.title ?? (kind === 'external' ? 'Other crews' : kind);
}

export function filterLog(rows: DecisionRow[], f: LogFilter): DecisionRow[] {
  const q = f.q.trim().toLowerCase();
  return rows.filter((r) => (!f.kind || r.kind === f.kind) && (!f.status || r.status === f.status)
    && (!q || [r.title, r.item_key, r.note, r.result].some((t) => (t ?? '').toLowerCase().includes(q))));
}

/** One page of the log (1-based), with the page count. */
export function logPage<T>(rows: T[], page: number, size = LOG_PAGE): { rows: T[]; pages: number; page: number } {
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const p = Math.min(Math.max(1, page), pages);
  return { rows: rows.slice((p - 1) * size, p * size), pages, page: p };
}

const oneLine = (s: string | undefined) => (s ?? '').replace(/\s+/g, ' ').trim();

/** The scene comments typed on this item's scenes, in shot order. */
export function sceneComments(form: FormState, item: QueueItem): SceneComment[] {
  if (item.kind !== 'teaser_script' && item.kind !== 'short') return [];
  return (item.details.shots ?? [])
    .map((s: any) => ({ n: s.n as number, comment: oneLine(form.scenes?.[s.n]) }))
    .filter((s: SceneComment) => s.comment);
}

/** The comments typed on this unit's Study Studio items, in list order. Each one asks for a remake. */
export function itemComments(form: FormState, item: QueueItem): Remake[] {
  if (item.kind !== 'studio_unit' && item.kind !== 'studio_progress') return [];
  return (item.details.items ?? [])
    .map((i: any) => ({ key: i.key as string, comment: oneLine(form.items?.[i.key]) }))
    .filter((r: Remake) => r.comment);
}

/** The note stored with a decision. A rejection by scene comments alone still needs one. */
export function noteFor(action: Action, form: FormState, item: QueueItem): string {
  if (action === 'remake') return `Remake requested: ${itemComments(form, item).map((r) => r.key).join(', ')}.`;
  const note = form.note.trim();
  const scenes = action === 'reject' ? sceneComments(form, item) : [];
  if (!scenes.length || note.length >= 3) return note;
  return `${note} Comments on shot ${scenes.map((s) => s.n).join(', ')}.`.trim();
}

/** Whether a button may be pressed with the current form state. */
export function actionReady(action: Action, form: FormState, item: QueueItem): boolean {
  const scenes = sceneComments(form, item);
  // Approving or publishing would drop the comments without a word, so it is not offered.
  if (scenes.length && action !== 'reject') return false;
  const remakes = itemComments(form, item);
  if (action === 'remake') return remakes.length > 0 && remakes.every((r) => r.comment.length >= 3);
  if (remakes.length) return false;
  if (NOTE_ACTIONS.includes(action) && form.note.trim().length < 3 && !scenes.some((s) => s.comment.length >= 3)) return false;
  if (action === 'answer' && !(item.details.options ?? []).includes(form.answer)) return false;
  if (action === 'approve' && item.kind === 'studio_unit' && (form.except?.length ?? 0) >= (item.details.items ?? []).length) return false;
  return true;
}

/** The payload record_owner_decision stores for an action. */
export function payloadFor(action: Action, form: FormState, item: QueueItem): Record<string, unknown> {
  const scenes = action === 'reject' ? sceneComments(form, item) : [];
  if (scenes.length) return { scenes };
  if (item.kind === 'studio_unit' && action === 'approve') return { except: form.except ?? [] };
  if (action === 'remake') return { remakes: itemComments(form, item) };
  if (action === 'answer') return { answer: form.answer };
  return {};
}

/** Preview of the crew command (mirror of owner-queue.mjs commandFor), for the copy fallback. */
export function commandPreview(action: Action, form: FormState, item: QueueItem): string {
  const d = item.details;
  const note = oneLine(noteFor(action, form, item)) || '<what must change>';
  const withScenes = [note, ...sceneComments(form, item).map((s) => `Shot ${s.n}: ${s.comment}`)].join(' | ');
  switch (item.kind) {
    case 'teaser_script':
    case 'short':
      if (action === 'approve') return `crew approve-script ${d.key}`;
      if (action === 'publish') return `crew publish ${d.key}`;
      return `crew reject ${d.key} ${withScenes}`;
    case 'studio_progress':
    case 'studio_unit':
      if (action === 'remake') return itemComments(form, item).map((r) => `crew reject-studio ${d.course} ${d.unit} ${r.key} ${r.comment}`).join('\n') || `crew reject-studio ${d.course} ${d.unit} <item key> <what must change>`;
      return `crew approve-studio ${d.course} ${d.unit}${form.except?.length ? ` except ${form.except.join(' ')}` : ''}`;
    case 'social_post':
      return action === 'post' ? `crew post ${d.id}` : `crew reject-post ${d.id} ${note}`;
    case 'crosspost':
      if (d.drafts) return 'crew drafts-done';
      return action === 'post' ? `crew crosspost ${d.key}` : `crew reject-crosspost ${d.key} ${note}`;
    case 'pack_gate':
      return action === 'approve' ? `crew approve-pack ${d.course} ${d.unit} ${d.topic} ${d.gate}` : `crew reject-pack ${d.course} ${d.unit} ${d.topic} ${d.gate} ${note}`;
    case 'crew_question':
      if (item.item_key.startsWith('ruling:')) return `crew answer-studio ${d.course} ${d.unit} ${d.key} ${form.answer ?? '<option>'}${oneLine(form.note) ? ` ${oneLine(form.note)}` : ''}`;
      return `${d.id} ${form.answer ?? '<option>'}${oneLine(form.note) ? ` ${oneLine(form.note)}` : ''}`;
    default:
      return '';
  }
}

/** What the crew's weekly plan (scripts/crew/weekly.mjs) put on an item the owner may approve in one go. */
export type WeekMark = { of: string; action: Action; when: string; not_before: string | null };
export const weekMark = (item: QueueItem): WeekMark | null => item.details?.week ?? null;

/** The cards of the open weekly plan: by planned time, and those without one last. None once that week has a yes. */
export function weekCards(groups: CardGroup[], rows: DecisionRow[] = []): Card[] {
  const answered = approvedWeek(rows)?.of;
  const at = (c: Card) => weekMark(c.item)?.not_before ?? '9';
  return groups.flatMap((g) => g.cards).filter((c) => {
    const w = weekMark(c.item);
    return w && w.of !== answered && c.canDecide && c.decision?.status !== 'applied' && c.item.actions.includes(w.action);
  }).sort((a, b) => at(a).localeCompare(at(b)));
}

/** The payload of one decision of the weekly yes: what the owner saw, its planned time, and what was struck out. */
export function weekPayload(item: QueueItem, struck: string[]): Record<string, unknown> {
  const w = weekMark(item);
  return { week: w?.of, seen: item.digest, ...(w?.not_before ? { not_before: w.not_before } : {}), ...(struck.length ? { struck } : {}) };
}

/** The newest week the owner approved, with its decisions in planned order, or null. */
export function approvedWeek(rows: DecisionRow[]): { of: string; rows: DecisionRow[] } | null {
  const mine = rows.filter((r) => r.payload?.week && r.status !== 'withdrawn');
  const of = mine.map((r) => String(r.payload.week)).sort().pop();
  if (!of) return null;
  const at = (r: DecisionRow) => String(r.payload.not_before ?? r.decided_at);
  return { of, rows: mine.filter((r) => r.payload.week === of).sort((a, b) => at(a).localeCompare(at(b))) };
}

/** "Monday 4 January" and "Monday 4 January, 17:00", always in Pakistan time. */
const PK = { timeZone: 'Asia/Karachi', weekday: 'long', day: 'numeric', month: 'long' } as const;
export const planDay = (iso: string): string => new Date(iso).toLocaleDateString('en-GB', PK);
export const planTime = (iso: string): string => `${planDay(iso)}, ${new Date(iso).toLocaleTimeString('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit' })}`;

/** What happens next with a decision. */
export function statusText(d: DecisionRow): string {
  return d.status === 'queued' && d.payload?.not_before
    ? `Planned for ${planTime(d.payload.not_before)}. You can withdraw it until then.` : STATUS_TEXT[d.status];
}

export const STATUS_TEXT: Record<DecisionRow['status'], string> = {
  queued: 'Sent. The crew acts on it within minutes.',
  applied: 'Applied by the crew.',
  refused: 'Refused by the crew.',
  withdrawn: 'Withdrawn.',
};
