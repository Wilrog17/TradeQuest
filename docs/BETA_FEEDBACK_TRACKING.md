# Beta feedback and bug tracking

How feedback, bug reports and errors come in during the closed beta, and how to handle them.

## Where things arrive

| Source | Where to see it | What it contains |
|---|---|---|
| **Send feedback** (Profile, Home footer, the "Report this problem" link on an error) | `/admin` → Feedback and bug reports | Kind (feedback, bug or idea), text, optional 1–5 rating, the screen name it came from, an error reference if there was one, and the account **number** (never the email) |
| **Browser errors** (JavaScript errors in testers' browsers) | `/admin` → Errors, source "client" | Message, screen name. At most 5 a visit and 20 per account every 10 minutes. Long hex strings (tokens) are replaced with `[token]`; no URL or hash is sent |
| **Server errors** (any 500) | `/admin` → Errors, source "server", and the server log (`level:"error"`) | Route, message, request reference. The tester sees the same reference in the app |
| **Slow requests** (over 2 s) | Server log (`msg:"slow request"`) | Route, status, time taken |

The newest 1,000 errors are kept. Feedback is kept until the account is deleted, then removed with it.

## Statuses

Each feedback item has a status in the dashboard: **new → seen → fixed**, or **wontfix**. Change it from the select box beside the item.

## Triage, daily during the beta

1. Open `/admin` and sort through every **new** item.
2. For a bug report with a reference, find the matching row in Errors (same reference) and the server log line with the same `rid`.
3. Give it a priority:

| Priority | Meaning | Respond |
|---|---|---|
| P0 | Data loss, one account seeing another's data, any payment prompt, the app down | Stop the beta (see the test plan), fix, tell testers |
| P1 | A core task (sign up, lesson, check, trade, portfolio) is blocked | Fix within 2 days |
| P2 | Wrong or confusing content; a feature is broken but there is a workaround | Fix before public launch |
| P3 | Polish, wording, ideas | Batch for later |

4. Copy P0–P2 items into the issue tracker (GitHub Issues on the private repository), with the account number and reference, **not** the tester's email or anything personal they wrote.
5. Set the status to **seen** so it isn't triaged twice, and to **fixed** once the fix is live.

## To find who sent something (only when you must reply)

The dashboard shows the account number only. If you need to reply to a tester, look up the email on the server: `sqlite3 "$DB_FILE" "SELECT email FROM users WHERE id=<number>"`. Do this only to reply, and don't copy the email anywhere else.

## Weekly summary template

```
Beta week N (dates)
Testers active: X of Y invited
Funnel: signed up X → passed a lesson X → traded X → came back X → finished Unit 1 X
Feedback: X new (bugs X, ideas X, feedback X); average rating X (n = X)
Errors: server X, browser X; repeated: …
Fixed this week: …
Top 3 confusions: …
Decisions needed from the owner: …
```

## End-of-beta write-up

1. Funnel numbers from the dashboard (with test accounts excluded).
2. Every P0/P1 and how it was fixed.
3. The ten most common confusions, with the screen and the proposed change.
4. Quiz questions or lessons reported as wrong or unclear (add them to the curriculum review list, audit item M8).
5. What testers said about Premium (opinions only; nothing was sold).
6. Recommendation: another beta round, or public-launch preparation, and what blocks it.
