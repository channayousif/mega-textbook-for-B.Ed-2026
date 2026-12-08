import { describe, test, expect } from 'vitest';
import { reviewPlan, contentType, uploadReview } from '../../scripts/media/pack/review.mjs';
import { cutsSummary, fileKind, displayName, fileName } from '../../src/lib/contentPacks';

// Feature 038: what `pack.mjs sync` shows the owner on /app/admin/content-packs (owner 2026-12-08).
const fake = (files, json = {}) => ({
  spec: '/s', media: '/m',
  has: (p) => files.includes(p) || p in json,
  read: (p) => json[p] ?? null,
  ls: (d) => files.filter((f) => f.startsWith(`${d}/`) && !f.slice(d.length + 1).includes('/')).map((f) => f.slice(d.length + 1)),
});
const cuts = { source: '/m/notebooklm/overview.mp4', duration: 479.1, intro_end: 0, title_card_end: 27.5, outro_start: 476.1, confirmed_by: null };

describe('reviewPlan', () => {
  test('a fresh pack shows only what exists', () => {
    expect(reviewPlan(fake(['/s/topic.json']))).toEqual([{ stage: 'intake', name: 'topic.json', src: '/s/topic.json', caption: undefined }]);
  });
  test('cut points come with stills of the kept and removed frames', () => {
    const items = reviewPlan(fake(['/m/notebooklm/overview.mp4'], { '/s/cuts.json': cuts }));
    const lf = items.filter((i) => i.stage === 'longform');
    expect(lf.map((i) => i.name)).toEqual(['cuts.json', 'cut-title-slide.jpg', 'cut-last-kept.jpg', 'cut-removed-outro.jpg']);
    expect(lf.find((i) => i.name === 'cut-removed-outro.jpg').still.t).toBeGreaterThan(cuts.outro_start);
    expect(lf.find((i) => i.name === 'cut-last-kept.jpg').still.t).toBeLessThan(cuts.outro_start);
  });
  test('each Short candidate gets an opening still', () => {
    const items = reviewPlan(fake(['/m/notebooklm/overview.mp4', '/s/highlights.json'], { '/s/highlights.json': { candidates: [{ id: 'short-01', start: 10, end: 40 }] } }));
    expect(items.filter((i) => i.stage === 'shorts').map((i) => i.name)).toEqual(['highlights.json', 'short-01-start.jpg']);
  });
  test('video is never uploaded, only stills', () => {
    const items = reviewPlan(fake(['/m/notebooklm/overview.mp4', '/m/longform.mp4']));
    expect(items.some((i) => i.src?.endsWith('.mp4'))).toBe(false);
    expect(contentType('x.mp4')).toBeNull();
  });
});

describe('uploadReview', () => {
  test('names files review-<name> per stage and adds captions', async () => {
    const put = []; const r = await uploadReview('p1', [{ stage: 'angle', name: 'angle.md', src: new URL(import.meta.url).pathname.replace(/[^/]+$/, 'media-pack-review.test.mjs') }], async (path, b, t) => put.push([path, t]));
    expect(r.uploaded).toBe(1);
    expect(put[0]).toEqual(['p1/angle/review-angle.md', 'text/markdown']);
    expect(put[1][0]).toBe('p1/intake/review-captions.json');
  });
});

describe('console helpers', () => {
  test('cut points read as plain sentences', () => {
    const s = cutsSummary(cuts);
    expect(s[0]).toMatch(/Nothing is cut from the start/);
    expect(s.join(' ')).toMatch(/7:56\.1 to 7:59\.1/);
    expect(s.at(-1)).toMatch(/Not confirmed yet/);
  });
  test('file names and kinds', () => {
    expect(displayName('id/script/review-script.md')).toBe('script.md');
    expect(displayName('id/script/1733650000000-notes.pdf')).toBe('notes.pdf');
    expect(fileName('id/shorts/review-short-01-start.jpg')).toBe('review-short-01-start.jpg');
    expect(fileKind('a/b/c.JPG')).toBe('image');
    expect(fileKind('a/b/c.json')).toBe('json');
  });
});
