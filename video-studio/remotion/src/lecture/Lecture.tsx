import { loadFont } from '@remotion/fonts';
import React from 'react';
import { AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Picture, ShowView, Ur } from './Shows';
import { C, CIRCLE, H, LATIN, type LectureProps, URDU, W } from './theme';

let fonts = false;
function useFonts() {
  if (fonts) return;
  fonts = true;
  loadFont({ family: URDU, url: staticFile('fonts/NotoNastaliqUrdu-Regular.woff2') });
  loadFont({ family: LATIN, url: staticFile('fonts/Nunito-latin-variable.woff2'), weight: '200 1000' });
}

/** How far a full-screen picture is in: 0 or 1, moving over half a second. The presenter and the title bar go out with it. */
function useHidden(beats: LectureProps['beats']) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const on = (i: number) => (beats[i]?.layout === 'picture' ? 1 : 0);
  let v = on(0);
  for (let i = 1; i < beats.length; i++) if (on(i) !== on(i - 1)) v += (on(i) - on(i - 1)) * spring({ frame: frame - Math.round(beats[i].from * fps), fps, config: { damping: 200, stiffness: 90 } });
  return v;
}

/** The recording's height in the circle, and how far down the frame a seated presenter's face is. */
const SEEN = CIRCLE.size * 1.5;
const FACE = 0.44;

/** The presenter, always a small circle: a phone or webcam picture looks soft when it is enlarged (owner, 2026-12-28). */
const Presenter: React.FC<{ camera: string | null; label: string; stand: number }> = ({ camera, label, stand }) => (
  <div style={{ position: 'absolute', left: CIRCLE.left, bottom: CIRCLE.bottom, width: CIRCLE.size, height: CIRCLE.size, borderRadius: '50%', overflow: 'hidden', background: C.tealSoft, outline: `6px solid ${C.teal}` }}>
    {camera ? <OffthreadVideo muted src={staticFile(camera)} style={{ position: 'absolute', height: SEEN, width: SEEN * (W / H), maxWidth: 'none', left: CIRCLE.size / 2 - stand * SEEN * (W / H), top: CIRCLE.size / 2 - FACE * SEEN }} />
      : <Ur size={52} color={C.muted} style={{ paddingTop: 60 }}>{label}</Ur>}</div>
);
/** Slides grow to fill what the small circle leaves free. Wide drawings grow less. */
const AREA = { left: 340, right: 80, top: 140, bottom: 40 };
const GROW: Record<string, number> = { board: 1.12, columns: 1.12, keyword: 1.4, counter: 1.4, answer: 1.35, card: 1.35, task: 1.35, endcard: 1.35, strike: 1.4, quote: 1.35 };

/**
 * While YouTube's end screen is up the drawing moves to the upper left and shrinks. The right third and the lower edge stay
 * empty for the video and subscribe elements, so the lesson still ends on its result (FR-16).
 */
const END_AREA = { left: 80, width: 1080, height: 620 };
const AREA_W = W - AREA.left - AREA.right;
const AREA_H = H - AREA.top - AREA.bottom;
const END_SCALE = Math.min(END_AREA.width / AREA_W, END_AREA.height / AREA_H);

export const Lecture: React.FC<LectureProps> = ({ beats, camera, placeholder, sample, stand = 0.5, end_room_from }) => {
  useFonts();
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const hidden = useHidden(beats);
  const room = end_room_from === undefined ? 0 : spring({ frame: frame - Math.round(end_room_from * fps), fps, config: { damping: 200, stiffness: 60 } });
  const now = beats.find((b) => frame < b.to * fps) ?? beats[beats.length - 1];
  const cards = beats.filter((b) => b.show.type === 'card').map((b) => b.id);
  return <AbsoluteFill style={{ background: C.paper }}>
    <div style={{ position: 'absolute', inset: '0 0 auto 0', height: 118, background: C.deep, transform: `translateY(${-118 * hidden}px)` }}>
      <Ur size={46} color={C.white} style={{ textAlign: 'right', padding: '6px 70px' }}>{now.title}</Ur>
      <Img src={staticFile('kit/horizontal-reverse.svg')} style={{ position: 'absolute', left: 70, top: 32, height: 54 }} /></div>
    <AbsoluteFill style={{ opacity: 1 - hidden }}><Presenter camera={camera} label={placeholder} stand={stand} /></AbsoluteFill>
    {beats.map((b) => {
      const total = b.to - b.from;
      if (b.layout === 'picture') return <Sequence key={b.id} from={Math.round(b.from * fps)} durationInFrames={Math.round(total * fps) + OVERLAP}><Fade total={total * fps + OVERLAP} frames={OVERLAP}><Picture s={b.cues ? { ...b.show, cues: b.cues } : b.show} total={total + OVERLAP / fps} /></Fade></Sequence>;
      return <Sequence key={b.id} from={Math.round(b.from * fps)} durationInFrames={Math.round(total * fps)}>
        <Fade total={total * fps}><div style={{ position: 'absolute', ...AREA, display: 'grid', placeItems: 'center', transformOrigin: 'top left',
          transform: `translate(${(END_AREA.left + (END_AREA.width - AREA_W * END_SCALE) / 2 - AREA.left) * room}px, 0) scale(${1 + (END_SCALE - 1) * room})` }}>
          <div style={{ maxWidth: (W - AREA.left - AREA.right) / (GROW[b.show.type] ?? 1.22), transform: `scale(${GROW[b.show.type] ?? 1.22})` }}><ShowView s={b.cues ? { ...b.show, cues: b.cues } : b.show} index={Math.max(0, cards.indexOf(b.id))} total={total} pause={b.pause_s ?? 0} /></div></div></Fade>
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
