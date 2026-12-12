#!/usr/bin/env bash
# Writes a consistent copy of the database (SQLite VACUUM INTO) to BACKUP_DIR, keeping the newest 14.
# If BACKUP_UPLOAD_URL is set (an Oracle Object Storage pre-authenticated request URL for a bucket, ending in /o/),
# the new copy is also uploaded there, so a backup survives losing the VM.
set -euo pipefail
cd /opt/tradequest
out=$(/usr/local/bin/node tools/backup.js | sed -n 's/^Backup written: //p')
[ -n "$out" ] && [ -f "$out" ] || { echo "Backup failed: no file written" >&2; exit 1; }
echo "Backup written: $out"
if [ -n "${BACKUP_UPLOAD_URL:-}" ]; then
  curl -fsS --retry 3 --upload-file "$out" "${BACKUP_UPLOAD_URL%/}/$(basename "$out")"
  echo "Uploaded off-machine: $(basename "$out")"
else
  echo "Note: BACKUP_UPLOAD_URL is not set, so this backup is only on this VM."
fi
