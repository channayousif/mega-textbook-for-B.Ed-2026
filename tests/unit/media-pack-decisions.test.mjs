import { describe, expect, it } from 'vitest';
import { gateKey, standingDecision, ownerWaiting, decisionLine } from '../../src/lib/contentPacks';

const pack = (stages) => ({ id: 'x', course: 'geng-300', unit: 1, topic: 1, track: 'bed', title: 'T', stages, links: {}, watermark_toggle: null, updated_at: '2026-12-09T22:38:10Z' });
const waitingCuts = pack({ script: { status: 'done', at: '2026-12-09T22:38:10Z' }, longform: { status: 'waiting-owner', at: '2026-12-09T22:38:10Z' } });
const dec = (over) => ({ item_key: 'pack-cuts:geng-300-1-1', action: 'approve', status: 'applied', decided_at: '2026-12-10T01:21:03Z', ...over });

describe('pack gate decisions on the console', () => {
  it('keys a gate like the crew owner queue', () => {
    expect(gateKey('cuts', waitingCuts)).toBe('pack-cuts:geng-300-1-1');
  });
  it('a queued or applied decision made after the last sync stands, and the stage stops waiting', () => {
    expect(standingDecision(waitingCuts, 'longform', [dec()])?.status).toBe('applied');
    expect(standingDecision(waitingCuts, 'longform', [dec({ status: 'queued' })])?.status).toBe('queued');
    expect(ownerWaiting(waitingCuts, [dec()]).map((s) => s.key)).toEqual([]);
  });
  it('withdrawn, refused, older or other-gate decisions do not count', () => {
    for (const d of [dec({ status: 'withdrawn' }), dec({ status: 'refused' }), dec({ decided_at: '2026-12-09T10:00:00Z' }), dec({ item_key: 'pack-script:geng-300-1-1' })]) {
      expect(standingDecision(waitingCuts, 'longform', [d])).toBeUndefined();
    }
    expect(ownerWaiting(waitingCuts, []).map((s) => s.key)).toEqual(['longform']);
  });
  it('the newest standing decision wins, and stages that do not wait have none', () => {
    const older = dec({ decided_at: '2026-12-10T01:18:11Z', action: 'reject' });
    expect(standingDecision(waitingCuts, 'longform', [older, dec()])?.action).toBe('approve');
    expect(standingDecision(waitingCuts, 'script', [dec({ item_key: 'pack-script:geng-300-1-1' })])).toBeUndefined();
  });
  it('says where the crew is with a decision', () => {
    expect(decisionLine(dec({ status: 'queued' }))).toMatch(/within a few minutes/);
    expect(decisionLine(dec())).toMatch(/records it and carries on/);
    expect(decisionLine(dec({ action: 'reject' }))).toMatch(/revises it with your note/);
  });
});
