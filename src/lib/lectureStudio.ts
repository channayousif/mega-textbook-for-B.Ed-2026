/**
 * Lecture Studio, the pure half (Feature 041): what stage a lecture is at, whose turn it is, and the
 * small conversions the page needs. The rows come from migration 0065; every write is an RPC there.
 */
import objectives from '../../catalog/licence-objectives.json';

export type Show = { type: string; text?: string; en?: string; note?: string; items?: string[]; items_en?: string[] };
export type Line = { id: string; say: string; do: string; show: Show[]; source: string };
export type Section = { id: string; title_ur: string; layout: 'full' | 'corner'; pause_s?: number; lines: Line[] };
export type Script = { key: string; objective_id: string; pace_wpm: number; sections: Section[] };
export type Mark = 'done' | 'retake';
export type Lecture = {
  id: string; key: string; title_ur: string; title_en: string; position: number;
  state: 'planned' | 'active' | 'on-hold' | 'published';
  script: Script | null; script_sha: string | null; takes: Record<string, Mark>;
  checks: { received?: string[]; problems?: string[]; retake_lines?: string[]; at?: string };
  preview: { path?: string | null; sha: string; round?: number; duration_s?: number; at?: string } | null;
  links: { youtube?: string; shorts?: string[]; page?: string; inbox?: string; chapters?: { at: number; title: string }[] };
  updated_at: string;
};
export type Decision = { id: string; lecture_id: string; gate: 'script' | 'preview'; action: 'approve' | 'changes'; digest: string; note: string | null; at: string };
export type Note = { id: string; lecture_id: string; kind: 'script' | 'take' | 'preview'; ref: string | null; body: string; resolved_at: string | null; reply: string | null; at: string };

export const STAGES = [
  ['script', 'Script'], ['recording', 'Recording'], ['check', 'Check'], ['edit', 'Edit'],
  ['preview', 'Preview'], ['final', 'Final'], ['upload', 'Upload'], ['published', 'Published'],
] as const;
export type StageKey = (typeof STAGES)[number][0];
export type Position = { stage: StageKey; turn: 'you' | 'editor' | 'nobody'; next: string };

/** The latest decision on the exact version now on the page. A changed file has none. */
export function decisionFor(l: Lecture, gate: 'script' | 'preview', decisions: Decision[]): Decision | null {
  const sha = gate === 'script' ? l.script_sha : l.preview?.sha;
  if (!sha) return null;
  return decisions.filter((d) => d.lecture_id === l.id && d.gate === gate && d.digest === sha)
    .sort((a, b) => b.at.localeCompare(a.at))[0] ?? null;
}

export function whereIs(l: Lecture, decisions: Decision[]): Position {
  if (l.state === 'published') return { stage: 'published', turn: 'nobody', next: 'Live on YouTube' };
  const at = (stage: StageKey, turn: Position['turn'], next: string): Position =>
    l.state === 'on-hold' ? { stage, turn: 'nobody', next: 'On hold' } : { stage, turn, next };
  if (l.links.youtube) return at('upload', 'you', 'Watch the private video and publish it');
  if (l.preview) {
    const d = decisionFor(l, 'preview', decisions);
    if (!d) return at('preview', 'you', 'Watch the preview and decide');
    return d.action === 'approve' ? at('final', 'editor', 'Final video is being made') : at('edit', 'editor', 'Your changes are being made');
  }
  if (!l.script) return at('script', 'editor', 'Script is being written');
  const s = decisionFor(l, 'script', decisions);
  if (!s) return at('script', 'you', 'Read the script and decide');
  if (s.action === 'changes') return at('script', 'editor', 'Your changes are being made');
  if (l.checks.retake_lines?.length) return at('check', 'you', `Record ${l.checks.retake_lines.length} line(s) again`);
  if (!l.checks.received?.length) return at('recording', 'you', 'Record and send the files');
  return l.checks.at ? at('edit', 'editor', 'Video is being edited') : at('check', 'editor', 'Recording is being checked');
}

export const linesOf = (s: Script): (Line & { section: Section })[] => s.sections.flatMap((section) => section.lines.map((l) => ({ ...l, section })));

/** Seconds as m:ss, the way a viewer reads a player. */
export const clock = (s: number): string => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function takeCount(l: Lecture): { done: number; retake: number; total: number } {
  const ids = l.script ? linesOf(l.script).map((x) => x.id) : [];
  return { done: ids.filter((i) => l.takes[i] === 'done').length, retake: ids.filter((i) => l.takes[i] === 'retake').length, total: ids.length };
}

const LABEL: Record<string, string> = {
  fullscreen: 'You fill the screen', picture: 'Picture fills the screen, you are not seen', question: 'Question card', answer: 'Answer card', keyword: 'Key word', steps: 'Steps, one at a time',
  board: 'Three-column board', icons: 'Icons, one at a time', strike: 'Crossed out', endcard: 'Closing card', crosslist: 'List with crosses',
};
export const showLabel = (t: string): string => LABEL[t] ?? t.charAt(0).toUpperCase() + t.slice(1);
/** The English under the Urdu on screen: terms are always shown in both languages. */
export const showEnglish = (s: Show): string => [s.en, s.items_en?.join(', ')].filter(Boolean).join(' · ');
export const showText = (s: Show): string => [s.text, s.items?.join('، '), s.note].filter(Boolean).join(' · ');

export type Objective = { id: string; heading: string; slug: string; steda_objective: string };
export const HEADINGS = objectives.headings as { id: string; dir: string; title_en: string; title_ur: string }[];
export const OBJECTIVES = objectives.objectives as Objective[];
export const objectiveOf = (key: string): Objective | undefined => OBJECTIVES.find((o) => o.id.toLowerCase() === key.split('-')[0]);
export const topicPath = (o: Objective): string => `/licence/pedagogy/${HEADINGS.find((h) => h.id === o.heading)?.dir}/${o.slug}`;

/** The next free lecture key of a topic, or null after nine. */
export function nextKey(id: string, lectures: Pick<Lecture, 'key'>[]): string | null {
  for (let n = 1; n <= 9; n += 1) { const k = `${id.toLowerCase()}-${n}`; if (!lectures.some((l) => l.key === k)) return k; }
  return null;
}
