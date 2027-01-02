#!/usr/bin/env bash
# One crew heartbeat: sync the control checkout with main, plan, tick, refresh the board.
# Cron runs this every 15 minutes, so the crew keeps moving when no lead session is open.
# flock -n: if the previous tick (or a lead running it by hand) is still going, skip this one.
set -euo pipefail
cd "$(dirname "$0")/../.."
STATE="${CREW_STATE_DIR:-$HOME/.crew/mega-book}"
mkdir -p "$STATE"
exec 9>"$STATE/tick.lock"
flock -n 9 || { echo "tick already running"; exit 0; }
export PATH="$HOME/.local/bin:$HOME/.nvm/versions/node/v22.22.1/bin:$PATH"
git fetch -q origin
# plan regenerates static/content-status.json here; on a checkout that still tracks it, drop it so the
# merge cannot abort. Since b1b4ee90 it is untracked, so checkout fails and must not kill the tick (set -e).
git checkout -q -- static/content-status.json 2>/dev/null || true
git merge -q --ff-only origin/main 2>/dev/null || git merge -q --no-edit origin/main
# Keep the owner's own checkout's main level with origin too (fast-forward only, never fails the tick).
bash scripts/crew/sync-owner-checkout.sh || true
node scripts/crew/crew.mjs plan
node scripts/crew/crew.mjs tick
node scripts/crew/crew.mjs status > /dev/null
# Cross-posting queue (owner, 2026-12-12, D-2026-0111): list new public videos for the owner, then post
# at most one approved video to one platform, at least 5 h after that platform's last post (paced).
timeout 120 node scripts/social/crossposts.mjs sync || true
timeout 1500 node scripts/social/crossposts.mjs run || true
# NotebookLM logins: checked once a day from 14:00 PKT (before media hours), refreshed from davinci
# when expired; a failing profile keeps its notebook lane idle and tells the owner. Never fails the tick.
timeout 600 node scripts/media/nlm-health.mjs --if-due || echo "nlm-health failed"
# Preflight once a day from 14:45 PKT, before media hours (Feature 040, #1093): failures go to the owner.
timeout 300 node scripts/crew/doctor.mjs --if-due || echo "crew doctor failed"
# One Facebook group post is filled in from 15:30 and one from 20:00 PKT (D-2026-0125). The owner presses Post; the
# script has no code that sends. `crew stop social` holds it.
timeout 900 node scripts/social/fb-groups.mjs due || echo "group post failed"
# Analytics reports (Feature 042, FR-09): at most one a tick, and only when one is due. Figures stay under ~/.cache.
timeout 300 node scripts/ops/reports.mjs --if-due || echo "reports failed"
# Course playlists (owner, 2026-12-12): add a few channel videos to their course playlist each hour.
# Paced as youtube.update, so it does nothing outside media hours or over the caps.
# Hourly only (the first tick of each hour), because listing the channel costs API quota.
if [ "$(date +%M)" -lt 15 ]; then timeout 300 node scripts/media/playlists.mjs backfill --max 3 || true; fi
# Owner G3 decisions from the sign-off desk become one PR (ADR-0032). The service key lives only in
# $STATE/signoff.env and only this subshell sees it, so crew workers never inherit it. A failed sync
# must not fail the tick.
if [ -f "$STATE/signoff.env" ]; then
  ( set -a; . "$STATE/signoff.env"; set +a; node scripts/crew/signoff-sync.mjs ) || echo "signoff-sync failed"
  # Owner decisions from the Decisions page (Feature 035): apply queued ones through `crew.mjs cmd`
  # (this script still holds tick.lock, hence --in-tick) and push what waits on the owner.
  ( set -a; . "$STATE/signoff.env"; set +a; node scripts/crew/decisions-sync.mjs --in-tick ) || echo "decisions-sync failed"
fi
# Small private copies of a finished content pack for the owner's final check on the Decisions page (Feature 042).
# In the background with its own lock, because making a copy takes minutes and the tick must not wait for it. It needs
# the same key as the sync above, and only this subshell sees it.
( exec 9>&-; if [ -f "$STATE/signoff.env" ]; then set -a; . "$STATE/signoff.env"; set +a; fi
  flock -n "$STATE/pack-preview.lock" timeout 2400 node scripts/media/pack/preview.mjs next >> "$STATE/pack-preview.log" 2>&1 ) &
# The owner's daily message, once a day from 09:00 PKT on WhatsApp and Discord (Feature 042). After the sync, so
# it counts what the Decisions page shows.
timeout 400 node scripts/crew/daily.mjs --if-due || echo "daily message failed"
