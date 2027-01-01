/**
 * The Owner Decisions page's pure half (Feature 035): grouping, which buttons may be pressed,
 * payloads and the copy-command preview (mirror of scripts/crew/owner-queue.mjs commandFor).
 */
import { describe, it, expect } from 'vitest';
import { filterLog, logPage, kindLabel, groupCards, actionReady, payloadFor, commandPreview, noteFor, itemComments, minutesSince, latestDecisions, splitGroups, decidedElsewhere, optionText, weekCards, weekPayload, approvedWeek, statusText, STATUS_TEXT } from '../../src/lib/ownerDecisions.ts';

const item = (over) => ({
  item_key: 'short:efmp-406-ur', kind: 'short', title: 'Private Short: EFMP-406 (ur)', summary: null,
  details: { key: 'efmp-406-ur' }, links: [], actions: ['publish', 'reject'], digest: 'DQx',
  waiting_since: null, first_seen: '2026-11-27T10:00:00Z', snapshot_at: '2026-11-27T12:00:00Z', ...over,
});
const studio = item({
  item_key: 'studio:EFMP-301#4', kind: 'studio_unit', actions: ['approve', 'remake'], digest: 'd1',
  details: { course: 'EFMP-301', unit: 4, items: [{ key: 't2-ur-video' }, { key: 't3-en-audio-p1' }] },
});
const question = item({ item_key: 'crew-q:C-040', kind: 'crew_question', actions: ['answer'], details: { id: 'C-040', options: ['merge', 'hold'] } });
const dec = (over) => ({ id: 'x', item_key: 'short:efmp-406-ur', kind: 'short', action: 'publish', note: null, payload: {}, digest: 'DQx',
  title: null, decided_at: '2026-11-27T12:05:00Z', status: 'queued', command: null, result: null, synced_at: null, ...over });

describe('groupCards', () => {
  it('groups by kind in page order, oldest waiting first', () => {
    const later = item({ item_key: 'short:efmp-407-ur', details: { key: 'efmp-407-ur' }, first_seen: '2026-11-27T11:00:00Z' });
    const groups = groupCards([later, studio, item({}), question], []);
    expect(groups.map((g) => g.kind)).toEqual(['short', 'studio_unit', 'crew_question']);
    expect(groups[0].cards.map((c) => c.item.item_key)).toEqual(['short:efmp-406-ur', 'short:efmp-407-ur']);
  });
  it('a queued decision blocks a new one; an old applied decision on another version is ignored', () => {
    const [g] = groupCards([item({})], [dec({})]);
    expect(g.cards[0].canDecide).toBe(false);
    const [g2] = groupCards([item({ digest: 'NEW' })], [dec({ status: 'applied', digest: 'DQx' })]);
    expect(g2.cards[0]).toMatchObject({ canDecide: true, decision: null });
    const [g3] = groupCards([item({})], [dec({ status: 'refused', result: 'changed' })]);
    expect(g3.cards[0]).toMatchObject({ canDecide: true });
    expect(g3.cards[0].decision.status).toBe('refused');
  });
  it('information items never get buttons', () => {
    const [g] = groupCards([item({ item_key: 'g3', kind: 'g3', actions: [] })], []);
    expect(g.cards[0].canDecide).toBe(false);
  });
});

