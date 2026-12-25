import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ACCENTS, C, LATIN, type Show, URDU } from './theme';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
/** 0 to 1, starting `at` seconds into the beat, settling without a bounce that would pull the eye. */
export const useIn = (at = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - Math.round(at * fps), fps, config: { damping: 200, stiffness: 120 } });
};
const rise = (p: number, by = 40): React.CSSProperties => ({ opacity: p, transform: `translateY(${(1 - p) * by}px)` });

export const Ur: React.FC<{ size: number; color?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ size, color = C.ink, style, children }) => (
  <div dir="rtl" lang="ur" style={{ fontFamily: URDU, fontSize: size, lineHeight: 2.1, color, textAlign: 'center', ...style }}>{children}</div>
);
const En: React.FC<{ size: number; color?: string; children: React.ReactNode }> = ({ size, color = C.muted, children }) => (
  <div dir="ltr" lang="en" style={{ fontFamily: LATIN, fontWeight: 700, fontSize: size, color, textAlign: 'center', lineHeight: 1.3 }}>{children}</div>
);
/** A marker line drawn from right to left, the way Urdu is read. */
const Marker: React.FC<{ at: number; width?: number | string; color?: string }> = ({ at, width = '100%', color = C.orange }) => (
  <div style={{ height: 12, width, borderRadius: 6, background: color, transformOrigin: 'right', transform: `scaleX(${useIn(at)})`, margin: '0 auto' }} />
);

