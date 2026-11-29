// One driver per davinci Chrome at a time (Feature 038, D-2026-0105). Meta AI and Gemini share profile 1
// (CDP 18802), and a background tab is not laid out, so two producers on one Chrome would break each
// other. Lock file per CDP port, holding the owner's pid; a dead owner's lock is taken over.
import { execFileSync } from 'node:child_process';
import { closeSync, openSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';

export function chromeLock(cdpUrl, { waitMs = 15 * 60e3 } = {}) {
  const file = `/tmp/mega-book-cdp-${new URL(cdpUrl).port}.lock`;
  const t0 = Date.now();
  for (;;) {
    try { const fd = openSync(file, 'wx'); writeFileSync(fd, String(process.pid)); closeSync(fd); return () => { try { unlinkSync(file); } catch { /* gone */ } }; }
    catch {
      let owner = 0; try { owner = Number(readFileSync(file, 'utf8')); } catch { /* raced */ }
      let alive = false; try { alive = owner > 0 && process.kill(owner, 0); } catch { alive = false; }
      if (!alive) { try { unlinkSync(file); } catch { /* raced */ } continue; }
      if (Date.now() - t0 > waitMs) throw new Error(`Chrome at ${cdpUrl} busy (pid ${owner}) for ${Math.round(waitMs / 60e3)} min`);
      execFileSync('sleep', ['5']);
    }
  }
}