describe('actionReady and payloadFor', () => {
  const f = (over = {}) => ({ note: '', except: [], remakeKey: '', answer: '', ...over });
  it('reject needs a note; remake needs a comment on an item', () => {
    expect(actionReady('reject', f(), item({}))).toBe(false);
    expect(actionReady('reject', f({ note: 'too dark' }), item({}))).toBe(true);
    expect(actionReady('remake', f({ note: 'redo it' }), studio)).toBe(false);
    expect(actionReady('remake', f({ items: { 't2-ur-video': 'redo it' } }), studio)).toBe(true);
    expect(actionReady('remake', f({ items: { 't2-ur-video': 'x' } }), studio)).toBe(false);
  });
  it('approving a unit cannot keep every item private', () => {
    expect(actionReady('approve', f({ except: ['t2-ur-video', 't3-en-audio-p1'] }), studio)).toBe(false);
    expect(actionReady('approve', f({ except: ['t2-ur-video'] }), studio)).toBe(true);
    expect(payloadFor('approve', f({ except: ['t2-ur-video'] }), studio)).toEqual({ except: ['t2-ur-video'] });
  });
  it('answers must be one of the options', () => {
    expect(actionReady('answer', f({ answer: 'delete' }), question)).toBe(false);
    expect(actionReady('answer', f({ answer: 'merge' }), question)).toBe(true);
    expect(payloadFor('answer', f({ answer: 'merge' }), question)).toEqual({ answer: 'merge' });
  });
});

describe('commandPreview', () => {
  const f = (over = {}) => ({ note: '', except: [], remakeKey: '', answer: '', ...over });
  it('mirrors the crew commands', () => {
    expect(commandPreview('publish', f(), item({}))).toBe('crew publish efmp-406-ur');
    expect(commandPreview('reject', f({ note: 'soft\nface' }), item({}))).toBe('crew reject efmp-406-ur soft face');
    expect(commandPreview('approve', f({ except: ['t3-en-audio-p1'] }), studio)).toBe('crew approve-studio EFMP-301 4 except t3-en-audio-p1');
    expect(commandPreview('remake', f({ items: { 't2-ur-video': 'register' } }), studio)).toBe('crew reject-studio EFMP-301 4 t2-ur-video register');
    expect(commandPreview('answer', f({ answer: 'hold' }), question)).toBe('C-040 hold');
  });
});

describe('scene comments', () => {
  const short = item({ details: { key: 'efmp-406-ur', shots: [{ n: 1 }, { n: 2 }, { n: 4 }] } });
  const f = (over = {}) => ({ note: '', except: [], remakeKey: '', answer: '', scenes: {}, ...over });
  const typed = f({ scenes: { 4: ' wrong\nbook ', 2: 'line is too long', 3: '  ' } });

  it('a scene comment is enough to reject, and blocks publishing', () => {
    expect(actionReady('reject', typed, short)).toBe(true);
    expect(actionReady('publish', typed, short)).toBe(false);
    expect(actionReady('reject', f({ scenes: { 2: 'x' } }), short)).toBe(false);
    expect(actionReady('publish', f({ scenes: { 2: '  ' } }), short)).toBe(true);
  });
  it('stores the comments in shot order with a note the database accepts', () => {
    expect(payloadFor('reject', typed, short)).toEqual({ scenes: [{ n: 2, comment: 'line is too long' }, { n: 4, comment: 'wrong book' }] });
    expect(noteFor('reject', typed, short)).toBe('Comments on shot 2, 4.');
    expect(noteFor('reject', f({ note: 'redo the ending', scenes: typed.scenes }), short)).toBe('redo the ending');
    expect(payloadFor('reject', f({ note: 'too dark' }), short)).toEqual({});
  });
  it('previews the command the crew will run', () => {
    expect(commandPreview('reject', typed, short)).toBe('crew reject efmp-406-ur Comments on shot 2, 4. | Shot 2: line is too long | Shot 4: wrong book');
  });
});

describe('Study Studio item comments', () => {
  const progress = item({ item_key: 'studio-progress:EFMP-302#1', kind: 'studio_progress', actions: ['remake'], details: { course: 'EFMP-302', unit: 1, items: [{ key: 'a' }, { key: 'b' }] } });
  const typed = { note: '', except: [], items: { b: ' music too loud ', a: 'wrong\nterm', gone: 'x' } };

  it('sends every commented item of a unit still being made', () => {
    expect(itemComments(typed, progress)).toEqual([{ key: 'a', comment: 'wrong term' }, { key: 'b', comment: 'music too loud' }]);
    expect(actionReady('remake', typed, progress)).toBe(true);
    expect(payloadFor('remake', typed, progress)).toEqual({ remakes: [{ key: 'a', comment: 'wrong term' }, { key: 'b', comment: 'music too loud' }] });
    expect(noteFor('remake', typed, progress)).toBe('Remake requested: a, b.');
    expect(commandPreview('remake', typed, progress).split('\n')).toHaveLength(2);
  });
  it('does not offer approval while comments are typed', () => {
    expect(actionReady('approve', { note: '', except: [], items: { 't2-ur-video': 'redo' } }, studio)).toBe(false);
  });
});

