import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ACCENTS, C, LATIN, type Show, URDU } from './theme';

const BAD = '#a3262a';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
/** 0 to 1, starting `at` seconds into the beat, settling without a bounce that would pull the eye. */
export const useIn = (at = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - Math.round(at * fps), fps, config: { damping: 200, stiffness: 120 } });
};
/** When each item comes in: at the word that names it, or evenly when the cut list has no such times. The first comes
 *  at once, so a slide never starts empty; a picture is not empty and waits for the word (`wait`). */
const useItems = (s: Show, first = 0.2, gap = 1.2, wait = false) => {
  const t = (i: number) => (i === 0 && !wait ? undefined : s.cues?.[i]) ?? first + i * gap;
  return [useIn(t(0)), useIn(t(1)), useIn(t(2)), useIn(t(3)), useIn(t(4))];
};
const rise = (p: number, by = 40): React.CSSProperties => ({ opacity: p, transform: `translateY(${(1 - p) * by}px)` });

export const Ur: React.FC<{ size: number; color?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ size, color = C.ink, style, children }) => (
  <div dir="rtl" lang="ur" style={{ fontFamily: `'${URDU}', '${LATIN}'`, fontSize: size, lineHeight: 2.1, color, textAlign: 'center', textWrap: 'balance', ...style }}>{children}</div>
);
const En: React.FC<{ size: number; color?: string; align?: 'center' | 'right'; children: React.ReactNode }> = ({ size, color = C.muted, align = 'center', children }) => (
  <div dir="ltr" lang="en" style={{ fontFamily: LATIN, fontWeight: 700, fontSize: size, color, textAlign: align, lineHeight: 1.3 }}>{children}</div>
);
/** A marker line drawn from right to left, the way Urdu is read. */
const Marker: React.FC<{ at: number; width?: number | string; color?: string }> = ({ at, width = '100%', color = C.orange }) => (
  <div style={{ height: 12, width, borderRadius: 6, background: color, transformOrigin: 'right', transform: `scaleX(${useIn(at)})`, margin: '0 auto' }} />
);

