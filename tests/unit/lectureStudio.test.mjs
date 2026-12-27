import { describe, it, expect } from 'vitest';
import { whereIs, decisionFor, takeCount, clock, nextKey, objectiveOf, topicPath, OBJECTIVES } from '../../src/lib/lectureStudio.ts';
import { check, load, minutes, allLines } from '../../scripts/media/lecture/script.mjs';
import { approvalFrom, rowOf } from '../../scripts/media/lecture/sync.mjs';

const A = 'a'.repeat(64); const B = 'b'.repeat(64);
const lec = (over = {}) => ({ id: '1', key: 'c06-1', state: 'active', script: { sections: [{ id: 's', lines: [{ id: '1' }, { id: '2' }] }] }, script_sha: A, takes: {}, checks: {}, preview: null, links: {}, ...over });
const dec = (gate, action, digest, at = '2026-12-25T10:00:00Z') => ({ id: at, lecture_id: '1', gate, action, digest, note: null, at });
const at = (l, d = []) => { const p = whereIs(l, d); return `${p.stage}/${p.turn}`; };

describe('where a lecture is', () => {
  const ok = [dec('script', 'approve', A)];
  it('walks from script to published', () => {
    expect(at(lec({ script: null, script_sha: null }))).toBe('script/editor');
    expect(at(lec())).toBe('script/you');
    expect(at(lec(), [dec('script', 'changes', A)])).toBe('script/editor');
    expect(at(lec(), ok)).toBe('recording/you');
    expect(at(lec({ checks: { received: ['hook.mp4'] } }), ok)).toBe('check/editor');
    expect(at(lec({ checks: { received: ['hook.mp4'], retake_lines: ['3'], at: 'x' } }), ok)).toBe('check/you');
    expect(at(lec({ checks: { received: ['hook.mp4'], at: 'x' } }), ok)).toBe('edit/editor');
    expect(at(lec({ preview: { sha: B } }), ok)).toBe('preview/you');
    expect(at(lec({ preview: { sha: B } }), [dec('preview', 'changes', B)])).toBe('edit/editor');
    expect(at(lec({ preview: { sha: B } }), [dec('preview', 'approve', B)])).toBe('final/editor');
    expect(at(lec({ links: { youtube: 'https://youtu.be/x' } }))).toBe('upload/you');
    expect(at(lec({ state: 'published' }))).toBe('published/nobody');
    expect(at(lec({ state: 'on-hold' }))).toBe('script/nobody');
  });
  it('ignores a decision on another version and takes the newest one', () => {
    expect(decisionFor(lec({ script_sha: B }), 'script', ok)).toBeNull();
    expect(decisionFor(lec(), 'script', [...ok, dec('script', 'changes', A, '2026-12-26T10:00:00Z')]).action).toBe('changes');
  });
  it('counts takes, clocks and keys', () => {
    expect(takeCount(lec({ takes: { 1: 'done', 2: 'retake', 9: 'done' } }))).toEqual({ done: 1, retake: 1, total: 2 });
    expect(clock(134.9)).toBe('2:14');
    expect(nextKey('C06', [{ key: 'c06-1' }])).toBe('c06-2');
    expect(topicPath(objectiveOf('c06-1'))).toBe('/licence/pedagogy/c-classroom-management/routines-schedules-time');
    expect(OBJECTIVES.length).toBeGreaterThan(50);
  });
});

describe('the pilot script', () => {
  const l = load('c06-1');
  it('passes its own checks', () => {
    // Draft: its pictures are described but not made yet (sync.mjs push still refuses it).
    expect(check(l.script, l.page, { draft: true })).toEqual([]);
    expect(minutes(l.script)).toBeGreaterThan(5);
  });
  it('is refused when a line has no source, is too long or uses a gendered verb', () => {
    const bad = structuredClone(l.script); const lines = bad.sections[0].lines;
    lines[0].source = 'Not a heading'; lines[1].say = 'لفظ '.repeat(60); lines[2].say = 'میں آپ کو بتاؤں گا۔';
    expect(check(bad, l.page).join('\n')).toMatch(/line 1: source[\s\S]*line 2: 60 words[\s\S]*line 3: a first-person verb/);
  });
  it('rejects a key that is not a key', () => { expect(() => load('../x')).toThrow(/key looks like/); });
  it('sends the page only what it needs, and never the fields the owner controls', () => {
    const row = rowOf(l);
    expect(Object.keys(row).sort()).toEqual(['key', 'script', 'script_sha', 'title_en', 'title_ur']);
    expect(allLines(row.script)).toHaveLength(allLines(l.script).length);
  });
  it('writes an approval only from the newest decision on this version', () => {
    expect(approvalFrom([dec('script', 'approve', B)], A)).toBeNull();
    expect(approvalFrom([dec('script', 'approve', A), dec('script', 'changes', A, '2026-12-26T10:00:00Z')], A)).toBeNull();
    expect(approvalFrom([dec('preview', 'approve', A)], A)).toBeNull();
    expect(approvalFrom([dec('script', 'approve', A)], A)).toMatchObject({ sha256: A, by: 'owner' });
  });
});
