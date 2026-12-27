import { loadFont } from '@remotion/fonts';
import React from 'react';
import { AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Picture, ShowView, Ur } from './Shows';
import { C, CORNER, H, LATIN, type LectureProps, URDU, W } from './theme';

let fonts = false;
function useFonts() {
  if (fonts) return;
  fonts = true;
  loadFont({ family: URDU, url: staticFile('fonts/NotoNastaliqUrdu-Regular.woff2') });
  loadFont({ family: LATIN, url: staticFile('fonts/Nunito-latin-variable.woff2'), weight: '200 1000' });
}

/** How far one layout is in: 0 or 1, moving over half a second at each change. 'full' moves the presenter
 *  from the corner to the whole screen; 'picture' hides them behind a full-screen picture. */
function usePresence(beats: LectureProps['beats'], layout: 'full' | 'picture') {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  let v = beats[0]?.layout === layout ? 1 : 0;
  for (let i = 1; i < beats.length; i++) {
    const to = beats[i].layout === layout ? 1 : 0;
    const was = beats[i - 1].layout === layout ? 1 : 0;
    if (to !== was) v += (to - was) * spring({ frame: frame - Math.round(beats[i].from * fps), fps, config: { damping: 200, stiffness: 90 } });
  }
  return v;
}

/** The presenter stands in the left third of a 16:9 frame, so graphics have the right of the full screen. */
const STAND = 0.31;
const CORNER_ZOOM = 1.25;
/** A presenter who sat nearer the middle would be under the graphics, so 'full' becomes a split screen this wide. */
const CENTRED = 0.4;
const HALF = 900;

const Person: React.FC<{ label: string }> = ({ label }) => (
  <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ background: '#fbfbfa' }}>
    <g fill="#c9d1cd" transform={`translate(${STAND * 1920 - 960} 0)`}><circle cx={960} cy={420} r={165} /><path d="M610 1080c0-250 150-400 350-400s350 150 350 400z" /></g>
    <foreignObject x={STAND * 1920 - 300} y={840} width={600} height={160}><Ur size={52} color="#5d6b66">{label}</Ur></foreignObject>
  </svg>
);

/** The recording, moving between the corner and the whole screen. Only position, size and crop change. */
const Presenter: React.FC<{ full: number; camera: string | null; label: string; stand: number }> = ({ full, camera, label, stand }) => {
  const at = (a: number, b: number) => interpolate(full, [0, 1], [a, b]);
  const split = stand > CENTRED;
  const [w, h] = [at(CORNER.width, split ? HALF : W), at(CORNER.height, H)];
  const [ih, iw] = [at(CORNER.height * CORNER_ZOOM, H), at(CORNER.height * CORNER_ZOOM, H) * (W / H)];
  // In the corner the crop is centred on the presenter; full screen shows the frame as recorded, or its middle.
  const left = at(CORNER.width / 2 - stand * CORNER.height * CORNER_ZOOM * (W / H), split ? HALF / 2 - stand * W : 0);
  return <div style={{ position: 'absolute', left: at(CORNER.left, 0), top: at(CORNER.top, 0), width: w, height: h, borderRadius: at(CORNER.radius, 0), overflow: 'hidden', background: '#fbfbfa', outline: `${at(6, 0)}px solid ${C.teal}` }}>
    <div style={{ position: 'absolute', left: Math.min(0, left), top: at(-40, 0), width: iw, height: ih }}>
      {camera ? <OffthreadVideo muted src={staticFile(camera)} style={{ width: '100%', height: '100%' }} /> : <Person label={label} />}</div></div>;
};

export const Lecture: React.FC<LectureProps> = ({ beats, camera, placeholder, sample, stand = STAND }) => {
  useFonts();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const full = usePresence(beats, 'full');
  const hidden = usePresence(beats, 'picture');
  const now = beats.find((b) => frame < b.to * fps) ?? beats[beats.length - 1];
  const cards = beats.filter((b) => b.show.type === 'card').map((b) => b.id);
  return <AbsoluteFill style={{ background: C.paper }}>
    <div style={{ position: 'absolute', inset: '0 0 auto 0', height: 118, background: C.deep, transform: `translateY(${-118 * Math.max(full, hidden)}px)` }}>
      <Ur size={46} color={C.white} style={{ textAlign: 'right', padding: '6px 70px' }}>{now.title}</Ur>
      <Img src={staticFile('kit/horizontal-reverse.svg')} style={{ position: 'absolute', left: 70, top: 32, height: 54 }} /></div>
    <AbsoluteFill style={{ opacity: 1 - hidden }}><Presenter full={full} camera={camera} label={placeholder} stand={stand} /></AbsoluteFill>
    {beats.map((b) => {
      const total = b.to - b.from;
      const side = b.layout === 'corner';
      if (b.layout === 'picture') return <Sequence key={b.id} from={Math.round(b.from * fps)} durationInFrames={Math.round(total * fps) + OVERLAP}><Fade total={total * fps + OVERLAP} frames={OVERLAP}><Picture s={b.cues ? { ...b.show, cues: b.cues } : b.show} total={total + OVERLAP / fps} /></Fade></Sequence>;
      return <Sequence key={b.id} from={Math.round(b.from * fps)} durationInFrames={Math.round(total * fps)}>
        <Fade total={total * fps}><div style={side
          ? { position: 'absolute', left: 640, right: 70, top: 150, bottom: 60, display: 'grid', placeItems: 'center' }
          : { position: 'absolute', left: 930, right: 60, top: 60, bottom: 60, display: 'grid', placeItems: 'center' }}>
          <div style={{ transform: side ? `scale(${b.show.type === 'board' || b.show.type === 'columns' ? 0.92 : 1.22})` : undefined }}><ShowView s={b.cues ? { ...b.show, cues: b.cues } : b.show} index={Math.max(0, cards.indexOf(b.id))} total={total} pause={b.pause_s ?? 0} /></div></div></Fade>
      </Sequence>;
    })}
    <div style={{ position: 'absolute', right: 0, bottom: 0, height: 10, width: `${(frame / (beats[beats.length - 1].to * fps)) * 100}%`, background: C.orange }} />
    {sample && <div style={{ position: 'absolute', left: 0, right: 0, top: 460, transform: 'rotate(-18deg)', opacity: 0.28 }}><Ur size={210} color={C.orange}>{placeholder}</Ur></div>}
  </AbsoluteFill>;
};

/** Frames a picture stays, fading, over what comes next, so the presenter returns under it and the screen is never empty. */
const OVERLAP = 14;

const Fade: React.FC<{ total: number; frames?: number; children: React.ReactNode }> = ({ total, frames = 9, children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: interpolate(frame, [total - frames, total - 1], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>{children}</AbsoluteFill>;
};
