import { describe, test, expect } from 'vitest';
import { join } from 'node:path';
import { STAGES as PAGE_STAGES, progress, uploadPath, driveFor, statusOf, parseShorts } from '../../src/lib/contentPacks';
import { derive, nextStep, STAGES } from '../../scripts/media/pack/pack.mjs';
import { bugBox, closerSvg } from '../../scripts/media/pack/frame.mjs';
import { buildStudioIndex } from '../../scripts/build-studio-index.mjs';

// Feature 038 Stages 5-8: the pack runner, the brand frame, the console's pure half and the index pass-through.

const fake = (files, data = {}) => ({
  spec: '/s', media: '/m',
  has: (p) => files.includes(p),
  read: (p, as) => (as === 'sha' ? data[`sha:${p}`] ?? null : data[p] ?? null),
  list: (d) => data[`list:${d}`] ?? [],
});

describe('pack runner', () => {
  test('stage keys match the console and the migration order', () => {
    expect(STAGES).toEqual(PAGE_STAGES.map((s) => s.key));
    expect(STAGES).toHaveLength(12);
  });

  test('a fresh topic needs intake; a written script waits for the owner; a changed script needs re-approval', () => {
    expect(nextStep(derive(fake([]))).stage).toBe('intake');
    const base = ['/s/topic.json', '/s/angle.md', '/s/script.md'];
    const waiting = derive(fake(base, { '/s/topic.json': { course: 'efmp-301', unit: 4, topic: 1 } }));
    expect(waiting.find((x) => x.stage === 'script')).toMatchObject({ status: 'waiting-owner' });
    expect(nextStep(waiting).next).toContain('approve-script efmp-301 4 1');
    const stale = derive(fake(base, { '/s/script.approval.json': { by: 'curriculum owner', sha256: 'old' }, 'sha:/s/script.md': 'new' }));
    expect(stale.find((x) => x.stage === 'script').note).toMatch(/changed after approval/);
    const ok = derive(fake(base, { '/s/script.approval.json': { by: 'curriculum owner', sha256: 'abc' }, 'sha:/s/script.md': 'abc' }));
    expect(ok.find((x) => x.stage === 'script').status).toBe('done');
  });

  test('flow can be skipped; unconfirmed cuts wait for the owner; Shorts count against approvals', () => {
    const files = ['/s/topic.json', join('/m', 'notebooklm', 'overview.mp4')];
    const st = derive(fake(files, {
      '/s/pack.json': { flow: 'skip', flow_reason: 'Gemini' },
      '/s/cuts.json': { confirmed_by: null },
      '/s/highlights.json': { candidates: [{ approved: true }, { approved: true }, { approved: false }] },
      'list:/m/shorts': ['short-01.mp4'],
    }));
    const by = Object.fromEntries(st.map((x) => [x.stage, x]));
    expect(by.flow.status).toBe('skipped');
    expect(by.longform).toMatchObject({ status: 'waiting-owner' });
    expect(by.shorts).toMatchObject({ status: 'in-progress', note: '1/2 Shorts made' });
    expect(by.notebooklm.note).toBe('1/4 NotebookLM artifacts');
  });
});

describe('brand frame', () => {
  test('the logo bug sits top-right inside the safe area for both shapes', () => {
    const wide = bugBox(1920, 1080);
    expect(wide.x + wide.bw).toBeLessThan(1920);
    expect(wide.y).toBeLessThan(60);
    const tall = bugBox(1080, 1920);
    expect(tall.y).toBeGreaterThanOrEqual(250); // below the platform's top bar
    expect(tall.x + tall.bw).toBeLessThanOrEqual(1080 - 54);
  });
  test('the closer escapes its text', () => {
    const svg = closerSvg(1920, 1080, 'Notes & slides <free>', '<svg width="10" height="3"><g/></svg>');
    expect(svg).toContain('Notes &amp; slides &lt;free&gt;');
    expect(svg).not.toContain('<free>');
  });
});

describe('content pack console', () => {
  const pack = { id: 'p1', course: 'efmp-301', unit: 4, topic: 1, track: 'bed', title: 'Attention', links: {}, watermark_toggle: null, updated_at: '',
    stages: { intake: { status: 'done' }, angle: { status: 'done' }, script: { status: 'waiting-owner' }, flow: { status: 'skipped' } } };
  test('progress counts done and skipped, and finds the first open stage', () => {
    expect(progress(pack)).toMatchObject({ done: 3, waiting: 1 });
    expect(progress(pack).next.key).toBe('script');
    expect(statusOf(pack, 'qa')).toBe('todo');
  });
  test('commands carry the pack reference; uploads get safe paths; shorts parse from lines', () => {
    expect(driveFor(PAGE_STAGES[0], pack)).toBe('node scripts/media/pack/intake.mjs efmp-301 4 1');
    expect(uploadPath('p1', 'static', 'Mind Map (final).PNG', 5)).toBe('p1/static/5-mind-map-final-.png');
    expect(parseShorts('https://a\n https://b, https://c')).toEqual(['https://a', 'https://b', 'https://c']);
  });
});

describe('studio index', () => {
  test('passes chapters and the related lesson through for pack kinds', () => {
    const idx = buildStudioIndex([{ course: 'efmp-301', unit: 4, artifacts: [
      { topic: 1, locale: 'en', kind: 'longform', status: 'placed', title: 'L', alt: 'a', host_url: 'https://youtu.be/abcdefghijk', chapters: [{ t: '00:00', title: 'Hook' }] },
      { topic: 1, locale: 'en', kind: 'short', status: 'placed', title: 'S', alt: 'b', host_url: 'https://youtube.com/shorts/bcdefghijkl', related_video: 'https://youtu.be/abcdefghijk' },
    ] }]);
    const en = idx['efmp-301/4/1'].en;
    expect(en.find((i) => i.kind === 'longform').chapters).toEqual([{ t: '00:00', title: 'Hook' }]);
    expect(en.find((i) => i.kind === 'short').related).toBe('https://youtu.be/abcdefghijk');
  });
});
