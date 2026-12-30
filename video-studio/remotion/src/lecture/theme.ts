// Lecture look (Feature 041). Colours are the site's own (src/css/tokens.css, figure palette).
export const C = {
  paper: '#f8f5ef', white: '#ffffff', ink: '#132a24', muted: '#566b65', teal: '#1f6f5c', deep: '#154b3e',
  tealSoft: '#e6efed', blue: '#15476b', blueSoft: '#e6ebf0', orange: '#b8551d', orangeSoft: '#f0e9e5',
};
export const URDU = 'Lecture Nastaliq';
export const LATIN = 'Lecture Nunito';
export const W = 1920;
export const H = 1080;
/** The presenter's circle; everything else keeps out of it. */
export const CIRCLE = { left: 60, bottom: 50, size: 240 };
/** One accent per column or step, always with a label, so colour never carries meaning alone. */
export const ACCENTS = [
  { line: C.blue, soft: C.blueSoft }, { line: C.orange, soft: C.orangeSoft }, { line: C.teal, soft: C.tealSoft },
  { line: '#7b3886', soft: '#ede7ee' }, { line: C.deep, soft: C.tealSoft },
];

export type Move = 'in' | 'out' | 'left' | 'right';
export type Show = { type: string; picture?: string; move?: Move; place?: 'left'; until?: string; text?: string; en?: string; note?: string; items?: string[]; items_en?: string[]; cues?: number[] };
export type Beat = { id: string; from: number; to: number; layout: 'full' | 'corner' | 'picture'; title: string; show: Show; pause_s?: number; cues?: number[] };
export type LectureProps = { duration_s: number; /** From this second the drawings keep clear of YouTube's end screen. */ end_room_from?: number; beats: Beat[]; camera: string | null; placeholder: string; sample?: boolean; /** Where the presenter's face is across the frame, 0 to 1. */ stand?: number };
