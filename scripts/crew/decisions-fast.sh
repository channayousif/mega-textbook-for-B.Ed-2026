#!/usr/bin/env bash
# Owner decisions between ticks (owner, 2026-12-10): applies what the owner decided on the console
# (/app/admin/decisions, /app/admin/content-packs) within minutes instead of at the next 15-minute tick.
# Cron runs it every 3 minutes. It only applies decisions and refreshes owner_queue; planning and
# launching stay with tick.sh. Skips while a tick (or a lead) holds tick.lock. Never touches main.
set -uo pipefail
cd "$(dirname "$0")/../.."
STATE="${CREW_STATE_DIR:-$HOME/.crew/mega-book}"
[ -f "$STATE/signoff.env" ] || exit 0
exec 9>"$STATE/tick.lock"
flock -n 9 || exit 0
export PATH="$HOME/.local/bin:$HOME/.nvm/versions/node/v22.22.1/bin:$PATH"
# Same key-only subshell as tick.sh: crew workers never inherit the service key.
# Only the sync's exit status counts; the filter below finds nothing on a quiet run, which is fine.
out=$( set -a; . "$STATE/signoff.env"; set +a; node scripts/crew/decisions-sync.mjs --in-tick 2>&1 ) || echo "decisions-fast failed"
printf '%s\n' "$out" | grep -vE 'MODULE_TYPELESS|eliminate this warning|Reparsing as ES module|trace-warnings|item\(s\) waiting on the owner$|^\(Use `node' || true
