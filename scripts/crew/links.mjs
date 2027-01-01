// One place for where the owner decides, so every chat prompt points to the same page.
export const DECISIONS_URL = 'https://textbook.com.pk/app/admin/decisions';

/** Appended to a chat line that lists what waits on the owner; the typed commands keep working. */
export const decideHint = (line) => (line && line !== 'nothing' ? `${line} (decide on the Decisions page: ${DECISIONS_URL})` : line);
export const SITE_ADMIN = 'https://textbook.com.pk/app/admin';
