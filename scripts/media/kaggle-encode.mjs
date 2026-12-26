#!/usr/bin/env node
// Encoding jobs on Kaggle CPU (owner, 2026-12-12, D-2026-0110).
//
// The crew runs under a 3 GB memory cap (development-crew.slice). An 8-minute 1080p pack encode
// (frame.mjs) peaks at 3.35 GB, so the kernel killed it twice in the EFMP-301 4.1 pack job, leaving a
// truncated longform.mp4. Kaggle's free CPU notebooks have 4 cores and 32 GB RAM (probed 2026-12-12:
// ffmpeg 6.1.1 with libx264 and aac), with no weekly cap. This module runs one ffmpeg command
// there:
//   1. the input files go up as a PRIVATE dataset;
//   2. a PRIVATE script kernel runs ffmpeg with the same arguments;
//   3. the output comes back and its SHA-256 is checked against the one the kernel reported;
//   4. the dataset and the kernel are deleted, so no media stays on Kaggle.
//
// Resumable: the job id is a hash of the arguments and the input content. One call waits at most
// KAGGLE_WAIT_MIN minutes (default 8, under an agent's 10-minute command limit), then throws
// "KAGGLE-WAIT: ..." and leaves the kernel running. The same command run again finds that kernel and
// carries on without uploading again.
//
// runEncode(args, { durationS }) picks where to run: MEDIA_ENCODE=local|kaggle forces it; otherwise
// encodes of inputs longer than KAGGLE_MIN_SECONDS go to Kaggle and short ones (Shorts, cards) stay
// local. A failure on Kaggle throws "KAGGLE-HOLD: ..." and never falls back to a local encode that
// would be killed.
//
// Never reads or prints the Kaggle token (~/.kaggle/access_token). Do not import this file from any
// content gate.
import { execFileSync } from 'node:child_process';
import { copyFileSync, createReadStream, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { homedir } from 'node:os';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
export const KAGGLE_MIN_SECONDS = 60;
const ffmpegBin = () => (process.env.FFMPEG_DIR ? join(process.env.FFMPEG_DIR, 'ffmpeg') : 'ffmpeg');

/** Where an encode runs. Pure. */
export function encodeMode({ durationS = 0, env = process.env } = {}) {
  const forced = String(env.MEDIA_ENCODE ?? '').toLowerCase();
  if (forced === 'local' || forced === 'kaggle') return forced;
  return durationS > KAGGLE_MIN_SECONDS ? 'kaggle' : 'local';
}

/**
 * Rewrite an ffmpeg argument list for the kernel. Every `-i <file>` that exists locally becomes
 * `@in/in-NN<ext>`, and the last argument (the output) becomes `@out/<name>`. Filter sources such as
 * `-f lavfi -i anullsrc=...` are not files and stay as they are. Pure apart from `exists`.
 */
export function planJob(args, exists = existsSync) {
  const out = args.at(-1);
  if (!out || out.startsWith('-')) throw new Error('the last ffmpeg argument must be the output file');
  const inputs = [];
  const mapped = args.slice(0, -1).map((a, i, all) => {
    if (all[i - 1] !== '-i' || !exists(a)) return a;
    const name = `in-${String(inputs.length).padStart(2, '0')}${extname(a) || '.bin'}`;
    inputs.push({ src: a, name });
    return `@in/${name}`;
  });
  const outName = `out${extname(out) || '.mp4'}`;
  return { job: { args: [...mapped, `@out/${outName}`], out: outName }, inputs, out };
}

/** A short stable id for one job: its arguments and the content of its inputs. */
export function jobKey(job, inputHashes) {
  return createHash('sha256').update(JSON.stringify(job.args)).update(inputHashes.join(',')).digest('hex').slice(0, 12);
}

export const fileSha = (f) => new Promise((ok, no) => {
  const h = createHash('sha256');
  createReadStream(f).on('data', (c) => h.update(c)).on('end', () => ok(h.digest('hex'))).on('error', no);
});

function kaggleBin() {
  for (const d of [...(process.env.PATH ?? '').split(':'), join(homedir(), '.local', 'bin')]) {
    if (d && existsSync(join(d, 'kaggle'))) return join(d, 'kaggle');
  }
  throw new Error('KAGGLE-HOLD: kaggle CLI not found (uv tool install kaggle)');
}
const kaggle = (args, timeout = 900_000) => execFileSync(kaggleBin(), args, { encoding: 'utf8', timeout, stdio: ['ignore', 'pipe', 'pipe'] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const user = () => {
  const m = kaggle(['config', 'view']).match(/^- username: (\S+)$/m);
  if (!m) throw new Error('KAGGLE-HOLD: could not read the Kaggle username (kaggle config view)');
  return m[1];
};

/**
 * Run one ffmpeg job on a Kaggle CPU kernel; resolves with { out, seconds, wallMin }. `kernel` runs another
 * script from scripts/media/kaggle/ with the same job.json in and result.json out (the lecture render).
 */
export class KaggleWait extends Error {}
const kernelState = (ref) => { try { return kaggle(['kernels', 'status', ref]).trim(); } catch { return null; } };

export async function runOnKaggle(args, { log = (s) => console.error(s), pollMs = 20_000, maxMin = 150, waitMin = Number(process.env.KAGGLE_WAIT_MIN || 8), kernel = 'encode.py', internet = false } = {}) {
  const { job, inputs, out } = planJob(args);
  const hashes = [];
  for (const i of inputs) hashes.push(await fileSha(i.src));
  const key = jobKey(job, hashes);
  const slug = `tb-encode-${key}`; // the kernel
  const data = `tb-encode-in-${key}`; // its private input dataset (a shared name gave 409 on push)
  const u = user();
  const work = `${resolve(out)}.kaggle-${key}`;
  const ds = join(work, 'dataset'); const kd = join(work, 'kernel'); const got = join(work, 'output');
  const started = Date.now();
  const ref = `${u}/${slug}`;
  const dref = `${u}/${data}`;
  const prior = kernelState(ref);
  const resumed = Boolean(prior && !/error|cancel/i.test(prior));
  let waiting = false;
  try {
    if (resumed) {
      log(`kaggle-encode: resuming ${slug} (${prior.replace(/^.*status /, '')})`);
      for (const d of [got]) { rmSync(d, { recursive: true, force: true }); mkdirSync(d, { recursive: true }); }
    } else {
    rmSync(work, { recursive: true, force: true });
    for (const d of [ds, kd, got]) mkdirSync(d, { recursive: true });
    if (prior) for (const a of [['kernels', 'delete', '-y', ref], ['datasets', 'delete', '-y', dref]]) { try { kaggle(a); } catch {} }
    for (const i of inputs) copyFileSync(i.src, join(ds, i.name));
    writeFileSync(join(ds, 'job.json'), JSON.stringify(job, null, 2));
    writeFileSync(join(ds, 'dataset-metadata.json'), JSON.stringify({ title: data, id: dref, licenses: [{ name: 'other' }] }));
    kaggle(['datasets', 'create', '-p', ds, '-r', 'skip', '-q']); // private by default
    log(`kaggle-encode: uploaded private dataset ${data} (${inputs.length} input file(s))`);
    for (let i = 0; ; i++) {
      let ready = false;
      try { ready = /ready/i.test(kaggle(['datasets', 'status', dref])); } catch { try { kaggle(['datasets', 'files', dref]); ready = true; } catch {} }
      if (ready) break;
      if (i > 60) throw new Error(`KAGGLE-HOLD: dataset ${data} not ready after 10 min`);
      await sleep(10_000);
    }
    copyFileSync(join(HERE, 'kaggle', kernel), join(kd, kernel));
    writeFileSync(join(kd, 'kernel-metadata.json'), JSON.stringify({
      id: `${u}/${slug}`, title: slug, code_file: kernel, language: 'python', kernel_type: 'script',
      is_private: true, enable_gpu: false, enable_internet: internet,
      dataset_sources: [dref], competition_sources: [], kernel_sources: [],
    }));
    kaggle(['kernels', 'push', '-p', kd]);
    log(`kaggle-encode: pushed private CPU kernel ${slug}`);
    }
    for (;;) {
      await sleep(pollMs);
      const s = kaggle(['kernels', 'status', ref]).trim();
      const mins = (Date.now() - started) / 60_000;
      if (/complete/i.test(s)) break;
      if (/error|cancel/i.test(s)) throw new Error(`KAGGLE-HOLD: kernel ${slug} ended with ${s}`);
      if (mins > maxMin) throw new Error(`KAGGLE-HOLD: kernel ${slug} still running after ${maxMin} min`);
      if (mins > waitMin) { waiting = true; throw new KaggleWait(`KAGGLE-WAIT: ${slug} is still encoding on Kaggle; run the same command again to carry on (nothing is uploaded twice)`); }
      log(`kaggle-encode: ${mins.toFixed(1)} min, ${s.replace(/^.*status /, '')}`);
    }
    kaggle(['kernels', 'output', ref, '-p', got], 1_800_000);
    const res = existsSync(join(got, 'result.json')) ? JSON.parse(readFileSync(join(got, 'result.json'), 'utf8')) : null;
    if (!res) throw new Error(`KAGGLE-HOLD: kernel ${slug} wrote no result.json`);
    if (res.code !== 0) throw new Error(`KAGGLE-HOLD: ffmpeg on Kaggle exited ${res.code}: ${String(res.stderr ?? '').slice(-600)}`);
    const file = join(got, job.out);
    if (!existsSync(file) || (await fileSha(file)) !== res.sha256) throw new Error(`KAGGLE-HOLD: the output of ${slug} is missing or does not match its SHA-256`);
    renameSync(file, out);
    const wallMin = (Date.now() - started) / 60_000;
    log(`kaggle-encode: ${basename(out)} back and verified (ffmpeg ${res.seconds} s on Kaggle, ${wallMin.toFixed(1)} min in all)`);
    return { out, seconds: res.seconds, wallMin };
  } finally {
    // No media stays on Kaggle, whatever happened, except while a kernel is still encoding.
    if (!waiting) for (const a of [['kernels', 'delete', '-y', ref], ['datasets', 'delete', '-y', dref]]) {
      try { kaggle(a); } catch {}
    }
    if (!waiting) rmSync(work, { recursive: true, force: true });
  }
}

/** Run an ffmpeg argument list (output last) locally or on Kaggle, per encodeMode. */
export async function runEncode(args, { durationS = 0, env = process.env, log } = {}) {
  if (encodeMode({ durationS, env }) === 'kaggle') return runOnKaggle(args, { log });
  execFileSync(ffmpegBin(), args, { stdio: ['ignore', 'ignore', 'pipe'] });
  return { out: args.at(-1) };
}
