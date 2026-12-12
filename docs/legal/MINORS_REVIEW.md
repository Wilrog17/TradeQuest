# Younger users: privacy, accounts, consent and subscriptions (review for counsel)

> An engineer prepared this checklist from how TradeQuest works today. **It is not legal advice and reaches no legal
> conclusions.** It lists the questions a qualified lawyer should answer before a public launch to an audience that
> includes teenagers. Laws differ by state and country and change often.

## How TradeQuest treats age today (as built and tested)

| Area | Current behaviour | Evidence |
|---|---|---|
| Age screen | Sign-up asks for a date of birth, with no hint of the qualifying age | `server.js` signup; `account.test.js` |
| Under 13 | Refused. No account is created and nothing about the child is stored except a 10-minute abuse-limit entry (IP address and time). A one-day browser cookie stops repeat attempts | `account.test.js` |
| 13–17 | Account allowed. Only the date the learner turns 18 is kept (`users.adult_on`), not the birth date | `account.test.js` |
| 18+ | No birth date kept | `account.test.js` |
| Data collected | Email, password hash, progress, simulated trades, feedback, activity days. No name, address, phone, photo, location, contacts or device identifiers | `PRIVACY_POLICY_DRAFT.md` |
| Social features | None: no public profiles, leaderboards, chat, messaging or user-generated content visible to others | Product |
| Advertising and data sale | None. No third-party trackers | `release.test.js` (no third-party hosts), CSP |
| Payments | None possible: checkout returns 501 and no payment data is collected | `security.test.js` |
| Engagement mechanics | XP, streaks with rest days (a streak is never lost for 2 rest days in a row, and nothing is taken away), daily missions, confetti only for learning milestones | `core.js` |

## Questions for counsel

1. **COPPA (US, under 13).** Does the current neutral age screen, with refusal and no data stored, meet the "actual
   knowledge" standard? What should happen if we later learn a child under 13 has an account (deletion process,
   timing)? Is the 10-minute IP log for refused under-13 attempts acceptable?
2. **Teen accounts (13–17) in the US.**
   - Do state laws require parental notice, consent or age verification for an educational service of this kind?
     Examples to check: state teen social-media and online-safety laws, and the California Age-Appropriate Design Code
     (whose status in the courts has changed).
   - TradeQuest has no social features, which may matter for scope.
   - CCPA/CPRA: there is no "sale" or "sharing" today. Confirm that this remains true, and what applies to under-16s if
     that changes.
3. **Outside the US.**
   - If EU or UK learners can sign up, the GDPR age of digital consent (13–16, depending on the country) may require
     parental consent.
   - The UK Age Appropriate Design Code (Children's Code) may apply to services likely to be used by children: privacy
     by default, data minimisation, no nudge techniques, and a data protection impact assessment.
   - Decide whether to restrict the beta to the US.
4. **Lawful basis and notices.** Is a privacy notice written for teens needed, in addition to the full policy?
5. **Email to minors.** Account emails only (confirmation and reset). There is no marketing email. Confirm any rules
   before adding newsletters.
6. **Engagement design.** Do streaks, XP, daily missions and the Premium preview count as "nudge techniques" or "dark
   patterns" under any applicable code? (Current design: no loss on missed days, no countdown pressure, and a
   reduced-motion option.)
7. **Subscriptions and minors.**
   - Minors' contracts can often be voided. Premium must require a parent or guardian to purchase.
   - Decide the mechanism: the parent's own account, verified payment, or app-store family purchasing.
   - Automatic-renewal laws: clear disclosure, consent, online cancellation, reminders.
   - The Premium preview takes no payment details today; confirm that this is acceptable for teen accounts.
8. **Financial-education content for minors.**
   - Confirm that the "not advice" and simulated-trading disclaimers are prominent enough.
   - Confirm that using real company names with simulated prices is acceptable, given trademarks and the risk of
     misleading people.
9. **Schools.** If schools or teachers will invite students, FERPA and state student-privacy laws (for example SOPIPA)
   and school contracts may apply. This is not supported today.
10. **App stores.** If TradeQuest becomes an app, check the stores' rules for apps used by children and teens (age
    ratings, families policies, in-app purchases).

## Engineering defaults until counsel decides

- Keep the beta to invited testers, ideally adults or teens whose parent or guardian has agreed.
- Keep payments off. If they are switched on, block purchase for accounts with `adult_on` set until a guardian flow
  exists.
- Collect nothing beyond what is listed above. Add no third-party analytics, ads or social features without review.