describe('helpers', () => {
  it('minutesSince and latestDecisions', () => {
    expect(minutesSince('2026-11-27T12:00:00Z', Date.parse('2026-11-27T12:31:00Z'))).toBe(31);
    expect(minutesSince(null)).toBeNull();
    const m = latestDecisions([dec({ id: 'a', decided_at: '2026-11-27T10:00:00Z' }), dec({ id: 'b', decided_at: '2026-11-27T11:00:00Z' })]);
    expect(m.get('short:efmp-406-ur').id).toBe('b');
  });
});

describe('external groups and the decision log', () => {
  const ext = (key, group) => item({ item_key: key, kind: 'external', actions: ['approve', 'reject'], details: { group, lines: [] } });
  it('puts each source group in its own section after the core ones', () => {
    const groups = groupCards([ext('career:p1', 'Career'), item({}), ext('career:p2', 'Career'), ext('lab:x', 'Lab')], []);
    expect(groups.map((g) => g.title)).toEqual(['Private Shorts and lectures', 'Career', 'Lab']);
    expect(groups[1].cards).toHaveLength(2);
    expect(new Set(groups.map((g) => g.id)).size).toBe(3);
  });
  const rows = Array.from({ length: 120 }, (_, i) => dec({ id: `r${i}`, item_key: i % 2 ? 'short:a' : 'career:b', kind: i % 2 ? 'short' : 'external',
    title: i % 2 ? 'Short A' : 'LinkedIn post', note: i === 7 ? 'Music too loud' : null, status: i % 3 ? 'applied' : 'refused', result: i === 4 ? 'stale digest' : null }));
  it('filters by type, result and text', () => {
    expect(filterLog(rows, { kind: 'external', status: '', q: '' })).toHaveLength(60);
    expect(filterLog(rows, { kind: '', status: 'refused', q: '' })).toHaveLength(40);
    expect(filterLog(rows, { kind: '', status: '', q: 'music' }).map((r) => r.id)).toEqual(['r7']);
    expect(filterLog(rows, { kind: '', status: '', q: 'STALE' }).map((r) => r.id)).toEqual(['r4']);
  });
  it('pages 50 at a time and clamps the page', () => {
    expect(logPage(rows, 1).rows).toHaveLength(50);
    expect(logPage(rows, 3)).toMatchObject({ pages: 3, page: 3 });
    expect(logPage(rows, 3).rows).toHaveLength(20);
    expect(logPage(rows, 99).page).toBe(3);
    expect(logPage([], 1)).toMatchObject({ pages: 1, page: 1, rows: [] });
  });
  it('labels a decision type', () => {
    expect(kindLabel('short')).toBe('Private Shorts and lectures');
    expect(kindLabel('external')).toBe('Other crews');
  });
});

