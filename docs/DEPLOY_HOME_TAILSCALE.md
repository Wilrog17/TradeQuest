# Running the closed beta from your own computer with Tailscale Funnel

This is the **no-card, $0** way to share TradeQuest with a few testers. TradeQuest runs on your own computer (macOS, Windows or Linux). Tailscale Funnel gives it a public HTTPS link that anyone can open in a browser, for example `https://tradequest.tail1234.ts.net`. Testers don't need Tailscale or any account.

It is an alternative to `docs/DEPLOY_ORACLE.md`. You do every step on your own computer and in your own Tailscale account. Claude never has access to either.

**Status (2026-12-12):**
- `tools/home-setup.js` is written and covered by `tools/home-setup.test.js`. The test:
  - writes the settings file;
  - starts the real server from it with `node --env-file`, from a folder whose name contains a space;
  - sends the headers Funnel sends and checks sign-up works with secure cookies;
  - runs the backup tool from the same settings file.
  These tests ran on Linux only.
- How Funnel forwards traffic was checked in Tailscale's source code (github.com/tailscale/tailscale, `ipn/ipnlocal/serve.go` and `ipn/serve.go`):
  - Funnel forwards to `http://127.0.0.1:<port>`.
  - It sets `X-Forwarded-Proto: https`.
  - It **replaces** `X-Forwarded-For` with the visitor's address, which Tailscale's relay supplies.
  - So `HOST=127.0.0.1` with `TRUST_PROXY=1` works as on Oracle: a visitor can't fake their address to dodge the abuse limits.
- **Not done yet:** Funnel itself has not been run with TradeQuest, and nothing was tested on macOS or Windows. Your first run is the first real test.
- **Not checked against Tailscale's docs:** tailscale.com could not be reached from the session that wrote this guide. Plan details, limits and the exact wording of Tailscale's prompts below come from general knowledge and Tailscale's source code. Check them on tailscale.com.

## Before you start: what this option means

- **Cost:** Tailscale's free Personal plan includes Funnel and needs no card, as far as this review knows. **Check on tailscale.com/pricing.** TradeQuest itself needs nothing paid.
- **Uptime:** the site works **only while your computer is on, awake and connected**. When it sleeps, restarts or loses internet, testers see an error until it is back. Fine for a small closed beta; tell testers to expect it.
- **Your data stays on your computer:** every tester's email, password hash and progress is in one file in your data folder.
  - Turn on disk encryption: FileVault on macOS, BitLocker or Device Encryption on Windows.
  - Use a password-protected computer account.
- **Your link is public, and so are two names:**
  - Anyone with the link can open it.
  - The link contains your **device name** and your **tailnet name** (for example `tradequest.tail1234.ts.net`). HTTPS certificates are recorded in public logs, so treat both names as public.
  - Step 2 renames the device so the link doesn't show your real name.
- **Your home IP address:** in Tailscale's source code, public Funnel traffic comes in through Tailscale's relay, which passes along the visitor's address. That suggests visitors connect to Tailscale, not to your home IP. Confirm on tailscale.com before you rely on it.
- **Bandwidth:** Tailscale limits Funnel bandwidth (the exact limit was not checked). A few testers using a text-and-charts app is well within normal use.

## 1. Install the tools

1. **Node.js 22**: install the "LTS" build for your system from nodejs.org. TradeQuest needs version 22.13 or newer; check with `node --version`.
2. **Git**:
   - macOS: run `git --version`; if it isn't installed, macOS offers to install it.
   - Windows: install Git for Windows.
   - Linux: install it with your package manager.
3. **Tailscale**: install it from tailscale.com/download and sign in. A free personal account is enough.

TradeQuest has no other dependencies to install: it uses only what comes with Node.

## 2. Give the computer a neutral name in Tailscale

The device name becomes the first part of your public link.

- In the Tailscale admin console (login.tailscale.com), open **Machines**, then this computer's menu, then **Edit machine name**.
- Choose something neutral such as `tradequest`.
- Do this **before** step 4, because the HTTPS certificate records the name publicly.

## 3. Get the code at a tested commit

Use a commit whose CI run is green on GitHub (the Actions tab, branch `claude/markets-curriculum-milestone`), not simply the newest one. In a terminal (on Windows, use PowerShell):

```
git clone https://github.com/wilrog17/tradequest.git
cd tradequest
git checkout <commit>
```

The data folder is created **outside** this code folder in step 5, so updating or deleting the code never touches testers' data.

## 4. Turn on Funnel

In a terminal:

```
tailscale funnel --bg 3000
```

- On macOS, if `tailscale` isn't found, use the Tailscale app's own command-line tool. In the menu bar app, look for the command-line integration option. On Windows the command works in PowerShell once Tailscale is installed. On Linux you may need `sudo tailscale funnel --bg 3000`.
- **The first time**, Tailscale prints a link asking you to enable HTTPS certificates and Funnel for your tailnet. The CLI checks for both and starts the approval itself (seen in its source). Open the link, approve, and run the command again if it doesn't continue on its own.
- It then prints your public address, for example `https://tradequest.tail1234.ts.net`. **Copy it.**
- `--bg` keeps Funnel on in the background, and it stays on after restarts. Until TradeQuest is running, the link shows an error. That's expected.
- Never run `tailscale funnel` for any other port on this computer unless you mean to publish that program too.

Useful later:

