# TradeQuest closed beta: test plan

Status: **ready to use once the owner approves hosting and invites testers.** No tester has been invited. Nothing in this plan has been run with real testers yet. Before inviting testers, do the real-device pass in `docs/DEVICE_TEST_CHECKLIST.md`; testers on iPhones and iPads will then be confirming known-good flows rather than finding layout bugs.

## 1. Goal

Find out, with 10–20 people, whether a new learner can:
1. understand what TradeQuest is from the landing page,
2. finish a first lesson and knowledge check without help,
3. make a simulated trade and understand that it is simulated,
4. come back on a later day and continue.

We also want to find bugs, confusing wording and quiz questions that read oddly before a public launch.

## 2. Who to invite

| Group | How many | Why |
|---|---|---|
| Adults new to investing | 6–10 | The main audience |
| Teens aged 13–17, **with a parent or guardian's agreement** | 2–4 | Second audience. See `docs/legal/MINORS_REVIEW.md` before inviting any |
| People who already invest | 2–4 | To catch wrong or oversimplified content |
| At least one person who uses a screen reader or keyboard only | 1–2 | Accessibility, still unreviewed by a person |

Mix of phones (iPhone and Android) and computers. Invite only people the owner knows personally for the first round.

## 3. Before inviting (owner)

Work through `docs/BETA_RELEASE_CHECKLIST.md`. The items that need the owner are: hosting with a persistent disk, a domain with HTTPS, `ADMIN_TOKEN`, a support address, and a decision on the teen tester question.

## 4. What testers get

Send each tester:
- the link,
- the text in section 5 (tester instructions),
- a reminder that all prices and trades are simulated and nothing involves real money.

Mark the owner's and any staff accounts as test accounts so they are left out of the numbers: `npm run admin -- mark-test you@example.com`.

## 5. Tester instructions (send this text)

> Thanks for testing TradeQuest. It is an app for learning about investing, with a practice market that uses simulated prices. No real money is involved at any point, and nothing in it is financial advice.
>
> **Week 1**
> 1. Open the link, read the front page, and create an account.
> 2. Follow the welcome card and finish your first lesson and its knowledge check.
> 3. Open Markets, search for a company and make a simulated trade.
> 4. Look at your Portfolio and your trade history.
> 5. Try one thing you're curious about: Market of the Day, the lesson search, the daily missions or the Premium preview.
>
> **Week 2**
> 6. Come back on at least two more days and continue where you left off.
> 7. Finish Unit 1 (ten lessons and the unit exam) if you can.
>
> **Any time:** use **Profile → Send feedback** to tell us what was confusing, broken or great. If you see an error with a reference number, tap **Report this problem** so we can find it. Please don't include personal details such as your full name, address or school.
>
> The "About the beta" page in the app lists known limitations, such as no password-reset email yet. If you get locked out, contact the person who invited you.

## 6. Tasks and what counts as success

| # | Task | Success | Measured by |
|---|---|---|---|
| T1 | Understand the landing page | Tester can say in one sentence what TradeQuest is and that trading is simulated | Exit questions |
| T2 | Sign up | Account created without help | `signup` count vs testers invited |
| T3 | Onboarding | Welcome card used: "Start lesson 1" or "Got it" | `onboarding_done` (started lesson 1) / `onboarding_skip` (chose Got it) |
| T4 | First lesson and knowledge check | Passed on the first or second try | `lesson_pass`; Learning → "Passed a lesson" |
| T5 | Simulated trade | At least one trade | `trade`; "Traders" |
| T6 | Portfolio and history | Tester finds both | Exit questions |
| T7 | Come back | Active on a second day | Day-1 and day-7 return |
| T8 | Finish Unit 1 | Unit exam passed | "Finished Unit 1" |
| T9 | Premium understood | Tester can say what is free and what Premium adds; nobody thinks they were charged | Exit questions; "Hit a Premium lock" |
| T10 | Report a problem | At least half of testers send any feedback | Feedback table |

## 7. Metrics to read (admin dashboard, `/admin`)

All counts are accounts, with test accounts left out.

| Metric | Healthy for this beta | Worry if |
|---|---|---|
| Signed up / invited | ≥ 80% | < 60% |
| Passed a lesson / signed up | ≥ 70% | < 50% |
| Traders / signed up | ≥ 60% | < 40% |
| Came back next day | ≥ 40% | < 25% |
| Came back within 7 days | ≥ 50% | < 30% |
| Finished Unit 1 / signed up | ≥ 25% | < 10% |
| Server errors (7 days) | 0–2, each understood | Any repeated error |
| Browser errors (7 days) | Few, each understood | Same message from several accounts |

These targets are a starting point for a small group, not industry benchmarks. With 10–20 people, one person changes a rate by 5–10 points, so read the feedback alongside the numbers.

## 8. Exit questions (end of week 2)

Ask by message or a short call. Don't use a third-party form service unless the owner approves it and the Privacy notice is updated.

1. In one sentence, what is TradeQuest?
2. Did you ever think real money was involved? When?
3. Which lesson or question was confusing?
4. What made you come back, or not come back?
5. What do you think Premium includes, and would it be worth $4.99 a month to you? (Opinion only. Nothing is for sale.)
6. On a scale of 0–10, how likely are you to recommend it to a friend who is new to investing?
7. Anything broken?

## 9. Timeline

| When | What |
|---|---|
| Day 0 | Release checklist done; owner sends invites |
| Days 1–3 | Watch errors daily; answer feedback within one working day |
| Day 7 | Mid-point review: fix anything blocking T2–T5 |
| Day 14 | Exit questions; freeze feedback |
| Day 15–17 | Write up findings (template in `docs/BETA_FEEDBACK_TRACKING.md`) and decide: second beta round or public launch prep |

## 10. Stop conditions

Pause the beta and tell testers if any of these happen:
- data loss, or one person seeing another's data,
- anyone charged or asked for payment details,
- content that is wrong in a way that could lead to a real financial decision,
- the server repeatedly unavailable.
