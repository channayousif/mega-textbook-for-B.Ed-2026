// A NotebookLM pacing hold sends pack and Study Studio jobs back to the queue without using an attempt,
// instead of failing them as PHR-only work (GENG-300 1.2, 2026-12-10).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { paceNlm, mediaHold, mediaTask } from '../../scripts/crew/media.mjs';

test('the NotebookLM pacing instruction asks for a machine-readable hold line', () => {
  for (const ch of ['nlm.studio', 'nlm2.studio']) {
    const t = paceNlm(ch);
    assert.match(t, new RegExp(`MEDIA-HOLD: quota until <[^>]+> - ${ch.replace('.', '\\.')}`));
    assert.match(t, /commit nothing/);
  }
  const line = 'MEDIA-HOLD: quota until 2026-12-10T19:00:00.000Z - nlm.studio daily cap of 6 reached';
  assert.deepEqual(mediaHold(`work\n${line}\nCREW-HANDOFF: later`), { kind: 'quota', resetAt: '2026-12-10T19:00:00.000Z', reason: 'nlm.studio daily cap of 6 reached' });
});

test('pack briefs carry the instruction, and the crew requeues pack and studio holds', () => {
  const brief = mediaTask({ id: 'geng-300-u01-pack_make-t02-r1', course: 'GENG-300', unit: 1, topic: 2, stage: 'pack_make', step: 'notebooklm', lane: 'notebook' });
  assert.match(brief, /MEDIA-HOLD: quota until/);
  const src = readFileSync(new URL('../../scripts/crew/crew.mjs', import.meta.url), 'utf8');
  assert.match(src, /const HOLD_REQUEUE_STAGES = new Set\(\['teaser_clips', 'studio_media', 'audio_overview', \.\.\.PACK_STAGES\]\);/);
  assert.match(src, /if \(HOLD_REQUEUE_STAGES\.has\(j\.stage\) && mediaHoldRequeue\(board, events, j, tail\)\) return;/);
  assert.match(src, /if \(hold\.kind === 'quota' && j\.stage === 'teaser_clips'\) recordMediaQuota\('gflow\.video'/);
});

test('a media job killed by the timeout after its CREW-HANDOFF lands its round (EFMP-302 U1 r7, 2026-12-12)', async () => {
  const { timedOutAfterHandoff, HOLD_STOP, PACE_UPLOAD } = await import('../../scripts/crew/media.mjs');
  const tail = 'Why I stopped: youtube.upload hold.\nCREW-HANDOFF: six briefs wait for 2026-12-12T19:00:00Z';
  assert.equal(timedOutAfterHandoff({ code: 124, stage: 'studio_media', tail, ahead: 2 }), true);
  assert.equal(timedOutAfterHandoff({ code: 124, stage: 'studio_media', tail, ahead: 0 }), false); // nothing committed
  assert.equal(timedOutAfterHandoff({ code: 124, stage: 'studio_media', tail: 'still working', ahead: 2 }), false); // no handoff
  assert.equal(timedOutAfterHandoff({ code: 1, stage: 'studio_media', tail, ahead: 2 }), false); // a real failure
  assert.equal(timedOutAfterHandoff({ code: 124, stage: 'author_en', tail, ahead: 2 }), false); // corpus stages unchanged
  assert.match(PACE_UPLOAD, /no scheduled wakeups/);
  assert.ok(PACE_UPLOAD.endsWith(HOLD_STOP));
});
