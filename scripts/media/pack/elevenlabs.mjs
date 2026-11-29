#!/usr/bin/env node
// Voice lines and sound effects from ElevenLabs (Feature 038, D-2026-0106; FREE plan only).
//
//   node scripts/media/pack/elevenlabs.mjs tts --text "<line>" [--cast noor|sami|lena|zara | --voice <Name>] --out line.mp3
//   node scripts/media/pack/elevenlabs.mjs sfx --prompt "<sound>" [--seconds 1.5] [--pick 1-4] --out whoosh.wav
//
// For Short hooks, cast skit lines, occasional Urdu Short voices and sound effects. Long-form narration
// stays with NotebookLM (10,000 credits a month would not cover one lesson). Paced on
// `elevenlabs.credits` (monthly pool 9,000, hard stop). Free plan: credit "elevenlabs.io" in the
// description of any upload that uses it, and only while the channel is not monetised.
// Do not import this file from any content gate.
import { readFileSync, existsSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { elevenTts, elevenSfx, estimateCredits, ATTRIBUTION } from '../producers/elevenlabs.mjs';
import { pace, paceRecord, PaceHold } from '../pacing.mjs';

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, ...a] = process.argv.slice(2);
  const opt = (n) => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : undefined; };
  const out = opt('--out');
  const usage = () => { console.error('usage: elevenlabs.mjs tts --text "<line>" --out f.mp3 | sfx --prompt "<sound>" [--seconds S] [--pick 1-4] --out f.wav'); process.exit(2); };
  if (!out || !['tts', 'sfx'].includes(cmd)) usage();
  const text = opt('--text'); const prompt = opt('--prompt'); const seconds = opt('--seconds') ? Number(opt('--seconds')) : null;
  if ((cmd === 'tts' && !text) || (cmd === 'sfx' && !prompt)) usage();
  if (text && [...text].length > 500) { console.error('keep a line under 500 characters (free credits; long narration belongs to NotebookLM)'); process.exit(2); }
  // A cast member's voice comes from specs/studio/characters/<slug>/voice.yaml (`elevenlabs_voice:`).
  let voice = opt('--voice') ?? null;
  if (opt('--cast')) {
    const f = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'specs', 'studio', 'characters', opt('--cast'), 'voice.yaml');
    if (!existsSync(f)) { console.error(`no character ${opt('--cast')}`); process.exit(2); }
    voice = readFileSync(f, 'utf8').match(/^elevenlabs_voice:\s*(\S+)/m)?.[1] ?? null;
    if (!voice) { console.error(`no elevenlabs_voice in ${f}`); process.exit(2); }
  }
  const units = cmd === 'tts' ? estimateCredits({ text }) : estimateCredits({ seconds });
  try { await pace('elevenlabs.credits', units); } catch (e) { if (e instanceof PaceHold) { console.error(`held: ${e.message}`); process.exit(3); } throw e; }
  paceRecord('elevenlabs.credits', units);
  try {
    const r = cmd === 'tts' ? await elevenTts({ text, out: resolve(out), voice }) : await elevenSfx({ prompt, out: resolve(out), seconds, pick: Number(opt('--pick') ?? 1) });
    console.log(`✓ ${resolve(out)} (${r.model}, ~${r.credits} credits). Credit line for descriptions: "${ATTRIBUTION}"`);
  } catch (e) { console.error(`✗ elevenlabs ${cmd}: ${e.message}`); process.exit(1); }
}
