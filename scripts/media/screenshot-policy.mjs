// teaser@5 (D-2026-0113): which pages a Short may show in a circle-layout shot. Pure, so QG0 and the
// screenshot tool apply the same rule. textbook.com.pk only; any other host needs a `source_note`
// on the shot (shown on screen) and the owner's script approval.
export const OWN_HOSTS = ['textbook.com.pk', 'www.textbook.com.pk'];
const PRIVATE_PATHS = /^\/(?:ur\/)?(?:admin|account|login|signin|sign-in|signup|auth|profile|dashboard|studio|api|teacher|reviewer)(?:\/|$)/i;

/** Problems with a `show` object (empty when allowed). */
export function showProblems(show) {
  if (!show?.url) return ['show.url is missing'];
  let u;
  try { u = new URL(show.url); } catch { return [`show.url is not a URL: ${show.url}`]; }
  const f = [];
  if (u.protocol !== 'https:') f.push('show.url must be https');
  if (u.username || u.password) f.push('show.url must not carry credentials');
  if (!OWN_HOSTS.includes(u.hostname)) {
    if (!show.source_note) f.push(`${u.hostname} is not textbook.com.pk: add a source_note naming the source (the owner approves it with the script)`);
  } else if (PRIVATE_PATHS.test(u.pathname)) f.push(`${u.pathname} is a signed-in or admin page and may not be shown`);
  if (show.selector && /[<>]|javascript:/i.test(show.selector)) f.push('show.selector looks unsafe');
  return f;
}
