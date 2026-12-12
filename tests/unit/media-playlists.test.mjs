import { describe, test, expect } from 'vitest';
import { videoFacts, keyFacts, playlistMeta, backfillPlan, readRegistry, SEED } from '../../scripts/media/playlists.mjs';

// One playlist per course and language (owner, 2026-12-12).
const courses = [
  { code: 'EFMP-302', title_en: 'Teaching as a Profession', title_ur: 'تدریس بطور پیشہ' },
  { code: 'GENG-300', title_en: 'Functional English', title_ur: 'فنکشنل انگریزی' },
];

describe('which course and language a video belongs to', () => {
  test('from its title: the code, and Urdu script means Urdu', () => {
    expect(videoFacts('What Makes Teaching a Profession | EFMP-302 1.1 Audio brief')).toEqual({ code: 'EFMP-302', lang: 'en' });
    expect(videoFacts('تدریس کو پیشہ کیا بناتا ہے | EFMP-302 1.1 آڈیو بریف')).toEqual({ code: 'EFMP-302', lang: 'ur' });
    expect(videoFacts('How information moves through memory #Shorts').code).toBeNull();
  });
  test('from a governed upload key', () => {
    expect(keyFacts('efmp-301-4:t3-ur-video')).toEqual({ code: 'EFMP-301', lang: 'ur' });
    expect(keyFacts('efmp-302-1:t1-en-audio-p1')).toEqual({ code: 'EFMP-302', lang: 'en' });
    expect(keyFacts('efmp-406-ur')).toEqual({ code: 'EFMP-406', lang: 'ur' });
    expect(keyFacts('geng-300-1:t3-short-02')).toEqual({ code: 'GENG-300', lang: 'en' });
    expect(keyFacts('urdu-notes').code).toBeNull();
  });
});

test('playlist title is "<CODE> <full name> (<language>)"', () => {
  expect(playlistMeta('EFMP-302', 'en', courses).title).toBe('EFMP-302 Teaching as a Profession (English)');
  expect(playlistMeta('EFMP-302', 'ur', courses).title).toBe('EFMP-302 Teaching as a Profession (Urdu)');
  expect(playlistMeta('EFMP-302', 'ur', courses).description).toContain('تدریس بطور پیشہ');
  expect(playlistMeta('XXXX-999', 'en', courses)).toBeNull();
});

test('backfill adds public and private course videos not yet in their list, never unlisted ones', () => {
  const videos = [
    { id: 'a', title: 'Lesson | GENG-300 1.3 Video overview', privacy: 'public' },
    { id: 'b', title: 'Brief | EFMP-302 1.1 Audio brief', privacy: 'private' },
    { id: 'c', title: 'Figure | EFMP-302 Unit 4 animated figure', privacy: 'unlisted' },
    { id: 'd', title: 'Already in | GENG-300 1.2 Audio brief', privacy: 'public' },
    { id: 'e', title: 'No code #Shorts', privacy: 'public' },
    { id: 'f', title: 'Unknown course | ZZZZ-100 1.1', privacy: 'public' },
  ];
  const reg = { 'GENG-300': { en: 'PLgeng' } };
  const plan = backfillPlan(videos, reg, new Map([['PLgeng', new Set(['d'])]]), new Set(['GENG-300', 'EFMP-302']));
  expect(plan.map((p) => [p.id, p.code, p.lang])).toEqual([['a', 'GENG-300', 'en'], ['b', 'EFMP-302', 'en']]);
});

test('the registry always carries the EFMP-301 pair', () => {
  const reg = readRegistry('/nonexistent/playlists.json');
  expect(reg['EFMP-301']).toEqual(SEED['EFMP-301']);
});
