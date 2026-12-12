# TradeQuest Privacy Policy: DRAFT

> **Not for publication.** An engineer wrote this draft from what the code actually does. It is not legal advice. TradeQuest accepts learners aged 13 and up, so before launch a lawyer must review it, covering COPPA, state student-privacy and minor-privacy laws, and GDPR or UK GDPR if non-US users are accepted. Items in [brackets] need an owner decision.

## Who we are
[Legal entity name, address and contact email.]

## What we collect, and why
| Data | Why | Where it is kept |
|---|---|---|
| Email address | To sign you in, confirm your email and reset your password | `users.email` |
| Password | Only as a salted scrypt hash, used to check your password. We never see or store the password itself | `users.salt`, `users.hash` |
| Date of birth | Checked at signup to confirm you are 13 or older. Adults: not kept. Ages 13–17: we keep only the date you turn 18 | `users.adult_on` |
| Learning progress | Lessons, quizzes, exams, XP, streaks and achievements, so you can continue where you left off | `users.state` |
| Simulated trades | Practice trades with virtual money, to show your history and performance | `trades` |
| Session cookie (`tq`) | Keeps you signed in for up to 7 days. Strictly necessary | `sessions` (hashed) |
| Age-check cookie (`tq_age`) | Set for one day if a birth date under 13 is entered, so the age check is not simply retried | Your browser only |
| Time zone offset | Sent with each request so daily goals and streaks follow your local day. Not stored | Not stored |
| Abuse-limit log | IP address and time for each sign-in, sign-up, reset and admin attempt; for failed sign-ins, the email typed; for some account actions, the account number. Kept for 10 minutes to limit password guessing and spam, then deleted (also cleared when the server starts) | `attempts` |

| Activity days (`seen`) | For each account, the days it was active and which features it used that day (for example "opened a lesson", "made a simulated trade", "viewed Plans"). Used to measure the beta: how many learners return, finish lessons and use each feature. No page addresses, IP addresses, device or browser details, or timings | `seen`, deleted with the account |
| Feedback and bug reports | What you write in the feedback form, the kind (feedback, bug or idea), an optional 1–5 rating, the name of the screen you were on, and an error reference number if you add one. Used to fix problems and improve TradeQuest | `feedback`, deleted with the account |
| Error reports | If the app hits an error, the error message and screen name (never the full address, which could hold a reset link). Not linked to your account | `errors`, the newest 1,000 kept |
| Test-account flag | Set by the owner on staff and test accounts, so they are left out of the numbers | `users.is_test` |

**Who can see beta analytics:** only the owner, through a dashboard protected by a secret token. The dashboard shows totals. Feedback is listed by account number, never by email.

We do not use advertising, third-party analytics, tracking pixels or third-party fonts. Nothing above is shared with another company. We do not sell or share personal information. [Confirm before launch that this is still true.]

## Children under 13
TradeQuest is not for children under 13. If a birth date entered at signup shows the person is under 13, no account is created and no email, password or birth date is stored. The only record kept is the abuse-limit entry (IP address and time) that every signup attempt creates, which is deleted after 10 minutes. The browser also gets the one-day `tq_age` cookie. [If you learn that a child under 13 has an account, describe how it will be deleted.]

## Learners aged 13 to 17
Teen accounts work like adult accounts, with the same minimal data. TradeQuest has no ads, no public profiles, no messaging between users and no sale of data. TradeQuest takes no payments today; any future paid plan must be bought by a parent or guardian. [Counsel: see `docs/legal/MINORS_REVIEW.md` for the questions to settle: parental notice or consent by state and country, teen privacy laws, and app-store rules.]

## Your choices and rights
- **Download your data:** Profile → Account → Download your data. The file includes your progress, simulated trades, feedback and activity days.
- **Change your email or password:** Profile → Account.
- **Delete your account:** Profile → Account → Delete account. This permanently removes your account, progress, trade history, feedback and activity days.
- [Describe how to contact you with privacy requests, how quickly you will respond, and any rights that apply under state or international law.]

## How long we keep data
- Account data is kept until you delete the account.
- Abuse-limit records (IP address, the email typed in a failed sign-in) are kept for 10 minutes.
- Error reports: the newest 1,000 are kept.
- Expired sessions and one-time links are deleted when they are next checked.
- [State how long backups are kept. The included backup script keeps the newest 14 copies; if hosted on Render as recommended, the host also keeps daily disk snapshots for 7 days; an off-site copy, if the owner sets one up, adds its own retention.] A backup is a full copy of the database. It includes sign-in attempt records, sessions and one-time links as they were at that moment, so these last as long as the backup does, longer than the times above. Deleted accounts also remain in backups until those backups are rotated out.

## Security
- Passwords are hashed with scrypt.
- Session tokens and one-time links are stored only as hashes.
- Cookies are HttpOnly and SameSite=Lax, and are marked Secure over HTTPS.
- [Hosting provider and region.]

## Email
[Name the email provider once one is chosen. It will receive your email address in order to deliver confirmation and reset messages.]

## Changes
[How you will notify users of changes.]