const KeyWord: React.FC<{ s: Show }> = ({ s }) => {
  const p = useIn(0.1);
  return <div style={{ ...rise(p), display: 'inline-block' }}><Ur size={104}>{s.text}</Ur><div style={{ marginTop: 14 }}><Marker at={0.6} /></div>{s.en && <div style={{ marginTop: 26 }}><En size={50}>{s.en}</En></div>}</div>;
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
/** Columns that build up one at a time. "قاعدہ: کیا" is a heading and what goes under it. */
const Board: React.FC<{ s: Show }> = ({ s }) => {
  const p = useItems(s, 0.2, 1.5);
  return <div dir="rtl" style={{ display: 'flex', gap: 36, justifyContent: 'center' }}>{(s.items ?? []).map((t, i) => {
    const [head, body] = t.split(':').map((x) => x.trim());
    const a = ACCENTS[i % ACCENTS.length];
    return <div key={t} style={{ ...rise(p[i]), width: 400, background: C.white, borderRadius: 30, overflow: 'hidden', border: `5px solid ${a.line}` }}>
      <div style={{ background: a.line, paddingBottom: s.items_en ? 16 : 0 }}><Ur size={64} color={C.white}>{head}</Ur>{s.items_en?.[i] && <En size={38} color={C.white}>{s.items_en[i]}</En>}</div>
      {body && <Ur size={body.length > 12 ? 48 : 62} style={{ padding: '14px 10px 24px' }}>{body}</Ur>}</div>;
  })}</div>;
};
type RowMark = 'number' | 'dot' | 'tick' | 'cross';
/** Rows that come in one at a time, each with its number, a tick or a cross. */
const Rows: React.FC<{ s: Show; mark: RowMark }> = ({ s, mark }) => {
  const p = useItems(s);
  const colour = (i: number) => (mark === 'tick' ? C.teal : mark === 'cross' ? BAD : ACCENTS[i % ACCENTS.length].line);
  return <div dir="rtl" style={{ display: 'grid', gap: s.items_en ? 6 : 18, justifyContent: 'center' }}>{(s.items ?? []).map((t, i) => (
    <div key={t} style={{ ...rise(p[i]), display: 'flex', alignItems: 'center', gap: 34 }}>
      <div style={{ width: 92, height: 92, borderRadius: 46, background: colour(i), display: 'grid', placeItems: 'center', flex: 'none' }}>
        {mark === 'number' ? <En size={52} color={C.white}>{i + 1}</En> : <svg viewBox="0 0 24 24" width={54} height={54} fill="none" stroke={C.white} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
          <path d={mark === 'tick' ? 'M5 13l5 5 9-11' : mark === 'cross' ? 'M6 6l12 12M18 6L6 18' : 'M12 12h.01'} strokeWidth={mark === 'dot' ? 9 : 3.4} /></svg>}</div>
      <div><Ur size={t.length > 24 ? 52 : s.items_en ? 56 : 66} style={{ textAlign: 'right' }}>{t}</Ur>{s.items_en?.[i] && <div style={{ marginTop: 2 }}><En size={34} align="right">{s.items_en[i]}</En></div>}</div></div>))}</div>;
};
const Glyph: React.FC<{ d: string; size: number; color?: string }> = ({ d, size, color = C.white }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const HAND = 'M8 12V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4a1.5 1.5 0 0 1 3 0v7m0-5a1.5 1.5 0 0 1 3 0v8c0 4-2 7-5.5 7-3 0-4.5-1.5-6-4.5L4 13.5a1.5 1.5 0 0 1 2.6-1.5L8 14';
/** Pictures for the everyday tasks the scripts name; any other item gets its number. */
const PICTURE: Record<string, string> = {
  توجہ: 'M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 21h4', حاضری: 'M8 6h12M8 12h12M8 18h12M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2',
  'کام جمع کرنا': 'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5', 'گروہ بنانا': 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-4 2.5-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M17 14c2.5.5 4 2.5 4 6',
  'سامان بانٹنا': 'M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9',
};
const Icons: React.FC<{ s: Show }> = ({ s }) => {
  const p = useItems(s, 0.2, 1);
  return <div dir="rtl" style={{ display: 'flex', flexWrap: 'wrap', gap: '26px 34px', justifyContent: 'center', width: 940 }}>{(s.items ?? []).map((t, i) => {
    const a = ACCENTS[i % ACCENTS.length];
    return <div key={t} style={{ ...rise(p[i]), width: 280, background: C.white, border: `5px solid ${a.line}`, borderRadius: 30, padding: '24px 6px 8px' }}>
      <div style={{ width: 120, height: 120, borderRadius: 60, background: a.line, display: 'grid', placeItems: 'center', margin: '0 auto' }}>{PICTURE[t] ? <Glyph d={PICTURE[t]} size={74} /> : <En size={60} color={C.white}>{i + 1}</En>}</div>
      <Ur size={46}>{t}</Ur></div>;
  })}</div>;
};
/** A clock whose hand goes round once while the line is said. */
const Clock: React.FC<{ s: Show; total: number }> = ({ s, total }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const turn = interpolate(frame, [0, total * fps], [0, 1], clamp); const R = 118;
  return <div style={rise(useIn(0.1))}>
    <svg viewBox="0 0 320 320" width={360} height={360} style={{ display: 'block', margin: '0 auto' }}>
      <circle cx={160} cy={160} r={R + 22} fill={C.white} stroke={C.ink} strokeWidth={10} />
      <circle cx={160} cy={160} r={R / 2} fill="none" stroke={C.orangeSoft} strokeWidth={R} />
      <circle cx={160} cy={160} r={R / 2} fill="none" stroke={C.orange} strokeWidth={R} strokeDasharray={`${turn * Math.PI * R} ${Math.PI * R}`} transform="rotate(-90 160 160)" opacity={0.75} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={160} y1={34} x2={160} y2={48} stroke={C.ink} strokeWidth={6} transform={`rotate(${i * 30} 160 160)`} />)}
      <line x1={160} y1={160} x2={160} y2={62} stroke={C.ink} strokeWidth={10} strokeLinecap="round" transform={`rotate(${turn * 360} 160 160)`} /><circle cx={160} cy={160} r={12} fill={C.ink} /></svg>
    <Ur size={84}>{s.text}</Ur></div>;
};
/** Small tasks filling the bar of one lesson. */
const Bar: React.FC<{ s: Show }> = ({ s }) => {
  const p = [useIn(0.6), useIn(1.4), useIn(2.2), useIn(3), useIn(3.8)];
  return <div style={{ ...rise(useIn(0.1)), width: 940 }}>
    <div dir="rtl" style={{ display: 'flex', height: 130, border: `6px solid ${C.ink}`, borderRadius: 26, overflow: 'hidden', background: C.tealSoft }}>
      {p.map((v, i) => <div key={i} style={{ width: `${v * 13}%`, background: ACCENTS[i].line, borderLeft: `${v * 6}px solid ${C.white}` }} />)}</div>
    <Ur size={56} style={{ marginTop: 20 }}>{s.text}</Ur></div>;
};
const Quote: React.FC<{ s: Show }> = ({ s }) => (
  <div style={{ ...rise(useIn(0.1)), background: C.white, borderRadius: 36, borderRight: `18px solid ${C.orange}`, padding: '14px 60px 30px', maxWidth: 940 }}><Ur size={70} style={{ textAlign: 'right' }}>{s.text}</Ur></div>
);
/** Four weeks of school days, the first two filled in. */
const Calendar: React.FC<{ s: Show }> = ({ s }) => {
  const p = [useIn(0.6), useIn(1.6)];
  return <div style={rise(useIn(0.1))}>
    <div dir="rtl" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 96px)', gap: 16, justifyContent: 'center', background: C.white, border: `5px solid ${C.teal}`, borderTopWidth: 36, borderRadius: 30, padding: 26 }}>
      {Array.from({ length: 24 }, (_, i) => { const v = p[Math.floor(i / 6)] ?? 0; return <div key={i} style={{ height: 78, borderRadius: 14, background: C.tealSoft, position: 'relative', overflow: 'hidden' }}><div style={{ position: 'absolute', inset: 0, background: C.orange, opacity: v }} /></div>; })}</div>
    <Ur size={84}>{s.text}</Ur></div>;
};
const Scene: React.FC<{ s: Show }> = ({ s }) => {
  const p = useIn(0.4);
  return <div style={rise(useIn(0.1))}><div style={{ width: 340, height: 340, borderRadius: 170, background: C.teal, display: 'grid', placeItems: 'center', margin: '0 auto' }}>
    <div style={{ transform: `translateY(${(1 - p) * 120}px)`, opacity: p }}><Glyph d={HAND} size={230} /></div></div><Ur size={84}>{s.text}</Ur></div>;
};
/** From the first day to a habit: a line that fills as the days are named. */
const Progress: React.FC<{ s: Show }> = ({ s }) => {
  const p = useItems(s, 0.4, 2.4); const items = s.items ?? [];
  const done = items.reduce((n, _, i) => n + (i ? p[i] : 0), 0) / Math.max(1, items.length - 1);
  return <div dir="rtl" style={{ ...rise(useIn(0.1)), width: 900, position: 'relative' }}>
    <div style={{ position: 'absolute', top: 54, left: 150, right: 150, height: 16, borderRadius: 8, background: C.tealSoft }}><div style={{ height: 16, borderRadius: 8, background: C.orange, width: `${done * 100}%` }} /></div>
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>{items.map((t, i) => <div key={t} style={{ width: 300 }}>
      <div style={{ width: 124, height: 124, borderRadius: 62, margin: '0 auto', position: 'relative', background: i === items.length - 1 ? C.teal : ACCENTS[i].line, transform: `scale(${0.6 + 0.4 * p[i]})`, display: 'grid', placeItems: 'center' }}>
        {i === items.length - 1 ? <Glyph d="M5 13l5 5 9-11" size={74} /> : <En size={60} color={C.white}>{i + 1}</En>}</div>
      <div style={{ opacity: p[i] }}><Ur size={62}>{t}</Ur></div></div>)}</div></div>;
};
const Task: React.FC<{ s: Show }> = ({ s }) => {
  const [head, body] = (s.text ?? '').split(':').map((x) => x.trim());
  return <div style={{ ...rise(useIn(0.1)), background: C.white, border: `6px solid ${C.orange}`, borderRadius: 36, overflow: 'hidden', minWidth: 720 }}>
    <div style={{ background: C.orange }}><Ur size={70} color={C.white}>{body ? head : 'آپ کا کام'}</Ur></div><Ur size={72} style={{ padding: '10px 40px 34px' }}>{body ?? head}</Ur></div>;
};
const EndCard: React.FC<{ s: Show }> = ({ s }) => (
  <div style={{ ...rise(useIn(0.1)), background: C.deep, borderRadius: 40, padding: '56px 70px 40px', minWidth: 760 }}>
    <Img src={staticFile('kit/horizontal-reverse.svg')} style={{ height: 96, display: 'block', margin: '0 auto 30px' }} />
    <En size={64} color={C.white}>{s.text}</En>{s.note && <Ur size={48} color={C.white}>{s.note}</Ur>}</div>
);
const Strike: React.FC<{ s: Show }> = ({ s }) => (
  <div style={{ ...rise(useIn(0.1)), position: 'relative', display: 'inline-block' }}><Ur size={112}>{s.text}</Ur>
    <div style={{ position: 'absolute', left: -20, right: -20, top: '54%' }}><Marker at={1.5} color={BAD} /></div></div>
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
    <div style={{ ...rise(q), background: C.white, border: `5px solid ${C.teal}`, borderRadius: 36, padding: '26px 50px 24px' }}><Ur size={62}>{s.text}</Ur></div>
    <div dir="rtl" style={{ ...rise(a), display: 'flex', gap: 30, justifyContent: 'center', marginTop: 34 }}>{(s.items ?? []).map((t, i) => (
      <div key={t} style={{ background: ACCENTS[i].soft, border: `4px solid ${ACCENTS[i].line}`, borderRadius: 28, padding: '0 44px 10px' }}><Ur size={56} color={ACCENTS[i].line}>{t}</Ur>{s.items_en?.[i] && <En size={34} color={ACCENTS[i].line}>{s.items_en[i]}</En>}</div>))}</div>
    <div style={{ opacity: ring, position: 'relative', width: 180, height: 180, margin: '30px auto 0' }}>
      <svg width={180} height={180} style={{ transform: 'rotate(-90deg)' }}><circle cx={90} cy={90} r={R} fill={C.white} stroke={C.tealSoft} strokeWidth={16} />
        <circle cx={90} cy={90} r={R} fill="none" stroke={C.orange} strokeWidth={16} strokeLinecap="round" strokeDasharray={2 * Math.PI * R} strokeDashoffset={(1 - left) * 2 * Math.PI * R} /></svg>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}><En size={76} color={C.ink}>{Math.ceil(left * pause)}</En></div></div>
  </div>;
};
const Answer: React.FC<{ s: Show }> = ({ s }) => {
  const [p, n] = [useIn(0.1), useIn(1.4)];
  return <div style={{ ...rise(p), background: C.teal, borderRadius: 36, padding: '6px 100px 26px', display: 'inline-block' }}>
    <Ur size={112} color={C.white}>{s.text}</Ur>{s.en && <En size={50} color={C.white}>{s.en}</En>}<div style={{ ...rise(n, 20) }}><Ur size={56} color={C.white}>{s.note}</Ur></div></div>;
};

