#!/usr/bin/env node
// Run one Gemini Task (Neon) with our skill and files, and save what it returns (Feature 038, D-2026-0105).
//
//   node scripts/media/pack/gemini-task.mjs --out <dir> --prompt-file <p.txt> [--account gemini|gemini2]
//        [--model Neon|Carbon] [--skill specs/studio/gemini/skills/pack-lesson/SKILL.md] [--file narration.mp3] [--file noor.png] ...
//
// Neon is the default: the Hydrogen task sandbox has no ffmpeg, so it cannot render video.
//
// The skill and files are copied to davinci and dropped on the Task composer; the prompt is typed and
// sent; the run is polled until Gemini says it is complete; every returned video is saved to <dir> with
// the answer text (task-answer.txt). Paced on `gemini.task` / `gemini2.task` (media hours, gaps, daily
// cap). Rendering runs in Google's sandbox, not on this host. Outputs are drafts: they go through QG1,
// QG2 and the owner's spot-check like any other media. Do not import this file from any content gate.
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { geminiTask } from '../producers/gemini-web.mjs';
import { pace, paceRecord, PaceHold } from '../pacing.mjs';

export const DEFAULT_SKILL = 'specs/studio/gemini/skills/pack-lesson/SKILL.md';

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  const opt = (n) => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : undefined; };
  const all = (n) => a.flatMap((x, i) => (x === n ? [a[i + 1]] : []));
  const out = opt('--out'); const promptFile = opt('--prompt-file'); const account = opt('--account') ?? 'gemini'; const model = opt('--model') ?? 'Neon';
  const skill = opt('--skill') ?? DEFAULT_SKILL;
  if (!out || !promptFile || !['gemini', 'gemini2'].includes(account)) {
    console.error('usage: gemini-task.mjs --out <dir> --prompt-file <p.txt> [--account gemini|gemini2] [--skill SKILL.md] [--file f]...');
    process.exit(2);
  }
  const files = [skill, ...all('--file')].map((f) => resolve(f));
  for (const f of files) if (!existsSync(f)) { console.error(`missing file ${f}`); process.exit(2); }
  const channel = `${account}.task`;
  try { await pace(channel, 1); } catch (e) { if (e instanceof PaceHold) { console.error(`held: ${e.message}`); process.exit(3); } throw e; }
  paceRecord(channel, 1);
  const t0 = Date.now();
  try {
    const r = await geminiTask({ files, prompt: readFileSync(resolve(promptFile), 'utf8').trim(), outDir: resolve(out), name: account, model,
      onProgress: (sec, last) => console.log(`… ${sec}s ${last.slice(0, 140)}`) });
    console.log(`✓ ${account} task done in ${Math.round((Date.now() - t0) / 1000)}s: ${r.url}`);
    for (const f of r.outputs) console.log(`  ${f}`);
    if (!r.outputs.length) console.log('  (no video returned; see task-answer.txt)');
  } catch (e) {
    console.error(`✗ ${account} task: ${e.message}`);
    process.exit(1);
  }
}