| What | Command |
|---|---|
| Show what is public | `tailscale funnel status` |
| Stop sharing (turn the public link off) | `tailscale funnel --https=443 off` |
| Remove every Funnel and Serve setting | `tailscale funnel reset` |

## 5. Create the settings and data folder

From the code folder, with **your** address from step 4:

```
node tools/home-setup.js --url https://tradequest.tail1234.ts.net
```

This:
- creates `tradequest-data` in your home folder, with a `backups` folder inside it;
- writes `tradequest-data/tradequest.env` with these settings and a new random admin token;
- prints the exact command to start the app.

| Setting | Value | Why |
|---|---|---|
| `NODE_ENV` | `production` | Secure cookies, security headers |
| `HOST` | `127.0.0.1` | Only reachable through Funnel, never from your local network directly |
| `PORT` | `3000` | Must match the number in `tailscale funnel --bg 3000` |
| `TRUST_PROXY` | `1` | Use the visitor address Funnel passes on (needed for the abuse limits) |
| `APP_URL` | your ts.net address | Used in password-reset links |
| `DB_FILE`, `BACKUP_DIR` | inside `tradequest-data` | The data lives outside the code folder |
| `MARKET_PROVIDER` | `sim` | Simulated prices, no market-data key needed |
| `ADMIN_TOKEN` | 64 random characters | Opens `/admin`. **Secret.** |

- The settings file is **private**. Don't share it, email it, upload it or put it in the code folder.
- Running the setup again never overwrites it.
- To use another folder, add `--data <folder>`.
- If port 3000 is already used by something else on your computer, change `PORT` in the file **and** run `tailscale funnel --bg <new port>` instead (turn the old one off first).

## 6. Start TradeQuest

From the code folder, run the command the setup printed. It looks like this:

```
node --env-file="/Users/you/tradequest-data/tradequest.env" server.js
```

- When the terminal shows `TradeQuest started`, open your ts.net link.
- **Leave that terminal window open.** Closing it stops the app; press Ctrl+C to stop it on purpose.
- **Keep the computer awake while the beta runs:**
  - macOS: put `caffeinate -i` in front of the command (`caffeinate -i node --env-file=... server.js`). It stops the Mac sleeping while the app runs. A laptop with the lid closed may still sleep unless it is plugged in.
  - Windows: Settings, then System, then Power, then set "When plugged in, put my device to sleep after" to Never.
  - Linux: turn off automatic suspend in your power settings.
- After a restart, start it again with the same command. Funnel stays on by itself.

## 7. Check it works

Do these before inviting anyone:

1. Open your ts.net link **on your phone with Wi-Fi turned off**, so you're testing from outside your home network. The landing page should load over HTTPS with no warning.
2. Open `<your link>/health`. It should show a healthy status.
3. Sign up with your own email. Then, in a second terminal in the code folder, flag yourself as a test account so you're left out of beta statistics:
   ```
   node --env-file="<settings file>" tools/admin.js mark-test you@example.com
   ```
4. Admin dashboard:
   - Copy `ADMIN_TOKEN` from the settings file into your password manager.
   - Open `<your link>/admin`.
5. Stop the app with Ctrl+C, start it again, and check your account and progress are still there.
6. Run the device checklist in `docs/DEVICE_TEST_CHECKLIST.md` on real phones and computers.

## 8. Backups

Every tester's account lives in one file on this computer. Back it up **before inviting testers** and regularly afterwards.

- Make a backup at any time, even while the app is running:
  ```
  node --env-file="<settings file>" tools/backup.js
  ```
  The backup goes into `tradequest-data/backups`. The 14 newest are kept.
- **Also keep a copy off this computer.** A backup on the same disk doesn't survive losing or replacing the computer. Two ways:
  - Copy the `backups` folder to a USB drive.
  - Copy it into your personal cloud drive.
- Backups contain every tester's email and password hash, so keep the copies private and encrypted where you can.
- There is no automatic schedule in this setup. Run the backup command at least daily while testers are active, or ask Claude to add a scheduled task for your operating system.

## 9. Updating, and rolling back

1. Pick the new commit (green in CI).
2. Make a backup (step 8).
3. Stop the app with Ctrl+C.
4. In the code folder:
   ```
   git fetch
   git checkout <new commit>
   ```
5. Start the app again (step 6) and repeat checks 1 and 2 from step 7.

To roll back, check out the previous commit the same way and start again. Write down the commit you're running each time you change it.

## 10. Restoring data

Only while the app is stopped:

```
node --env-file="<settings file>" tools/restore.js "<path to a backup in tradequest-data/backups>"
```

- The restore tool checks the backup first.
- It moves the current database aside rather than deleting it.
- Then start the app again.

## 11. Day to day

| Task | Command (from the code folder) |
|---|---|
| Start | `node --env-file="<settings file>" server.js` |
| Stop | Ctrl+C in the app's terminal |
| Totals | `node --env-file="<settings file>" tools/admin.js stats` |
| Password help for a tester (no email provider yet) | `node --env-file="<settings file>" tools/admin.js reset-link <email>`, then send them the link privately |
| Is the link public? | `tailscale funnel status` |
| Take the site offline completely | Stop the app, then `tailscale funnel --https=443 off` |

## Still open before inviting testers

- The legal advice on testers aged 13–17 (content not yet shared; nothing about minors has changed).
- A support email address.
- The real-device pass (`docs/DEVICE_TEST_CHECKLIST.md`).
- A first backup copied off this computer.
- **No testers have been invited.**