describe('the weekly yes', () => {
  const week = (over) => ({ of: '2027-01-04', action: 'publish', when: 'Monday', not_before: '2027-01-04T12:00:00.000Z', ...over });
  const a = item({ details: { key: 'efmp-406-ur', week: week() } });
  const script = item({ item_key: 'teaser-script:x-ur', kind: 'teaser_script', actions: ['approve', 'reject'], details: { key: 'x-ur', week: week({ action: 'approve', not_before: null }) } });
  it('lists only marked items that can still be decided, planned ones first', () => {
    expect(weekCards(groupCards([script, a, studio], [])).map((c) => c.item.item_key)).toEqual(['short:efmp-406-ur', 'teaser-script:x-ur']);
    expect(weekCards(groupCards([a], [dec({})]))).toEqual([]);
    expect(weekCards(groupCards([a], [dec({ status: 'applied' })]))).toEqual([]);
    expect(weekCards(groupCards([a], [dec({ status: 'withdrawn' })]))).toHaveLength(1);
    expect(weekCards(groupCards([a, script], []), [dec({ payload: { week: '2027-01-04' } })])).toEqual([]);
    expect(weekCards(groupCards([item({ actions: ['reject'], details: a.details })], []))).toEqual([]);
  });
  it('sends the version the owner saw, the planned time and what was struck out', () => {
    expect(weekPayload(a, ['short:z-ur'])).toEqual({ week: '2027-01-04', seen: 'DQx', not_before: '2027-01-04T12:00:00.000Z', struck: ['short:z-ur'] });
    expect(weekPayload(script, [])).toEqual({ week: '2027-01-04', seen: 'DQx' });
  });
  it('shows the newest approved week in planned order and says when an item is due', () => {
    const r = (id, at, over) => dec({ id, payload: { week: '2027-01-04', not_before: at }, ...over });
    const w = approvedWeek([r('b', '2027-01-05T12:00:00Z'), r('a', '2027-01-04T12:00:00Z'), r('c', '2027-01-06T12:00:00Z', { status: 'withdrawn' }), dec({ id: 'old', payload: { week: '2026-12-28' } }), dec({ id: 'single' })]);
    expect(w.of).toBe('2027-01-04'); expect(w.rows.map((x) => x.id)).toEqual(['a', 'b']);
    expect(approvedWeek([dec({})])).toBeNull();
    expect(statusText(w.rows[0])).toMatch(/^Planned for Monday,? 4 January, 17:00\./);
    expect(statusText(dec({}))).toBe(STATUS_TEXT.queued);
  });
});

describe('what to act on and what is only shown', () => {
  it('never mixes an item with nothing to press with the ones that ask', () => {
    const qa = item({ item_key: 'pack-qa:geng-300-1-1', kind: 'pack_gate', actions: ['approve', 'reject'], details: { gate: 'qa' } });
    const making = item({ item_key: 'pack-qa:geng-300-1-2', kind: 'pack_gate', actions: [], details: { gate: 'qa' } });
    const g3 = item({ item_key: 'g3', kind: 'g3', actions: [], details: { count: 2 } });
    const progress = item({ item_key: 'studio-progress:X#1', kind: 'studio_progress', actions: ['remake'], details: { items: [] } });
    const { act, info } = splitGroups(groupCards([qa, making, g3, progress], []));
    const keys = (gs) => gs.flatMap((g) => g.cards.map((c) => c.item.item_key)).sort();
    expect(keys(act)).toEqual(['g3', 'pack-qa:geng-300-1-1']);
    expect(keys(info)).toEqual(['pack-qa:geng-300-1-2', 'studio-progress:X#1']);
    expect([decidedElsewhere(qa), decidedElsewhere(g3)]).toEqual([false, true]);
  });
  it('keeps a sent decision in view so it can be withdrawn', () => {
    expect(splitGroups(groupCards([item({})], [dec({})])).act).toHaveLength(1);
  });
  it('previews the same commands the crew runs', () => {
    const r = item({ item_key: 'ruling:gnas-301-3-k', kind: 'crew_question', actions: ['answer'], details: { course: 'GNAS-301', unit: 3, key: 'k', options: ['try-again', 'leave-out'] } });
    expect(commandPreview('answer', { note: '', answer: 'leave-out' }, r)).toBe('crew answer-studio GNAS-301 3 k leave-out');
    expect(optionText('leave-out')).toMatch(/^Leave it out/); expect(optionText('two-boys')).toBe('two boys');
  });
});
