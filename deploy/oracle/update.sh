#!/usr/bin/env bash
# Update (or roll back) TradeQuest on the VM to a given commit:
#   sudo bash /opt/tradequest/deploy/oracle/update.sh <commit-id>
# Use only a commit that is green in GitHub Actions. To roll back, run it again with the previous commit id,
# which this script prints. Schema changes are additive, so older code runs against a newer database.
set -euo pipefail
COMMIT="${1:-}"
[ "$(id -u)" -eq 0 ] || { echo "Run with sudo." >&2; exit 1; }
[[ "$COMMIT" =~ ^[0-9a-f]{7,40}$ ]] || { echo "Usage: sudo bash update.sh <commit-id>" >&2; exit 2; }
cd /opt/tradequest
git fetch --quiet origin '+refs/heads/*:refs/remotes/origin/*'
git cat-file -e "$COMMIT^{commit}" || { echo "Commit $COMMIT not found." >&2; exit 1; }
prev=$(git rev-parse --short HEAD)

echo "== Backup before updating"
systemctl start tradequest-backup.service
journalctl -u tradequest-backup.service -n 3 --no-pager -o cat

echo "== $prev -> $COMMIT"
git checkout --quiet --detach "$COMMIT"
npm ci --omit=dev --ignore-scripts --no-audit --no-fund --loglevel=error
# Pick up changes to the service files shipped with the code.
install -m 644 deploy/oracle/tradequest.service deploy/oracle/tradequest-backup.service deploy/oracle/tradequest-backup.timer /etc/systemd/system/
systemctl daemon-reload
systemctl restart tradequest.service

for _ in $(seq 1 20); do curl -fsS http://127.0.0.1:3000/health >/dev/null 2>&1 && break; sleep 1; done
if curl -fsS http://127.0.0.1:3000/health >/dev/null 2>&1; then
  echo "Updated to $(git rev-parse --short HEAD). /health is OK."
  echo "If something is wrong, roll back with: sudo bash /opt/tradequest/deploy/oracle/update.sh $prev"
else
  echo "The app did not answer /health after the update. See: journalctl -u tradequest -n 50" >&2
  echo "Roll back with: sudo bash /opt/tradequest/deploy/oracle/update.sh $prev" >&2
  exit 1
fi
