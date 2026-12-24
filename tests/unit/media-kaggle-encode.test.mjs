import { describe, test, expect } from 'vitest';
import { encodeMode, planJob, jobKey, KAGGLE_MIN_SECONDS } from '../../scripts/media/kaggle-encode.mjs';
import { renderArgs } from '../../scripts/media/pack/debrand.mjs';
import { audioCardArgs } from '../../scripts/notebook-studio/audio-to-video.mjs';
import { playable } from '../../scripts/media/pack/pack.mjs';

// D-2026-0110 (owner, 2026-12-12): encoding jobs go to Kaggle CPU; the crew's 3 GB cap killed an
// 8-minute 1080p frame.mjs encode (peak 3.35 GB) twice.
describe('encodeMode', () => {
  test('long inputs go to Kaggle, short ones stay local', () => {
    expect(encodeMode({ durationS: 479, env: {} })).toBe('kaggle');
    expect(encodeMode({ durationS: 45, env: {} })).toBe('local');
    expect(encodeMode({ durationS: KAGGLE_MIN_SECONDS, env: {} })).toBe('local');
  });
  test('MEDIA_ENCODE forces either side', () => {
    expect(encodeMode({ durationS: 479, env: { MEDIA_ENCODE: 'local' } })).toBe('local');
    expect(encodeMode({ durationS: 5, env: { MEDIA_ENCODE: 'KAGGLE' } })).toBe('kaggle');
  });
});

// #1164: the other long encodes go the same way, so every input file must be one planJob can carry.
describe('long encodes map onto a Kaggle job', () => {
  const all = () => true;
  test('the NotebookLM trim', () => {
    const p = planJob(renderArgs({ source: '/m/overview.mp4', intro_end: 2.5, outro_start: 480 }, '/m/narration.mp4'), all);
    expect(p.inputs).toEqual([{ src: '/m/overview.mp4', name: 'in-00.mp4' }]);
    expect(p.job.args.join(' ')).not.toContain('/m/');
    expect(p.job.args).toEqual(expect.arrayContaining(['-ss', '2.5', '-t', '477.5']));
  });
  test('an audio brief over its card', () => {
    const p = planJob(audioCardArgs({ card: '/m/a.card.png', input: '/m/a.m4a', output: '/m/a.mp4', dur: 600 }), all);
    expect(p.inputs.map((i) => i.name)).toEqual(['in-00.png', 'in-01.m4a']);
    expect(p.job.args.join(' ')).not.toContain('/m/');
  });
});

describe('planJob', () => {
  const files = new Set(['/m/longform.gemini.mp4', '/t/bug.png', '/t/closer.png']);
  const args = ['-v', 'error', '-y', '-i', '/m/longform.gemini.mp4', '-i', '/t/bug.png',
    '-loop', '1', '-t', '3', '-framerate', '25', '-i', '/t/closer.png', '-f', 'lavfi', '-t', '3', '-i', 'anullsrc=r=48000:cl=stereo',
    '-filter_complex', '[0:v][1:v]overlay=1:1[v]', '-map', '[v]', '-c:v', 'libx264', '/m/longform.mp4'];
  test('maps local input files and the output, keeps filter sources', () => {
    const p = planJob(args, (f) => files.has(f));
    expect(p.inputs).toEqual([
      { src: '/m/longform.gemini.mp4', name: 'in-00.mp4' },
      { src: '/t/bug.png', name: 'in-01.png' },
      { src: '/t/closer.png', name: 'in-02.png' },
    ]);
    expect(p.job.args).toContain('@in/in-00.mp4');
    expect(p.job.args).toContain('anullsrc=r=48000:cl=stereo');
    expect(p.job.args.at(-1)).toBe('@out/out.mp4');
    expect(p.job.out).toBe('out.mp4');
    expect(p.out).toBe('/m/longform.mp4');
    expect(p.job.args.join(' ')).not.toContain('/m/');
  });
  test('refuses an argument list without an output', () => {
    expect(() => planJob(['-i', '/m/a.mp4', '-y'], () => true)).toThrow(/output/);
  });
  test('the job key changes with the input content', () => {
    const { job } = planJob(args, (f) => files.has(f));
    expect(jobKey(job, ['a', 'b'])).toMatch(/^[0-9a-f]{12}$/);
    expect(jobKey(job, ['a', 'b'])).not.toBe(jobKey(job, ['a', 'c']));
  });
});

describe('playable', () => {
  test('a truncated encode is not made; a missing ffprobe takes the file as it is', () => {
    expect(playable('/m/x.mp4', () => '479.3\n')).toBe(true);
    expect(playable('/m/x.mp4', () => { throw Object.assign(new Error('moov atom not found'), { status: 1 }); })).toBe(false);
    expect(playable('/m/x.mp4', () => 'N/A')).toBe(false);
    expect(playable('/m/x.mp4', () => { throw Object.assign(new Error('spawn ffprobe ENOENT'), { code: 'ENOENT' }); })).toBe(true);
  });
});
