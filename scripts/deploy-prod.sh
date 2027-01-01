#!/usr/bin/env bash
#
# Pull-based production deployer for textbook.com.pk (this machine).
#
# Runs from cron every 5 minutes: takes the newest commit on main, newer than the
# live one, whose ci.yml run succeeded (build + e2e jobs both green), builds it in
# the dedicated deploy clone and rsync into the HestiaCP docroot that nginx/
# Apache actually serve. Deliberately pull-based (no inbound SSH, no repo
# secrets, no self-hosted runner service) — the deploy host polls GitHub,
# GitHub never reaches into the host.
#
# The deploy clone (~/deploy/mega_book) is NOT the development working tree:
# dev/test builds clobber the dev repo's build/ constantly (observed in
# practice), and deploying from it would ship uncommitted work. Only what
# landed on origin/main — and passed CI — ever reaches the docroot.
#
# Requirements on the host (already true at install time):
# - gh CLI authenticated as the repo owner (~/.config/gh)
# - git https credentials able to fetch the private repo non-interactively
# - ~/deploy/mega_book/.env.local with DOCUSAURUS_SUPABASE_URL and
#   DOCUSAURUS_SUPABASE_ANON_KEY only (build-time, client-side values;
#   the service-role key must never be present — the build doesn't need it)
#
# All logic lives inside main(), invoked on the last line — combined with
# git updating files by rename (new inode), a `git reset --hard` that
# replaces this very script mid-run cannot corrupt the executing copy.

set -euo pipefail

OWNER_REPO="channayousif/mega-textbook-for-B.Ed-2026"
REPO="/home/a2ahs/deploy/mega_book"
DOCROOT="/home/a2ahs/web/textbook.com.pk/public_html"
STATE="/home/a2ahs/deploy/deployed-sha"
LOG="/home/a2ahs/deploy/deploy.log"
LOCK="/home/a2ahs/deploy/deploy.lock"

log() { printf '%s %s\n' "$(date -u +'%Y-%m-%dT%H:%M:%SZ')" "$*" >>"$LOG"; }

# pick_target <live sha>: prints the newest commit on main that is newer than the live one
# and whose latest ci.yml run succeeded, or nothing. Before 2027-01-01 only the tip of main
# was considered, so each merge restarted the wait and a green version could stay unshipped
# for hours. Same function in ~/bin/deploy-via-davinci.sh: change both.
# Never goes back: only commits after the live one count. When the live one is not on main
# (first run, rewritten history), only the tip is considered, as before.
pick_target() {
  local live=$1 candidates green sha
  if git -C "$REPO" merge-base --is-ancestor "$live" origin/main 2>/dev/null; then
    candidates=$(git -C "$REPO" rev-list --first-parent "$live..origin/main")
  else
    candidates=$(git -C "$REPO" rev-parse origin/main)
  fi
  [ -n "$candidates" ] || return 0
  # Queried by workflow file, not check-run name, because the Pages fallback workflow also
  # has a job named `build` that would collide. A failed query means: hold.
  green=$(gh api "repos/$OWNER_REPO/actions/workflows/ci.yml/runs?branch=main&per_page=100" \
    --jq '.workflow_runs | group_by(.head_sha) | map(max_by(.run_number)) | .[]
      | select(.status == "completed" and .conclusion == "success") | .head_sha' 2>/dev/null) || return 0
  for sha in $candidates; do
    if grep -qxF "$sha" <<<"$green"; then echo "$sha"; return 0; fi
  done
}

main() {
  # Single-flight: a build takes minutes; overlapping cron ticks must no-op.
  exec 9>"$LOCK"
  flock -n 9 || exit 0

  # Keep the log from growing unbounded.
  if [ -f "$LOG" ] && [ "$(stat -c%s "$LOG")" -gt 1048576 ]; then
    tail -n 200 "$LOG" >"$LOG.tmp" && mv "$LOG.tmp" "$LOG"
  fi

  # cron's PATH has no node/npm — resolve them the way a login shell would.
  export NVM_DIR="$HOME/.nvm"
  # shellcheck disable=SC1091
  [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"

  git -C "$REPO" fetch --quiet origin main
  local target current tip
  tip=$(git -C "$REPO" rev-parse origin/main)
  current=$(cat "$STATE" 2>/dev/null || echo none)
  [ "$tip" = "$current" ] && exit 0

  target=$(pick_target "$current")
  if [ -z "$target" ]; then
    log "holding $tip: no version newer than ${current:0:9} has passed ci.yml yet"
    exit 0
  fi

  log "deploying $target (was $current)"
  git -C "$REPO" reset --hard --quiet "$target"

  cd "$REPO"
  if [ ! -f .env.local ]; then
    log "ABORT: $REPO/.env.local missing (build-time Supabase URL/anon key)"
    exit 1
  fi
  # Shared with dev sessions (AGENTS.md "Host resource limits"): take one of the
  # two heavy-job slots so no more than two builds stack and exhaust the host's RAM.
  scripts/heavy.sh npm ci --no-audit --no-fund >>"$LOG" 2>&1
  scripts/heavy.sh npm run build >>"$LOG" 2>&1

  # Sanity: never rsync a broken/partial build over the live site.
  for f in build/index.html build/ur/index.html build/app/classes/index.html; do
    if [ ! -f "$f" ]; then
      log "ABORT: build output missing $f — docroot left untouched"
      exit 1
    fi
  done

  # Zero-downtime swap (2026-11-23, as in ~/bin/deploy-via-davinci.sh): new hashed assets first,
  # old ones kept so pages mid-swap and open tabs still load; pages switch together at the end;
  # assets unused for 7 days are pruned. A plain --delete showed visitors "did not load properly".
  rsync -a build/assets/ "$DOCROOT"/assets/
  rsync -a --delay-updates --delete-after --exclude='/assets/' build/ "$DOCROOT"/
  find "$DOCROOT"/assets -type f -mtime +7 -delete 2>/dev/null || true
  echo "$target" >"$STATE"
  log "deployed $target OK"
}

main "$@"
exit $?
