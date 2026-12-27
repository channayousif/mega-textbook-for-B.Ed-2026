/**
 * Lecture sound and picture correction as ffmpeg filters (Feature 041, T007). FR-5: corrected for light,
 * colour and sound only; nothing here changes the voice's pitch or speed, or the presenter's face or body.
 */
/** afftdn gives the sound back 1200 samples (25 ms at 48 kHz) late, measured; this takes it off again. */
const ON_TIME = 'atrim=start_sample=1200,asetpts=N/SR/TB,apad=pad_len=1200';
export const NOISE = { off: [], light: ['afftdn=nr=10:nf=-45:tn=1', ON_TIME], strong: ['afftdn=nr=20:nf=-40:tn=1', ON_TIME, 'agate=threshold=0.008:ratio=1.6:range=0.35:attack=8:release=220'] };
export const TARGET = { I: -16, TP: -1.5, LRA: 11 };

/** Rumble out, noise down, gentle levelling, softer "s". */
export function voiceFilters(noise = 'light') {
  if (!NOISE[noise]) throw new Error(`noise is ${Object.keys(NOISE).join(', ')}`);
  return ['highpass=f=80', ...NOISE[noise], 'acompressor=threshold=-22dB:ratio=2.5:attack=12:release=180:makeup=2dB', 'deesser=i=0.25'];
}
/** Loudness is measured first and then set in one linear step, so quiet words are not pumped up. */
export const measure = (noise) => [...voiceFilters(noise), `loudnorm=I=${TARGET.I}:TP=${TARGET.TP}:LRA=${TARGET.LRA}:print_format=json`].join(',');
export const level = (noise, m) => [...voiceFilters(noise), `loudnorm=I=${TARGET.I}:TP=${TARGET.TP}:LRA=${TARGET.LRA}:linear=true:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}`, 'aresample=48000'].join(',');
export function readLoudness(stderr) {
  const m = /\{[^{}]*"input_i"[^{}]*\}/.exec(stderr);
  if (!m) throw new Error('ffmpeg did not report the loudness');
  return JSON.parse(m[0]);
}

const HDR = new Set(['smpte2084', 'arib-std-b67']);
/** Phone picture to constant 30 fps, 16:9, normal colour. ffmpeg turns a rotated phone file itself. */
export function pictureFilters({ transfer, height }, { width: W, height: H }, { exposure = 0, gamma = 1, temperature = 6500 } = {}, full = false) {
  return [
    'fps=30',
    ...(HDR.has(transfer) ? ['zscale=t=linear:npl=100', 'format=gbrpf32le', 'zscale=p=bt709', 'tonemap=hable:desat=0', 'zscale=t=bt709:m=bt709:r=tv'] : []),
    `scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos`, `crop=${W}:${H}`,
    ...(exposure ? [`exposure=exposure=${Number(exposure)}`] : []),
    // Lifts a face that is dark against a bright wall; exposure would burn the wall out.
    ...(gamma !== 1 ? [`eq=gamma=${Number(gamma)}:gamma_weight=0.6`] : []),
    ...(temperature !== 6500 ? [`colortemperature=temperature=${Number(temperature)}`] : []),
    // 720p is enlarged 1.5 times when the presenter fills the screen.
    ...(full && height < 1080 ? ['unsharp=5:5:0.4:5:5:0'] : []),
    'format=yuv420p', 'setsar=1',
  ].join(',');
}
