// Review bundle for the owner console (Feature 038): the pack's text files and preview stills, uploaded
// by `pack.mjs sync` to the private content-pack-uploads bucket so /app/admin/content-packs can show
// what each stage made. Files land at `<pack id>/<stage>/review-<name>` and are overwritten on every
// sync; the owner's own uploads keep their timestamped names. Video never goes to the bucket (its MIME
// list has no video), so a video is shown as stills at the points the owner must judge.
// Do not import this file from any content gate.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, extname, join } from 'node:path';

const bin = (t) => (process.env.FFMPEG_DIR ? join(process.env.FFMPEG_DIR, t) : t);
export const REVIEW_PREFIX = 'review-';
export const MAX_BYTES = 45 * 1024 * 1024; // the bucket allows 50 MB
const TYPES = { '.md': 'text/markdown', '.json': 'application/json', '.txt': 'text/plain', '.srt': 'application/x-subrip',
  '.csv': 'text/csv', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.pdf': 'application/pdf' };
export const contentType = (name) => TYPES[extname(name).toLowerCase()] ?? null;

/** A still from a video at `t` seconds, as a review item. */
const still = (stage, name, video, t, caption) => ({ stage, name, still: { video, t: Math.max(0, +t.toFixed(2)) }, caption });

/**
 * What to show for each stage. Pure over a `has(path)` / `read(path)` / `ls(dir)` view, so tests can
 * fake a pack. Returns [{ stage, name, src? , still?: { video, t }, caption? }].
 */
export function reviewPlan({ spec, media, has, read, ls }) {
  const items = [];
  const file = (stage, path, name = basename(path), caption) => { if (has(path)) items.push({ stage, name, src: path, caption }); };
  file('intake', join(spec, 'topic.json'));
  file('angle', join(spec, 'angle.md'));
  file('script', join(spec, 'script.md'));
  file('script', join(spec, 'script.approval.json'));
  file('notebooklm', join(media, 'notebooklm', 'mindmap.png'));
  file('notebooklm', join(media, 'notebooklm', 'infographic.png'));
  file('notebooklm', join(media, 'notebooklm', 'deck.pdf'));
  for (const f of ls(media).filter((n) => /\.en\.txt$/.test(n))) file('notebooklm', join(media, f), `transcript-${f}`, 'What the NotebookLM narrator says (machine transcript)');
  const overview = join(media, 'notebooklm', 'overview.mp4');
  if (has(overview)) for (const t of [5, 60, 180]) items.push(still('notebooklm', `overview-${t}s.jpg`, overview, t, `Explainer video at ${t} s`));
  file('flow', join(spec, 'shots.csv'));
  const cuts = read(join(spec, 'cuts.json'));
  if (cuts) {
    file('longform', join(spec, 'cuts.json'));
    const src = has(cuts.source ?? '') ? cuts.source : overview;
    if (has(src)) {
      if (cuts.intro_end > 0) items.push(still('longform', 'cut-intro-removed.jpg', src, cuts.intro_end / 2, `Removed: the logo intro (0 to ${cuts.intro_end} s)`));
      if (cuts.title_card_end) items.push(still('longform', 'cut-title-slide.jpg', src, Math.max(cuts.intro_end ?? 0, cuts.title_card_end - 2), `Kept, covered by our opener: the NotebookLM title slide (narration runs, so it is never cut) until ${cuts.title_card_end} s`));
      items.push(still('longform', 'cut-last-kept.jpg', src, cuts.outro_start - 0.6, `Kept: the last lesson frame, at ${(cuts.outro_start - 0.6).toFixed(1)} s`));
      items.push(still('longform', 'cut-removed-outro.jpg', src, Math.min(cuts.duration - 0.3, cuts.outro_start + 1), `Removed: the NotebookLM end card, from ${cuts.outro_start} s to the end (${cuts.duration} s)`));
    }
  }
  for (const v of ['longform.gemini.mp4', 'longform.mp4']) {
    const p = join(media, v);
    if (has(p)) for (const t of [3, 45, 120]) items.push(still('longform', `${v.replace('.mp4', '')}-${t}s.jpg`, p, t, `${v} at ${t} s`));
  }
  const hl = read(join(spec, 'highlights.json')) ?? read(join(media, 'highlights.json'));
  if (hl) {
    if (has(join(spec, 'highlights.json'))) file('shorts', join(spec, 'highlights.json'));
    else file('shorts', join(media, 'highlights.json'));
    const src = [join(media, 'longform.mp4'), cuts?.source, overview].find((p) => p && has(p));
    if (src) for (const c of hl.candidates ?? []) items.push(still('shorts', `${c.id}-start.jpg`, src, c.start + 0.5, `${c.id}: opening frame at ${c.start} s`));
  }
  for (const f of ls(join(media, 'shorts')).filter((n) => /^short-\d{2}\.mp4$/.test(n))) items.push(still('shorts', `${f.replace('.mp4', '')}-made.jpg`, join(media, 'shorts', f), 1, `${f} as made, at 1 s`));
  file('metadata', join(spec, 'metadata.json'));
  file('qa', join(spec, 'qa.json'));
  file('publish', join(spec, 'links.json'));
  file('learn', join(spec, 'performance.csv'));
  return items;
}

export function fsView(spec, media) {
  return {
    spec, media,
    has: (p) => Boolean(p) && existsSync(p),
    read: (p) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } },
    ls: (d) => { try { return readdirSync(d); } catch { return []; } },
  };
}

/** A 960 px wide JPEG still (light ffmpeg work). */
function grab(video, t, out) {
  execFileSync(bin('ffmpeg'), ['-v', 'error', '-y', '-ss', String(t), '-i', video, '-frames:v', '1', '-vf', 'scale=960:-2', '-q:v', '4', out]);
}

/**
 * Upload the bundle for one pack. `put(path, bytes, type)` stores one object (upsert). Returns
 * { uploaded, skipped: [{ name, why }] }. Stills are made in a temp folder and removed afterwards.
 */
export async function uploadReview(packId, items, put) {
  const dir = mkdtempSync(join(tmpdir(), 'pack-review-'));
  const out = { uploaded: 0, skipped: [] };
  try {
    for (const it of items) {
      const name = `${REVIEW_PREFIX}${it.name}`;
      const type = contentType(it.name);
      if (!type) { out.skipped.push({ name, why: 'type not allowed in the bucket' }); continue; }
      let path = it.src;
      if (it.still) {
        path = join(dir, it.name);
        try { grab(it.still.video, it.still.t, path); } catch (e) { out.skipped.push({ name, why: `still failed: ${e.message.split('\n')[0]}` }); continue; }
      }
      if (statSync(path).size > MAX_BYTES) { out.skipped.push({ name, why: 'over 45 MB' }); continue; }
      await put(`${packId}/${it.stage}/${name}`, readFileSync(path), type);
      out.uploaded += 1;
    }
    // Captions travel with the bundle so the page can say what each still shows.
    const captions = Object.fromEntries(items.filter((i) => i.caption).map((i) => [`${i.stage}/${REVIEW_PREFIX}${i.name}`, i.caption]));
    await put(`${packId}/intake/${REVIEW_PREFIX}captions.json`, Buffer.from(JSON.stringify(captions, null, 2)), 'application/json');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  return out;
}