const KeyWord: React.FC<{ s: Show }> = ({ s }) => {
  const p = useIn(0.1);
  return <div style={{ ...rise(p), display: 'inline-block' }}><Ur size={104}>{s.text}</Ur><Marker at={0.6} />{s.en && <div style={{ marginTop: 26 }}><En size={50}>{s.en}</En></div>}</div>;
};
const Counter: React.FC<{ s: Show }> = ({ s }) => {
  const parts = (s.text ?? '').split('·').map((x) => x.trim());
  const p = [useIn(0.2), useIn(1.4), useIn(2.6)];
  return <div dir="rtl" style={{ display: 'flex', gap: 50, justifyContent: 'center' }}>{parts.map((t, i) => {
    const m = /^(\d+)\s*(.*)$/.exec(t);
    return <div key={t} style={{ ...rise(p[i] ?? 1), background: C.white, border: `5px solid ${ACCENTS[i].line}`, borderRadius: 32, padding: '14px 56px 20px' }}>
      <En size={130} color={ACCENTS[i].line}>{m ? Math.round(Number(m[1]) * (p[i] ?? 1)) : ''}</En><Ur size={54}>{m ? m[2] : t}</Ur></div>;
  })}</div>;
};
const Card: React.FC<{ s: Show; i?: number }> = ({ s, i = 0 }) => {
  const [p, n] = [useIn(0.1), useIn(1.8)];
  const a = ACCENTS[i % ACCENTS.length];
  return <div style={{ ...rise(p), background: a.soft, border: `5px solid ${a.line}`, borderRadius: 36, padding: '16px 90px 34px', display: 'inline-block', minWidth: 760 }}>
    <Ur size={108} color={a.line}>{s.text}</Ur><En size={48}>{s.en}</En><div style={{ ...rise(n, 24), marginTop: 10 }}><Ur size={56}>{s.note}</Ur></div></div>;
};
const Board: React.FC<{ s: Show }> = ({ s }) => {
  const p = [useIn(0.2), useIn(1.6), useIn(3.2), useIn(4.4), useIn(5.4)];
  return <div dir="rtl" style={{ display: 'flex', gap: 36, justifyContent: 'center' }}>{(s.items ?? []).map((t, i) => {
    const [head, body] = t.split(':').map((x) => x.trim());
    const a = ACCENTS[i % ACCENTS.length];
    return <div key={t} style={{ ...rise(p[i]), width: 400, background: C.white, borderRadius: 30, overflow: 'hidden', border: `5px solid ${a.line}` }}>
      <div style={{ background: a.line }}><Ur size={64} color={C.white}>{head}</Ur></div>{body && <Ur size={62} style={{ padding: '14px 0 24px' }}>{body}</Ur>}</div>;
  })}</div>;
};
const Steps: React.FC<{ s: Show }> = ({ s }) => {
  const p = [useIn(0.2), useIn(1.4), useIn(2.6), useIn(3.8), useIn(5)];
  return <div dir="rtl" style={{ display: 'grid', gap: 18, justifyContent: 'center' }}>{(s.items ?? []).map((t, i) => (
    <div key={t} style={{ ...rise(p[i]), display: 'flex', alignItems: 'center', gap: 34 }}>
      <div style={{ width: 92, height: 92, borderRadius: 46, background: ACCENTS[i % ACCENTS.length].line, display: 'grid', placeItems: 'center' }}><En size={52} color={C.white}>{i + 1}</En></div>
      <Ur size={66} style={{ textAlign: 'right' }}>{t}</Ur></div>))}</div>;
};
const Strike: React.FC<{ s: Show }> = ({ s }) => (
  <div style={{ ...rise(useIn(0.1)), position: 'relative', display: 'inline-block' }}><Ur size={112}>{s.text}</Ur>
    <div style={{ position: 'absolute', left: -20, right: -20, top: '54%' }}><Marker at={1.5} color="#a3262a" /></div></div>
);
/** The pause: the question, its choices, then a ring that empties over the silent seconds. */
const Question: React.FC<{ s: Show; pause: number; total: number }> = ({ s, pause, total }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = (total - pause) * fps;
  const left = interpolate(frame, [start, total * fps], [1, 0], clamp);
  const [q, a, ring] = [useIn(0.1), useIn(2.2), useIn(total - pause - 0.3)];
  const R = 74;
  return <div>
    <div style={{ ...rise(q), background: C.white, border: `5px solid ${C.teal}`, borderRadius: 36, padding: '10px 50px 22px' }}><Ur size={62}>{s.text}</Ur></div>
    <div dir="rtl" style={{ ...rise(a), display: 'flex', gap: 30, justifyContent: 'center', marginTop: 34 }}>{(s.items ?? []).map((t, i) => (
      <div key={t} style={{ background: ACCENTS[i].soft, border: `4px solid ${ACCENTS[i].line}`, borderRadius: 28, padding: '0 44px 10px' }}><Ur size={56} color={ACCENTS[i].line}>{t}</Ur></div>))}</div>
    <div style={{ opacity: ring, position: 'relative', width: 180, height: 180, margin: '30px auto 0' }}>
      <svg width={180} height={180} style={{ transform: 'rotate(-90deg)' }}><circle cx={90} cy={90} r={R} fill={C.white} stroke={C.tealSoft} strokeWidth={16} />
        <circle cx={90} cy={90} r={R} fill="none" stroke={C.orange} strokeWidth={16} strokeLinecap="round" strokeDasharray={2 * Math.PI * R} strokeDashoffset={(1 - left) * 2 * Math.PI * R} /></svg>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}><En size={76} color={C.ink}>{Math.ceil(left * pause)}</En></div></div>
  </div>;
};
const Answer: React.FC<{ s: Show }> = ({ s }) => {
  const [p, n] = [useIn(0.1), useIn(1.4)];
  return <div style={{ ...rise(p), background: C.teal, borderRadius: 36, padding: '6px 100px 26px', display: 'inline-block' }}>
    <Ur size={112} color={C.white}>{s.text}</Ur><div style={{ ...rise(n, 20) }}><Ur size={56} color={C.white}>{s.note}</Ur></div></div>;
};

export const ShowView: React.FC<{ s: Show; index: number; total: number; pause: number }> = ({ s, index, total, pause }) => {
  switch (s.type) {
    case 'counter': return <Counter s={s} />;
    case 'card': return <Card s={s} i={index} />;
    case 'board': return <Board s={s} />;
    case 'steps': return <Steps s={s} />;
    case 'strike': return <Strike s={s} />;
    case 'question': return <Question s={s} total={total} pause={pause} />;
    case 'answer': return <Answer s={s} />;
    default: return <KeyWord s={s} />;
  }
};
