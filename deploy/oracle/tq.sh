#!/usr/bin/env bash
# Owner tools on the VM, run as the app user with the server's settings.
#   sudo bash /opt/tradequest/deploy/oracle/tq.sh admin mark-test <email>     (also: reset-link, unmark-test, stats)
#   sudo bash /opt/tradequest/deploy/oracle/tq.sh backup
#   sudo bash /opt/tradequest/deploy/oracle/tq.sh restore /var/lib/tradequest/backups/tradequest-<time>.db
# restore stops the app, restores (keeping the current files aside; see tools/restore.js), then starts it again.
set -euo pipefail
[ "$(id -u)" -eq 0 ] || { echo "Run with sudo." >&2; exit 1; }
set -a; # shellcheck disable=SC1091
. /etc/tradequest/env; set +a
cd /opt/tradequest
as_app() { runuser -u tradequest -- env DB_FILE="$DB_FILE" BACKUP_DIR="$BACKUP_DIR" APP_URL="$APP_URL" NODE_ENV="$NODE_ENV" /usr/local/bin/node "$@"; }
case "${1:-}" in
  admin) shift; as_app tools/admin.js "$@" ;;
  backup) systemctl start tradequest-backup.service; journalctl -u tradequest-backup.service -n 4 --no-pager -o cat ;;
  restore)
    [ -f "${2:-}" ] || { echo "Usage: tq.sh restore <backup file>" >&2; exit 2; }
    systemctl stop tradequest.service
    if as_app tools/restore.js "$2"; then echo "Restored."; else echo "Restore failed; the database was not changed." >&2; fi
    systemctl start tradequest.service
    for _ in $(seq 1 20); do curl -fsS http://127.0.0.1:3000/health >/dev/null 2>&1 && break; sleep 1; done
    curl -fsS http://127.0.0.1:3000/health && echo "  app is back up" ;;
  *) echo "Usage: sudo bash tq.sh admin <command> | backup | restore <file>" >&2; exit 2 ;;
esac
