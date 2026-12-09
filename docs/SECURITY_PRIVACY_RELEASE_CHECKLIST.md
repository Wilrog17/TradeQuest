TradeQuest Security, Privacy & Public Release Checklist

This checklist tracks the security, privacy, and operational work required before TradeQuest is released publicly.

Policy: TradeQuest is an educational platform with simulated paper trading only. No real-money trading, brokerage connections, deposits, or withdrawals.

Items should only be marked complete after implementation and testing.

1. Account Security

* [x]	Passwords are hashed using scrypt.
* [x]	Passwords are not stored in plaintext.
* [x]	Session tokens are cryptographically random.
* [x]	Session cookies use HttpOnly and SameSite protections.
* [ ]	Verify Secure cookies in production HTTPS.
* [ ]	Implement persistent login rate limiting.
* [ ]	Add email verification.
* [ ]	Add a secure password reset process.
* [ ]	Test session expiration and logout.
* [ ]	Verify account deletion removes all associated records.

2. Privacy and Young Users

* [ ]	Review whether date of birth is necessary.
* [ ]	Minimize personal information collected.
* [ ]	Document what information is collected and why.
* [ ]	Establish a data retention policy.
* [ ]	Document the user data deletion process.
* [ ]	Review privacy requirements for users under 18.
* [ ]	Obtain qualified legal review before public release.
* [ ]	Avoid analytics and tracking until privacy review is complete.
* [ ]	Do not sell or share learner information for advertising.

3. Application Security

* [x]	API endpoints require JSON requests.
* [x]	API responses use no-store caching.
* [x]	Static pages include security headers.
* [ ]	Review security headers across all routes.
* [ ]	Add automated dependency vulnerability checks.
* [ ]	Review API input validation.
* [ ]	Review authentication and authorization boundaries.
* [ ]	Test account deletion and session invalidation.
* [ ]	Implement database backups and recovery procedures.
* [ ]	Verify secrets are never committed to the repository.

4. Market Data and Simulated Trading

* [x]	Demo market data is the default.
* [x]	Live provider requires explicit configuration.
* [x]	Provider configuration requires license confirmation.
* [ ]	Verify commercial data license before enabling live data.
* [ ]	Clearly label balances, prices, holdings, and trades as simulated.
* [ ]	Verify no real-money trading or brokerage functionality exists.
* [ ]	Test that stale or failed quotes are never presented as current.

5. Public Release Readiness

* [ ]	Configure HTTPS hosting.
* [ ]	Implement database backups.
* [ ]	Prepare privacy policy and terms of service for review.
* [ ]	Complete accessibility review.
* [ ]	Test phone, tablet, and desktop layouts.
* [ ]	Configure application monitoring.
* [ ]	Test account registration and deletion.
* [ ]	Verify curriculum and automated tests pass.
* [ ]	Complete final security review.

Release Standard

TradeQuest must remain an educational platform with simulated trading. All learner-facing financial balances and transactions must be clearly identified as simulated.

No checklist item should be marked complete solely because it is planned or documented. Implementation and appropriate testing are required.