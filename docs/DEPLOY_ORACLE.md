# Deploying the closed beta on Oracle Cloud (Always Free)

The owner chose Oracle Cloud's Always Free tier for the first, private closed beta (2026-12-12). This guide is the exact procedure. You do every step in the Oracle console and on the VM yourself. Claude never has access to your Oracle account or your SSH private key.

**Status:**
- The scripts in `deploy/oracle/` are written and were checked on Ubuntu 24.04:
  - shellcheck passes, and the systemd units pass `systemd-analyze verify`.
  - The Caddyfile validates with the same Caddy version (2.6.2) that Ubuntu 24.04 installs.
  - `backup.sh` was run for real, including the upload step against a local test server.
  - `tq.sh admin` was run as the app user.
  - The new `HOST=127.0.0.1` setting is covered by `production.test.js`.
- **They have not been run on a real Oracle VM yet.** Your first run is the first real test, so keep the terminal output if anything fails.

## Before you start: cost and risks (checked 2026-12-12; verify on Oracle's site)

- **Cost:** $0 while you stay within Always Free limits. Oracle asks for a card at signup for identity checks.
  - Set a **budget alert at $1**: Billing & Cost Management, then Budgets, then Create Budget. That way any charge is noticed immediately.
- **Size:** Oracle's docs give Ampere A1 Always Free as 2 OCPUs and 12 GB of memory in total. Community reports say instances above that were disabled in August 2026. This guide uses **1 OCPU / 6 GB**, well inside the limit.
- **Idle reclamation:** Oracle says it may reclaim Always Free instances that are idle for 7 days. Idle means CPU, network and, on A1, memory each under 20% (95th percentile).
  - A small beta will look idle by that measure. **Losing the VM would lose everything on it.** That's why step 8 (off-machine backups) is not optional.
  - Upgrading the account to Pay As You Go keeps Always Free resources free and is commonly reported to stop idle reclamation, **but this review couldn't confirm the reclamation part in Oracle's docs**. It also makes accidental paid usage possible. It's your decision.
- **Home region:** pick your account's home region carefully at signup. It can't be changed, and Always Free compute is commonly reported to be available only in the home region. If Ampere capacity is "out of capacity", try another availability domain, try later, or use the fallback shape in step 2.

