#!/usr/bin/env bash
# One-time setup of TradeQuest on an Oracle Cloud Always Free Ubuntu 24.04 VM (arm64 or x86_64).
# Read this file before running it. Run on the VM as:
#   sudo bash setup.sh --hostname <your-hostname> --commit <commit-id>
# --hostname  the public name testers will open, for example 203-0-113-5.sslip.io (see docs/DEPLOY_ORACLE.md)
# --commit    a commit you have confirmed is green in GitHub Actions (never "whatever the branch has now")
# Safe to run again: each step checks what is already there. It never deletes the database or backups.
set -euo pipefail

HOSTNAME_ARG="" COMMIT="" REPO="https://github.com/wilrog17/tradequest.git"
while [ $# -gt 0 ]; do
  case "$1" in
    --hostname) HOSTNAME_ARG="$2"; shift 2 ;;
    --commit) COMMIT="$2"; shift 2 ;;
    *) echo "Unknown option: $1" >&2; exit 2 ;;
  esac
done
[ "$(id -u)" -eq 0 ] || { echo "Run with sudo." >&2; exit 1; }
[ -n "$HOSTNAME_ARG" ] && [ -n "$COMMIT" ] || { echo "Usage: sudo bash setup.sh --hostname <name> --commit <commit-id>" >&2; exit 2; }
[[ "$HOSTNAME_ARG" =~ ^[A-Za-z0-9.-]+$ ]] || { echo "Hostname may contain only letters, digits, dots and dashes." >&2; exit 2; }
[[ "$COMMIT" =~ ^[0-9a-f]{7,40}$ ]] || { echo "Commit must be a commit id (hex)." >&2; exit 2; }

echo "== 1/8 System packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get install -y -q git curl ca-certificates xz-utils caddy iptables-persistent

echo "== 2/8 Firewall on the VM (Oracle's Ubuntu images reject ports 80/443 until allowed)"
for port in 80 443; do
  if ! iptables -C INPUT -p tcp -m state --state NEW --dport "$port" -j ACCEPT 2>/dev/null; then
    reject=$(iptables -L INPUT --line-numbers -n | awk '$2=="REJECT"{print $1; exit}')
    if [ -n "$reject" ]; then iptables -I INPUT "$reject" -p tcp -m state --state NEW --dport "$port" -j ACCEPT
    else iptables -A INPUT -p tcp -m state --state NEW --dport "$port" -j ACCEPT; fi
  fi
done
netfilter-persistent save

echo "== 3/8 Node.js 22 (official build, checksum verified)"
case "$(uname -m)" in aarch64) NARCH=arm64 ;; x86_64) NARCH=x64 ;; *) echo "Unsupported CPU $(uname -m)" >&2; exit 1 ;; esac
if ! /usr/local/bin/node -e 'process.exit(+process.versions.node.split(".")[0]===22 && +process.versions.node.split(".")[1]>=13 ? 0 : 1)' 2>/dev/null; then
  tmp=$(mktemp -d)
  curl -fsSL https://nodejs.org/dist/latest-v22.x/SHASUMS256.txt -o "$tmp/SHASUMS256.txt"
  file=$(grep -o "node-v22\.[0-9.]*-linux-$NARCH\.tar\.xz" "$tmp/SHASUMS256.txt" | head -1)
  [ -n "$file" ] || { echo "Could not find a Node 22 build for $NARCH" >&2; exit 1; }
  curl -fsSL "https://nodejs.org/dist/latest-v22.x/$file" -o "$tmp/$file"
  (cd "$tmp" && grep " $file\$" SHASUMS256.txt | sha256sum -c -)
  rm -rf /opt/node && mkdir -p /opt/node && tar -xJf "$tmp/$file" -C /opt/node --strip-components=1
  ln -sf /opt/node/bin/node /usr/local/bin/node; ln -sf /opt/node/bin/npm /usr/local/bin/npm
  rm -rf "$tmp"
fi
node --version

echo "== 4/8 App user and folders"
id tradequest >/dev/null 2>&1 || useradd --system --home-dir /var/lib/tradequest --shell /usr/sbin/nologin tradequest
install -d -o tradequest -g tradequest -m 700 /var/lib/tradequest /var/lib/tradequest/backups
install -d -o root -g root -m 755 /etc/tradequest

echo "== 5/8 Code at commit $COMMIT"
[ -d /opt/tradequest/.git ] || git clone --quiet "$REPO" /opt/tradequest
git -C /opt/tradequest fetch --quiet origin '+refs/heads/*:refs/remotes/origin/*'
git -C /opt/tradequest cat-file -e "$COMMIT^{commit}" || { echo "Commit $COMMIT not found in the repository." >&2; exit 1; }
git -C /opt/tradequest checkout --quiet --detach "$COMMIT"
(cd /opt/tradequest && npm ci --omit=dev --ignore-scripts --no-audit --no-fund --loglevel=error)

echo "== 6/8 Settings (/etc/tradequest/env, readable by root only)"
if [ ! -f /etc/tradequest/env ]; then
  token=$(head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n')
  umask 077
  cat > /etc/tradequest/env <<ENV
NODE_ENV=production
HOST=127.0.0.1
PORT=3000
TRUST_PROXY=1
APP_URL=https://$HOSTNAME_ARG
DB_FILE=/var/lib/tradequest/tradequest.db
BACKUP_DIR=/var/lib/tradequest/backups
MARKET_PROVIDER=sim
# Secret: copy it to your password manager, then you can open https://$HOSTNAME_ARG/admin
ADMIN_TOKEN=$token
# Optional off-machine backups: an Object Storage pre-authenticated request URL for a bucket (ends in /o/). Secret.
BACKUP_UPLOAD_URL=
ENV
  echo "Created /etc/tradequest/env with a new ADMIN_TOKEN."
else
  echo "Kept the existing /etc/tradequest/env."
fi
chmod 600 /etc/tradequest/env

echo "== 7/8 Services"
install -m 644 /opt/tradequest/deploy/oracle/tradequest.service /etc/systemd/system/tradequest.service
install -m 644 /opt/tradequest/deploy/oracle/tradequest-backup.service /etc/systemd/system/tradequest-backup.service
install -m 644 /opt/tradequest/deploy/oracle/tradequest-backup.timer /etc/systemd/system/tradequest-backup.timer
sed "s/TQ_HOSTNAME/$HOSTNAME_ARG/" /opt/tradequest/deploy/oracle/Caddyfile > /etc/caddy/Caddyfile
systemctl daemon-reload
systemctl enable --now tradequest.service tradequest-backup.timer
systemctl restart tradequest.service
systemctl reload caddy || systemctl restart caddy

echo "== 8/8 Checks"
for _ in $(seq 1 20); do curl -fsS http://127.0.0.1:3000/health >/dev/null 2>&1 && break; sleep 1; done
curl -fsS http://127.0.0.1:3000/health && echo "  app answers on 127.0.0.1:3000"
echo
echo "Next: open https://$HOSTNAME_ARG (the first visit can take a minute while Caddy gets the certificate)."
echo "Admin token: sudo grep ADMIN_TOKEN /etc/tradequest/env"
echo "Logs: journalctl -u tradequest -f    |    Backups: ls /var/lib/tradequest/backups"
