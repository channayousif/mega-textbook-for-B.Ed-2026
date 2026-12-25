#!/usr/bin/env node
/**
 * Read-only stocktake of the repository's agent instructions: which skills are used, how large they
 * are, and which files or npm scripts they name that do not exist. It also counts connector (MCP)
 * calls, so an unused connector can be switched off. It changes nothing; the owner decides removals.
 *
 *   node scripts/ops/skill-stocktake.mjs                 last 30 days
 *   node scripts/ops/skill-stocktake.mjs --days 90 --json
 *   node scripts/ops/skill-stocktake.mjs --check         broken references only; exit 1 if any are new
 *
 * Use is counted from local transcripts (~/.claude and ~/.claude-crew). Those belong to the owner:
 * keep the use figures out of commits and PRs. "0" means no trace on this machine, not "useless".
 */
import { execFileSync } from 'node:child_process';
import { createReadStream, existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, posix } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const INSTRUCTIONS = ['AGENTS.md', '.claude/skills', '.claude/agents', 'video-studio/.claude'];
// Known and waiting for the owner's decision: this pipeline's commands were specified but never built
// (video-studio/CLAUDE.md, "Commands"). Counted, but not a failure. Remove once it is built or retired.
const UNBUILT = 'video-studio/.claude/';
const FILE_REF = /`([\w.@-]+(?:\/[\w.@-]+)+\.(?:mjs|js|ts|tsx|md|json|sh|sql|csv|yml|yaml|css))`/g;
const NPM_REF = /npm run (?:-s |--silent )?([\w:-]+)/g;

/** Repository paths a document names in backticks, without templates such as unit-NN. */
export const fileRefs = (text) =>
  [...new Set([...text.matchAll(FILE_REF)].map((m) => m[1]))].filter((p) => !/NN|XXX|YYYY/.test(p));

/** npm scripts a document tells the reader to run. */
export const npmRefs = (text) =>
  [...new Set([...text.matchAll(NPM_REF)].map((m) => m[1]))].filter((s) => !s.endsWith(':'));

/** True when `ref`, named inside `doc`, is a tracked file: from the root, beside the doc, or as a path ending. */
export function resolves(ref, doc, tracked) {
  if (tracked.has(ref) || tracked.has(posix.normalize(posix.join(posix.dirname(doc), ref)))) return true;
  for (const t of tracked) if (t.endsWith(`/${ref}`)) return true;
  return false;
}

/** Skill and connector uses in one transcript line. Only tool calls count, not mentions in text. */
export function usesIn(entry) {
  const out = { skills: [], servers: [] };
  const content = entry?.message?.content;
  if (entry?.type !== 'assistant' || !Array.isArray(content)) return out;
  for (const b of content) {
    if (b?.type !== 'tool_use') continue;
    if (b.name === 'Skill' && b.input?.skill) out.skills.push(b.input.skill);
    else if (b.name?.startsWith('mcp__')) out.servers.push(b.name.split('__')[1]);
    else {
      const hits = JSON.stringify(b.input ?? {}).matchAll(/skills\/([\w-]+)\/(?:SKILL|references)/g);
      out.skills.push(...new Set([...hits].map((m) => m[1])));
    }
  }
  return out;
}

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 });
const isIgnored = (path) => {
  try { execFileSync('git', ['check-ignore', '-q', '--no-index', path], { stdio: 'ignore' }); return true; } catch { return false; }
};
const npmScripts = (file) => Object.keys(JSON.parse(readFileSync(file, 'utf8')).scripts ?? {});

function brokenReferences() {
  const tracked = new Set(git('ls-files').split('\n').filter(Boolean));
  const root = npmScripts('package.json');
  const studio = npmScripts('video-studio/package.json');
  const docs = [...tracked].filter((f) => f.endsWith('.md') && INSTRUCTIONS.some((i) => f === i || f.startsWith(`${i}/`)));
  const broken = [];
  for (const doc of docs) {
    const text = readFileSync(doc, 'utf8');
    for (const ref of fileRefs(text)) if (!resolves(ref, doc, tracked) && !isIgnored(ref)) broken.push({ doc, ref });
    const known = new Set(doc.startsWith('video-studio/') ? [...root, ...studio] : root);
    for (const s of npmRefs(text)) if (!known.has(s)) broken.push({ doc, ref: `npm run ${s}` });
  }
  return broken;
}

function transcripts(dir, since) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && e.name.endsWith('.jsonl'))
    .map((e) => join(e.parentPath, e.name))
    .filter((f) => statSync(f).mtimeMs >= since);
}

async function countUse(days) {
  const since = Date.now() - days * 864e5;
  const skills = {}; const servers = {}; const seen = new Set();
  for (const home of ['.claude', '.claude-crew']) {
    for (const file of transcripts(join(homedir(), home, 'projects'), since)) {
      for await (const line of createInterface({ input: createReadStream(file), crlfDelay: Infinity })) {
        if (!line.includes('"tool_use"')) continue;
        let e; try { e = JSON.parse(line); } catch { continue; }
        if (Date.parse(e.timestamp) < since || seen.has(e.uuid)) continue;
        if (e.uuid) seen.add(e.uuid);
        const u = usesIn(e);
        for (const s of u.skills) skills[s] = (skills[s] ?? 0) + 1;
        for (const s of u.servers) servers[s] = (servers[s] ?? 0) + 1;
      }
    }
  }
  return { skills, servers };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  process.chdir(git('rev-parse', '--show-toplevel').trim());
  const broken = brokenReferences();
  if (args.includes('--check')) {
    const fresh = broken.filter((b) => !b.doc.startsWith(UNBUILT));
    for (const b of fresh) console.log(`${b.doc}: ${b.ref} does not exist`);
    console.log(`${fresh.length} broken reference(s); ${broken.length - fresh.length} known in the unbuilt video-studio pipeline`);
    process.exit(fresh.length ? 1 : 0);
  }
  const days = args.includes('--days') ? Number(args[args.indexOf('--days') + 1]) : 30;
  if (!(days > 0)) { console.error('--days needs a positive number'); process.exit(2); }
  const use = await countUse(days);
  const skills = git('ls-files', '.claude/skills/*/SKILL.md', 'video-studio/.claude/skills/*/SKILL.md').split('\n').filter(Boolean)
    .map((file) => { const name = file.split('/').at(-2); return { name, file, bytes: statSync(file).size, uses: use.skills[name] ?? 0 }; })
    .sort((a, b) => a.uses - b.uses);
  if (args.includes('--json')) { console.log(JSON.stringify({ days, skills, connectors: use.servers, broken }, null, 1)); process.exit(0); }
  console.log(`Skills, least used first (last ${days} days, this machine)`);
  for (const s of skills) console.log(`  ${s.name.padEnd(24)} ${String(s.uses).padStart(5)} uses ${(s.bytes / 1024).toFixed(1).padStart(6)} KB`);
  console.log('\nConnector calls (a connector that is on but not listed here had none)');
  for (const [k, n] of Object.entries(use.servers).sort((a, b) => b[1] - a[1])) console.log(`  ${k.padEnd(34)} ${String(n).padStart(5)}`);
  console.log(`\nBroken references: ${broken.length}`);
  for (const b of broken) console.log(`  ${b.doc}: ${b.ref}`);
}
