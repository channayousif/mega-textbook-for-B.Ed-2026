/**
 * Content Pack console, pure half (Feature 038, ADR-0040): the twelve stages, what each one needs, the
 * prompt or command that drives it, and the checklist the owner ticks. The page reads and writes
 * `content_packs` / `content_pack_events` (migration 0060) through admin RPCs only.
 *
 * Free of `@site/...` value imports so vitest can import it directly.
 */

export type StageKey = 'intake' | 'angle' | 'script' | 'notebooklm' | 'flow' | 'longform' | 'shorts' | 'static' | 'metadata' | 'qa' | 'publish' | 'learn';
export type StageStatus = 'todo' | 'in-progress' | 'waiting-owner' | 'done' | 'skipped';
export type StageState = { status: StageStatus; at?: string; by?: string; note?: string };
export type Pack = {
  id: string; course: string; unit: number; topic: number; track: 'bed' | 'licence'; title: string;
  stages: Partial<Record<StageKey, StageState>>; links: Record<string, unknown>; watermark_toggle: string | null;
  updated_at: string;
};
export type PackEvent = { id: number; pack_id: string; stage: string | null; action: string; detail: Record<string, unknown>; at: string };

export type StageDef = { key: StageKey; title: string; what: string; tool: string; drive: string; checklist: string[] };

const P = 'specs/studio/prompts/pack/';
const ref = (p: Pick<Pack, 'course' | 'unit' | 'topic'>) => `${p.course} ${p.unit} ${p.topic}`;

/** The stages in order. `drive` is the prompt file or command; `{ref}` becomes "<course> <unit> <topic>". */
export const STAGES: StageDef[] = [
  { key: 'intake', title: '1. Topic intake', what: 'Read the topic page, its unit outcomes, sections and sources into topic.json.', tool: 'script',
    drive: 'node scripts/media/pack/intake.mjs {ref}', checklist: ['topic.json has the right title and sources', 'The topic is published (and passed G3 if the disclosure line is used)'] },
  { key: 'angle', title: '2. Angle and keywords', what: 'Global search phrasing, the promise, the gap, five titles, the teaching blocks and Short ideas.', tool: 'Claude',
    drive: `${P}angle.md`, checklist: ['Every claim traces to the topic page', 'Titles are at most 60 characters'] },
  { key: 'script', title: '3. Script', what: 'Hook, roadmap, self-contained blocks tagged [SHORT-CANDIDATE], skits with the cast, recap and one soft call to action.', tool: 'Claude, then the owner',
    drive: `${P}script.md  ·  approve: node scripts/media/pack/pack.mjs approve-script {ref} --by "curriculum owner"`,
    checklist: ['No logo or greeting before the hook', 'Each block makes sense alone', 'No answers to self-check or summative questions', 'Skit lines at most 15 words; no character presented as an expert'] },
  { key: 'notebooklm', title: '4. NotebookLM pack', what: 'Explainer video (the narration), slide deck, mind map and infographic from the topic page only.', tool: 'NotebookLM',
    drive: `${P}notebooklm-steering.md`, checklist: ['Sources: the topic page only', 'Custom style and steering prompt used', 'Saved as notebooklm/{overview.mp4, deck.pdf, mindmap.png, infographic.png}'] },
  { key: 'flow', title: '5. Flow shots (optional)', what: 'Character clips in Flow, or skip it: Gemini assembly makes the scenes from the cast references.', tool: 'Flow',
    drive: 'specs/studio/flow/prompt-formula.md', checklist: ['Watermark status recorded (official toggle only)', 'Prompt blocks pasted verbatim'] },
  { key: 'longform', title: '6. Long-form lesson', what: 'Trim the NotebookLM outro (confirm the cut points), assemble with Gemini and our skill, then add the logo bug and closer.', tool: 'debrand + Gemini Task + frame',
    drive: 'debrand.mjs detect/confirm/render  ->  gemini-task.mjs (pack-lesson skill)  ->  frame.mjs', checklist: ['Cut points confirmed by the owner', 'No NotebookLM end logo left', 'Cast on-model', 'About -14 LUFS'] },
  { key: 'shorts', title: '7. Shorts', what: 'Rank highlights, approve the ones worth making, then render each with Gemini (pack-short skill) and the brand frame.', tool: 'highlights + Gemini Task + frame',
    drive: 'highlights.mjs  ->  approve  ->  gemini-task.mjs --skill specs/studio/gemini/skills/pack-short/SKILL.md  ->  frame.mjs', checklist: ['Hook on screen in the first second', 'One idea, 20-60 s', 'Captions inside safe zones', 'Related video will point to the lesson'] },
  { key: 'static', title: '8. Static assets', what: 'Deck PDF, mind map and infographic optimised and placed in static/studio with the brand footer.', tool: 'script / manual',
    drive: 'static/studio/<course>/unit-NN/topic-NN/{deck.en.pdf, mindmap.en.webp, infographic.en.webp}', checklist: ['Readable at phone size', 'No stray watermark added by us'] },
  { key: 'metadata', title: '9. Metadata', what: 'Three titles, chapters from 00:00, tags, subtitles, pinned comment, captions per platform, the disclosure line.', tool: 'script + Claude',
    drive: 'node scripts/media/pack/metadata.mjs draft {ref} --words <words.json>  ·  check', checklist: ['metadata.mjs check passes', 'Subtitles spot-checked before marked checked', 'ElevenLabs credit line present when used'] },
  { key: 'qa', title: '10. QA', what: 'The checklist below before anything is uploaded.', tool: 'owner',
    drive: 'spec 038 stage 10', checklist: ['Hook in 2 s (Shorts) / 30 s (lesson)', 'No NotebookLM intro or outro left', 'Logo bug small', 'Every claim sourced', 'AI disclosure set', 'Audio about -14 LUFS'] },
  { key: 'publish', title: '11. Publish and embed', what: 'Upload private, spot-check, publish; then put the links on the topic page.', tool: 'youtube-uploader + embed',
    drive: 'node scripts/media/pack/embed.mjs {ref} --links links.json', checklist: ['Uploaded private first', 'Shorts scheduled over 1-2 weeks', 'Related video set on each Short'] },
  { key: 'learn', title: '12. Learn', what: 'Paste analytics at 7 and 28 days; flag winners for Urdu versions and follow-up Shorts.', tool: 'owner',
    drive: 'performance.csv', checklist: ['Viewed vs swiped away', 'Share of views outside Pakistan'] },
];

