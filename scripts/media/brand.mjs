// Shared channel and brand constants for every Media Studio kind (Feature 030, T007).
// One source of truth: scripts/notebook-studio/teaser.mjs and assemble-teaser.mjs re-export these.
// Do not import this file from any content gate (FR-018).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const SITE = 'https://textbook.com.pk';
export const CHANNEL_ID = 'UC7cQfkGkdNABCiyjmV5ZaFQ';
export const CHANNEL_URL = 'https://www.youtube.com/@textbookdotcomdotpk';
export const SUBSCRIBE_URL = `${CHANNEL_URL}?sub_confirmation=1`;
/** "Course teasers (اردو)" playlist. */
export const TEASER_PLAYLIST = 'PLCJn7gAoYIJs';
/**
 * YouTube playlists by purpose (owner mapping 2026-11-09, studio-media SKILL "Channel facts").
 * `video` is per course and locale; a course without one returns null and the owner creates it.
 * Content Pack v2 long-form lessons use the course video playlist (Feature 038, ADR-0040).
 */
export const PLAYLISTS = {
  teasers: TEASER_PLAYLIST,
  podcast: { en: 'PLLdTwYdZvUFc', ur: 'PLH7WvExVOw8U' },
  video: { 'efmp-301': { en: 'PLBPGR4jAnhh4', ur: 'PLZVdgN09a2qs' } },
};
/** The playlist for a media kind, course and locale, or null when none is mapped yet. */
export function playlistFor(kind, course, locale = 'en') {
  if (kind === 'video.teaser') return PLAYLISTS.teasers;
  if (kind === 'audio.brief' || kind === 'audio.deeper') return PLAYLISTS.podcast[locale] ?? null;
  if (['video.overview', 'video.longform', 'video.short'].includes(kind)) return PLAYLISTS.video[course]?.[locale] ?? null;
  return null;
}
/** House colours used on end cards, overlays and thumbnails. */
export const BRAND = { teal: '#123e43', amber: '#e5a333', paper: '#f8f5ef', pale: '#a6dfdc' };
/** The address as the overlays spell it. teaser@4 keeps it off the spoken lines (D-2026-0107). */
export const HOST = 'textbook.com.pk';
/**
 * The brand mark exactly as the logo kit draws it: the group's attributes and inner markup on the
 * kit's 128 grid, so a caller only adds its own translate/scale and the mark never drifts from the site.
 */
export function brandMark() {
  const file = fileURLToPath(new URL('../../static/img/kit/icon-color.svg', import.meta.url));
  const g = /<g([^>]*)>([\s\S]*?)<\/g>/.exec(readFileSync(file, 'utf8'));
  if (!g) throw new Error(`${file} has no brand mark group`);
  return { attrs: g[1].trim(), inner: g[2], size: 128 };
}
/** Long dashes are banned in authored text (Constitution Art. III.9). */
export const LONG_DASH = /[—―⸺⸻]/;
/** Replace long dashes with a spaced hyphen, drop angle brackets and collapse whitespace. */
export const clean = (s) => String(s).replace(/[—―⸺⸻]/g, ' - ').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