/** A full-screen illustration with a slow move. Its words are drawn here, never in the image: the term in
 *  the lower right, and up to three items that come in on the words that name them. */
export const Picture: React.FC<{ s: Show; total: number }> = ({ s, total }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const t = interpolate(frame, [0, total * fps], [0, 1], clamp);
  const move = s.move ?? 'in';
  const scale = move === 'in' ? 1 + 0.08 * t : move === 'out' ? 1.08 - 0.08 * t : 1.08;
  const x = move === 'left' ? 3.5 - 7 * t : move === 'right' ? 7 * t - 3.5 : 0;
  const [inn, band] = [useIn(0), useIn(0.5)]; const p = useItems(s, 1, 2, true);
  return <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: C.paper, opacity: inn }}>
    <Img src={staticFile(`pictures/${s.picture}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `translateX(${x}%) scale(${scale})` }} />
    {s.items && <div dir="rtl" style={{ position: 'absolute', top: 60, left: 60, right: 60, display: 'flex', gap: 30, justifyContent: s.place === 'left' ? 'flex-end' : 'center' }}>{s.items.map((it, i) => (
      <div key={it} style={{ ...rise(p[i], 24), background: C.white, border: `5px solid ${ACCENTS[i].line}`, borderRadius: 28, padding: '0 40px 12px' }}><Ur size={56}>{it}</Ur>{s.items_en?.[i] && <En size={34}>{s.items_en[i]}</En>}</div>))}</div>}
    {s.text && <div style={{ position: 'absolute', bottom: 70, right: 70 }}>
      <div style={{ ...rise(band, 24), background: C.white, border: `5px solid ${C.teal}`, borderRadius: 32, padding: '0 70px 18px' }}><Ur size={78}>{s.text}</Ur>{s.en && <En size={46}>{s.en}</En>}</div></div>}
  </div>;
};

export const ShowView: React.FC<{ s: Show; index: number; total: number; pause: number }> = ({ s, index, total, pause }) => {
  switch (s.type) {
    case 'none': return null;
    case 'picture': return <Picture s={s} total={total} />;
    case 'keyword': return <KeyWord s={s} />;
    case 'counter': return <Counter s={s} />;
    case 'card': return <Card s={s} i={index} />;
    case 'board': case 'columns': return <Board s={s} />;
    case 'steps': return <Rows s={s} mark="number" />;
    case 'list': return <Rows s={s} mark="dot" />;
    case 'checklist': return <Rows s={s} mark="tick" />;
    case 'crosslist': return <Rows s={s} mark="cross" />;
    case 'icons': return <Icons s={s} />;
    case 'clock': return <Clock s={s} total={total} />;
    case 'bar': return <Bar s={s} />;
    case 'quote': return <Quote s={s} />;
    case 'calendar': return <Calendar s={s} />;
    case 'scene': return <Scene s={s} />;
    case 'progress': return <Progress s={s} />;
    case 'task': return <Task s={s} />;
    case 'endcard': return <EndCard s={s} />;
    case 'strike': return <Strike s={s} />;
    case 'question': return <Question s={s} total={total} pause={pause} />;
    case 'answer': return <Answer s={s} />;
    default: throw new Error(`no drawing for "${s.type}"`);
  }
};