export const STATUS_LABEL: Record<StageStatus, string> = {
  todo: 'To do', 'in-progress': 'In progress', 'waiting-owner': 'Waiting for you', done: 'Done', skipped: 'Skipped',
};

export const LINK_KEYS = ['longform', 'shorts', 'deck', 'mindmap', 'infographic', 'playlist'] as const;

/** The command or prompt for a stage with the pack's reference filled in. */
export const driveFor = (s: StageDef, p: Pick<Pack, 'course' | 'unit' | 'topic'>) => s.drive.split('{ref}').join(ref(p));

export function statusOf(p: Pack, key: StageKey): StageStatus {
  return p.stages?.[key]?.status ?? 'todo';
}

/** Done or skipped stages out of twelve, and the first stage still open. */
export function progress(p: Pack): { done: number; next: StageDef | null; waiting: number } {
  const open = STAGES.filter((s) => !['done', 'skipped'].includes(statusOf(p, s.key)));
  return { done: STAGES.length - open.length, next: open[0] ?? null, waiting: STAGES.filter((s) => statusOf(p, s.key) === 'waiting-owner').length };
}

/** Upload path in the private bucket: `{pack}/{stage}/{timestamp}-{safe name}`. */
export function uploadPath(packId: string, stage: StageKey, name: string, now = Date.now()): string {
  const safe = name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'file';
  return `${packId}/${stage}/${now}-${safe}`;
}

export const parseShorts = (text: string): string[] => text.split(/[\s,]+/).map((s) => s.trim()).filter(Boolean);

/** Files that `pack.mjs sync` uploads for review are named `review-<name>` and replaced on every sync. */
export const REVIEW_PREFIX = 'review-';
export const fileName = (path: string): string => path.split('/').slice(2).join('/');
export const displayName = (path: string): string => fileName(path).replace(/^\d{10,}-/, '').replace(REVIEW_PREFIX, '');
export type FileKind = 'image' | 'text' | 'json' | 'pdf' | 'other';
export function fileKind(path: string): FileKind {
  const ext = path.toLowerCase().split('.').pop() ?? '';
  if (['png', 'jpg', 'jpeg', 'webp', 'svg'].includes(ext)) return 'image';
  if (['md', 'txt', 'srt', 'vtt', 'csv'].includes(ext)) return 'text';
  if (ext === 'json') return 'json';
  if (ext === 'pdf') return 'pdf';
  return 'other';
}

