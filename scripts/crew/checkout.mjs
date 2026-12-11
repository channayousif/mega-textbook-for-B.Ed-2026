// Stale owner checkout (Feature 040, FR-013, #1105). Board-direct sessions start in the owner's own
// checkout, and they load AGENTS.md and the skills from whatever is checked out there. A checkout far
// behind main runs on old rules and old skills without noticing (the case study's "drift"). This only
// reads: it never switches, pulls or stashes anything in the owner's checkout.
import { spawnSync } from 'node:child_process';
import { homedir } from 'node:os';
import { join } from 'node:path';

export const OWNER_CHECKOUT = () => process.env.CREW_OWNER_CHECKOUT || join(homedir(), 'mega_book_for_B.Ed');
export const BEHIND_WARN = 50;
const RULE_PATHS = ['AGENTS.md', 'CLAUDE.md', '.claude/skills', '.claude/agents'];

const git = (dir, args) => {
  const r = spawnSync('git', ['-C', dir, ...args], { encoding: 'utf8', timeout: 20000 });
  return r.status === 0 ? r.stdout.trim() : null;
};

/**
 * How far the owner checkout's HEAD is behind main. Counted in `root` (the crew's own clone, fetched
 * every tick) when it has the owner's commit, else in the owner checkout against its own origin/main.
 * Returns null when the checkout is missing.
 */
export function checkoutFacts(dir = OWNER_CHECKOUT(), root = process.cwd()) {
  const head = git(dir, ['rev-parse', 'HEAD']);
  if (!head) return null;
  const branch = git(dir, ['rev-parse', '--abbrev-ref', 'HEAD']) ?? '?';
  const count = (repo, extra = []) => { const n = git(repo, ['rev-list', '--count', `${head}..origin/main`, ...extra]); return n === null ? null : Number(n); };
  let repo = root;
  let behind = count(root);
  if (behind === null) { repo = dir; behind = count(dir); }
  if (behind === null) return { branch, behind: null, rules: null };
  return { branch, behind, rules: count(repo, ['--', ...RULE_PATHS]) };
}

/** One warning line, or null when the checkout is close enough to main (or unknown). */
export function checkoutLine(f, limit = BEHIND_WARN) {
  if (!f || f.behind === null || f.behind < limit) return null;
  const rules = f.rules ? `, ${f.rules} of them change AGENTS.md or the skills` : '';
  return `owner checkout is on ${f.branch}, ${f.behind} commit(s) behind main${rules}: sessions started there use old rules and skills`;
}

export const CHECKOUT_FIX = 'in that checkout, commit or stash your work, then git switch main && git pull --ff-only (or start sessions in a fresh worktree of main)';