Sources:
- [Oracle: Always Free Resources](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
- [Oracle: Free Tier FAQ](https://www.oracle.com/cloud/free/faq/)
- [Oracle: Limits by Service](https://docs.oracle.com/en-us/iaas/Content/General/service-limits/default.htm)
- [Oracle blog: enabling network traffic to Ubuntu images](https://blogs.oracle.com/developers/post/enabling-network-traffic-to-ubuntu-images-in-oracle-cloud-infrastructure)

## 1. Account

1. Sign up at oracle.com/cloud/free, choosing your home region.
2. Turn on multi-factor sign-in for the account. Anyone with this account can read every learner's data.
3. Create the $1 budget alert described above.

## 2. Create the VM

On **your own computer**, make an SSH key if you don't have one: `ssh-keygen -t ed25519`. The file ending in `.pub` is the public key. **Never share the other file.**

Then, in the Oracle console, go to Compute, then Instances, then Create instance:

| Setting | Value |
|---|---|
| Name | `tradequest-beta` |
| Image | Canonical **Ubuntu 24.04** |
| Shape | Ampere **VM.Standard.A1.Flex**, **1 OCPU, 6 GB** memory. Fallback if Ampere has no capacity: **VM.Standard.E2.1.Micro** (Always Free AMD; small, but enough for a closed beta) |
| Networking | Create a new virtual cloud network with a **public subnet**, and **assign a public IPv4 address** |
| SSH keys | Paste your public key (`.pub`) |
| Boot volume | Default size (Always Free includes 200 GB of block storage in total) |

Create it and note the **public IP address**, for example `203.0.113.5`.

## 3. Open ports 80 and 443 in Oracle's network

Go to Networking, then Virtual cloud networks, then your network, then the public subnet, then its Security List, then **Add Ingress Rules**. Add two rules:
- Source CIDR `0.0.0.0/0`, protocol TCP, destination port `80`.
- Source CIDR `0.0.0.0/0`, protocol TCP, destination port `443`.

Leave port 22 (SSH) as it is. **Don't open port 3000.** The app listens only inside the VM. `setup.sh` also opens 80 and 443 in the VM's own firewall, which Oracle's Ubuntu images need as a second step.

## 4. Choose the address testers will use

Without buying a domain, use **sslip.io**, a free service that turns an IP address into a hostname with no account. For IP `203.0.113.5` the hostname is:

    203-0-113-5.sslip.io

Caddy gets a free HTTPS certificate for it automatically. HTTPS is required: in production the app marks its sign-in cookie Secure, so sign-in can't work over plain HTTP.

**Caveat:** this hostname contains the IP. If the VM's public IP ever changes (for example if the instance is recreated), the address changes and testers need the new link. A **reserved public IP** avoids that. Whether a reserved IP is free on your account wasn't confirmed in this review: check its price in the console before creating one. If you later buy a domain, point an A record at the IP and re-run step 6 with that name.

## 5. Pick the commit to deploy

Deploy only a commit that is **green in GitHub Actions** on the branch `claude/markets-curriculum-milestone`:
1. Open the repository's Actions tab.
2. Find the latest run where both jobs ("Unit tests and curriculum" and "Browser tests") show a green tick.
3. Copy that run's commit id.

Don't deploy "whatever the branch has now": work is pushed to it often.

## 6. Install TradeQuest

From your computer:

    ssh ubuntu@203.0.113.5

On the VM (replace `<commit>` and the hostname):

    curl -fsSLO https://raw.githubusercontent.com/wilrog17/tradequest/<commit>/deploy/oracle/setup.sh
    less setup.sh          # read it first: it installs packages and changes the firewall
    sudo bash setup.sh --hostname 203-0-113-5.sslip.io --commit <commit>

What it does (each step is safe to run again):
1. Installs git, Caddy and firewall persistence from Ubuntu.
2. Opens 80 and 443 in the VM firewall.
3. Installs Node 22 from nodejs.org, checking its published checksum.
4. Creates a `tradequest` system user.
5. Puts the code in `/opt/tradequest` at your commit.
6. Writes the settings to `/etc/tradequest/env` (readable by root only) with a new random `ADMIN_TOKEN`.
7. Installs and starts:
   - `tradequest.service`: restarts on failure, the code is read-only to the app, and the app can write only `/var/lib/tradequest`.
   - a daily backup timer.
   - Caddy, as the HTTPS front door.

Settings written to `/etc/tradequest/env`:

| Variable | Value | Secret? |
|---|---|---|
| `NODE_ENV` | `production` | No |
| `HOST` | `127.0.0.1` (only Caddy can reach the app) | No |
| `PORT` | `3000` | No |
| `TRUST_PROXY` | `1` (Caddy passes the visitor's address and HTTPS) | No |
| `APP_URL` | `https://<your hostname>` | No |
| `DB_FILE` | `/var/lib/tradequest/tradequest.db` (outside the code folder) | No |
| `BACKUP_DIR` | `/var/lib/tradequest/backups` | No |
| `MARKET_PROVIDER` | `sim` | No |
| `ADMIN_TOKEN` | random, 64 hex characters | **Yes** |
| `BACKUP_UPLOAD_URL` | empty until step 8 | **Yes** |

## 7. Check it works

1. Open `https://<your hostname>`. The first load can take a minute while the certificate is issued. You should see the TradeQuest landing page with a padlock in the address bar.
2. `https://<your hostname>/health` should show `{"ok":true}`.
3. Sign up with your own test account, do a lesson and a practice trade. Then mark the account as a test account so it's left out of beta numbers:

       sudo bash /opt/tradequest/deploy/oracle/tq.sh admin mark-test you@example.com

4. Admin dashboard: `sudo grep ADMIN_TOKEN /etc/tradequest/env`, save the token in your password manager, then open `https://<your hostname>/admin`.
5. **Restart test:** `sudo systemctl restart tradequest`, then sign in again. Your progress must still be there.
6. **Reboot test:** `sudo reboot`, wait a minute, and open the site again. It should come back by itself.
7. Work through `docs/DEVICE_TEST_CHECKLIST.md` on a real iPhone and iPad before inviting anyone.

## 8. Off-machine backups (do this before inviting testers)

Backups run daily at about 03:17 server time (UTC by default) and keep 14 copies in `/var/lib/tradequest/backups`. That's on the same VM, so also send each copy to Oracle Object Storage (Oracle's docs list 20 GB as Always Free):

1. Go to Storage, then Buckets, then **Create bucket**: name `tradequest-backups`, private (the default).
2. Open the bucket, then **Pre-Authenticated Requests**, then Create:
   - target **Bucket**
   - access **Permit object writes** only
   - an expiry date (for example a year ahead; put a reminder in your calendar to renew it)
3. Copy the URL shown. It's shown only once, ends in `/o/`, and is a secret.
4. On the VM: `sudo nano /etc/tradequest/env` and paste it after `BACKUP_UPLOAD_URL=`.
5. Test it: `sudo bash /opt/tradequest/deploy/oracle/tq.sh backup`. It should say "Uploaded off-machine". Then check that the file appears in the bucket.
6. Optional: in the bucket, add a **Lifecycle rule** that deletes objects older than 30 days.

## 9. Updating, and rolling back

    sudo bash /opt/tradequest/deploy/oracle/update.sh <green-commit>

It backs up first, switches the code to that commit, restarts, and checks `/health`. It prints the exact command to roll back to the previous commit. Schema changes are additive, so older code runs against a newer database. The site is down for a few seconds during the restart.

## 10. Restoring data

    ls /var/lib/tradequest/backups
    sudo bash /opt/tradequest/deploy/oracle/tq.sh restore /var/lib/tradequest/backups/tradequest-<time>.db

The restore:
- stops the app;
- checks the backup;
- moves the current database aside (it's never deleted);
- restores the backup and starts the app again.

To restore from Object Storage, download the file from the bucket, copy it to the VM with `scp`, and use the same command.

## 11. Day to day

| Task | Command |
|---|---|
| Live logs | `journalctl -u tradequest -f` |
| Status | `systemctl status tradequest caddy` |
| Last backups | `journalctl -u tradequest-backup -n 20` |
| Password help for a tester (no email provider yet) | `sudo bash /opt/tradequest/deploy/oracle/tq.sh admin reset-link <email>`, then send them the link privately |
| Security updates | `sudo apt update && sudo apt upgrade`, then `sudo reboot` monthly |

## Still open before inviting testers

- Testers aged 13–17: you said you have legal advice. The app and docs will be changed to match it once its content is shared. Until then, the minors items in `docs/LAUNCH_CHECKLIST.md` stay open.
- Real-device pass (`docs/DEVICE_TEST_CHECKLIST.md`).
- Support email address.
- Off-machine backups (step 8).
- **No testers have been invited.**