const sec = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) ? `${Math.floor(n / 60)}:${(n % 60).toFixed(1).padStart(4, '0')}` : '?');

/** One plain sentence per fact in a cuts.json, for the owner to check against the stills. */
export function cutsSummary(c: Record<string, unknown>): string[] {
  const out: string[] = [];
  const intro = Number(c.intro_end ?? 0);
  out.push(intro > 0 ? `Cut from the start: the logo intro, 0:00 to ${sec(intro)}.` : 'Nothing is cut from the start (no logo intro was found).');
  if (c.title_card_end) out.push(`Kept but covered by our opener: the NotebookLM title slide until ${sec(c.title_card_end)}. The narrator already speaks there, so it is never cut.`);
  out.push(`Cut from the end: the NotebookLM end card, ${sec(c.outro_start)} to ${sec(c.duration)} (${(Number(c.duration) - Number(c.outro_start)).toFixed(1)} s).`);
  out.push(`The lesson keeps ${sec(intro)} to ${sec(c.outro_start)}.`);
  out.push(c.confirmed_by ? `Confirmed by ${String(c.confirmed_by)} on ${String(c.confirmed_at ?? '').slice(0, 10)}.` : 'Not confirmed yet: nothing is trimmed until you confirm.');
  return out;
}

export type Candidate = { id: string; approved?: boolean; hook?: string; start: number; end: number; duration?: number; score?: number; reasons?: string[]; text?: string };
export const clock = sec;

// ---------------------------------------------------------------- owner decisions on pack gates

/** The three owner gates and the stage each one belongs to (scripts/crew/media.mjs PACK_GATE_OF). */
export type Gate = 'script' | 'cuts' | 'shorts';
export const GATE_OF_STAGE: Partial<Record<StageKey, Gate>> = { script: 'script', longform: 'cuts', shorts: 'shorts' };
/** owner_queue / owner_decisions key of a pack gate (scripts/crew/owner-queue.mjs packGateItem). */
export const gateKey = (gate: Gate, p: Pick<Pack, 'course' | 'unit' | 'topic'>): string => `pack-${gate}:${p.course}-${p.unit}-${p.topic}`;
export type DecisionLite = { item_key: string; action: string; status: string; decided_at: string; note?: string | null; result?: string | null };

/**
 * The owner's standing decision on a waiting stage: the newest decision for its gate that is queued or
 * applied and was made after the crew last synced the stage. A newer sync (a revised script, new cut
 * points) means the crew asks again, so an older decision no longer counts.
 */
export function standingDecision<D extends DecisionLite>(p: Pack, key: StageKey, decisions: D[]): D | undefined {
  const gate = GATE_OF_STAGE[key];
  if (!gate || statusOf(p, key) !== 'waiting-owner') return undefined;
  const since = Date.parse(p.stages?.[key]?.at ?? p.updated_at) || 0;
  return decisions
    .filter((d) => d.item_key === gateKey(gate, p) && ['queued', 'applied'].includes(d.status) && Date.parse(d.decided_at) > since)
    .sort((a, b) => b.decided_at.localeCompare(a.decided_at))[0];
}

/** Stages that still need the owner: waiting, with no standing decision. */
export function ownerWaiting(p: Pack, decisions: DecisionLite[]): StageDef[] {
  return STAGES.filter((s) => statusOf(p, s.key) === 'waiting-owner' && !standingDecision(p, s.key, decisions));
}

/** One line for a decision the owner already made, by its crew status. */
export function decisionLine(d: DecisionLite): string {
  const what = d.action === 'approve' ? 'You approved this' : 'You asked for changes';
  const when = new Date(d.decided_at).toLocaleString();
  return d.status === 'queued'
    ? `${what} on ${when}. The crew picks it up within a few minutes.`
    : `${what} on ${when}. The crew has it: the next pack job ${d.action === 'approve' ? 'records it and carries on' : 'revises it with your note'}; this page updates when that job finishes.`;
}
