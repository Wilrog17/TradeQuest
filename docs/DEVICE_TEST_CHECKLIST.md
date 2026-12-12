# Real-device test checklist: iPhone and iPad

**Status: not yet carried out.** Every result cell below is blank on purpose. Automated browser tests run desktop Chromium at phone, tablet and desktop sizes (390, 820, 1280 and 1440 px wide; touch enabled below 1000 px). They do **not** run Safari or WebKit, a real iPhone or iPad, VoiceOver, or real touch input. Someone with the devices needs to do this pass before launch and fill in the table.

## Setup

- **Devices:** at least one recent iPhone (iOS 18 or later) and one iPad (iPadOS 18 or later). Add an older or smaller iPhone (for example an SE) if you have one.
- **Browser:** Safari. Repeat the core flow once in a second browser if you can.
- **Address:**
  - Use the staging or local network address, for example `http://<your-computer-ip>:3000` with the server started by `npm start`.
  - HTTPS-only behaviour (secure cookies) can only be checked on the deployed HTTPS site.
- **Account:** sign up a fresh test account for each device. Use made-up data only.
- **Record for each row:** Pass / Fail / Not applicable, the device and iOS version, and a screenshot for any failure.

## Checklist

| # | Area | Steps | Expected | iPhone result | iPad result | Notes |
|---|---|---|---|---|---|---|
| 1 | Landing | Open the site signed out. Scroll the whole landing page. | No sideways scrolling; text readable without zooming; "Educational paper trading" clear at the top. | | | |
| 2 | Legal pages | Open Terms, Privacy, Disclaimer and Beta from the footer. | Each opens and reads cleanly; back navigation works. | | | |
| 3 | Sign up | Create an account with an adult birth date, using the iOS date picker. | Picker opens and sets the date; signup completes. | | | |
| 4 | Keyboard and inputs | Type in email and password fields. | Page doesn't zoom on focus; correct keyboard type (email keyboard for email); the on-screen keyboard doesn't hide the field or submit button. | | | |
| 5 | Bottom navigation | Use every nav tab on iPhone in portrait. | Nav clears the home indicator (safe area); every tab reachable; the active tab is clear. | | | |
| 6 | Lesson | Open Unit 1 Lesson 1. Go through every step with Next and Back. | Steps advance; the progress bar updates; Next isn't covered by the nav bar. | | | |
| 7 | Activities by touch | Do every activity type you meet: knowledge check, classify, match, order, worked example. | Each is completable by tapping alone; tap targets are big enough; no accidental double taps. | | | |
| 8 | Quiz and exam | Answer a lesson quiz; submit with one question unanswered, then answer it. | Missing-answer message shows; results and explanations display; score is correct. | | | |
| 9 | Markets and charts | Open Markets, search for a company, open its profile, change chart ranges, tap or drag on the chart. | Chart draws; range buttons work; reading values by touch works; the page doesn't scroll sideways. | | | |
| 10 | Practice trade | Buy and then sell a few shares of a practice company through order review. | Review screen readable; confirm works once (no double order on a double tap); portfolio updates. | | | |
| 11 | Portfolio | Open Portfolio. | Holdings table scrolls inside its box if wide; allocation chart readable. | | | |
| 12 | Rotation | Rotate to landscape on lesson, markets and portfolio pages. | Layout adapts; nothing cut off; nav still usable. | | | |
| 13 | iPad layouts | On iPad, check portrait, landscape and Split View (half screen). | Side navigation or bottom navigation, whichever applies, works at each width; no overlap. | | | |
| 14 | Theme | In Profile set Light, then Dark, then System; change the iOS appearance while on System. | Each theme applies; System follows iOS; text stays readable in both themes. | | | |
| 15 | Reduce Motion | Turn on Settings, Accessibility, Motion, Reduce Motion. Reload. Open a chart, finish a lesson step, earn a reward. | No sliding or animated chart drawing; content appears straight away. | | | |
| 16 | Reduce Transparency | Turn on Settings, Accessibility, Display & Text Size, Reduce Transparency. | Glassy panels become solid; text stays readable. | | | |
| 17 | Text size | Set Larger Text to a large size, then use Safari's page zoom (aA menu) at 150% and 200%. | Text grows; no overlapping or clipped text; no sideways scrolling at 200%. | | | |
| 18 | VoiceOver: navigation | Turn on VoiceOver. Swipe through the home page and use the rotor to jump by headings. | Every control has a sensible spoken name; heading order makes sense; the skip link works. | | | |
| 19 | VoiceOver: lesson | With VoiceOver, complete one lesson step and one knowledge check. | Options are announced with their state; the result (right or wrong) is announced or easy to find. | | | |
| 20 | VoiceOver: trade | With VoiceOver, place one practice trade. | Quantity field, order review and confirmation are all announced and usable. | | | |
| 21 | Feedback | Send feedback from the in-app form. | Form submits; confirmation shown. | | | |
| 22 | Account deletion | On a test account, delete the account from Profile. | Confirmation is clear; afterwards you are signed out and can't sign back in with that account. | | | |
| 23 | Session | Close Safari completely, reopen the site. | Still signed in (sessions last 7 days); no error. | | | |
| 24 | Add to Home Screen | Share, Add to Home Screen; open from the icon. | Opens and works; the page title and icon look reasonable. Not a required feature: note what happens. | | | |
| 25 | Offline or slow network | Turn on Airplane Mode mid-session and try an action, then turn it off. | A clear error appears; nothing breaks permanently; the action works once back online. | | | |
| 26 | Under-13 refusal (do last, in a Private tab) | In a new Private Browsing tab, try to sign up with a birth date under 13. | Signup is refused ("TradeQuest is for ages 13 and up"). **Warning:** this sets a one-day cookie that blocks every signup in that browser, so never do it in the browser used for other steps. Close the Private tab afterwards. | | | |

## After the pass

1. File each failure in `docs/BETA_FEEDBACK_TRACKING.md` with device, iOS version, steps and a screenshot.
2. Fix it, then re-test that row on the same device.
3. Record who did the pass, the date and the devices at the top of this file.

This checklist is a manual check by the project team. It is not a professional accessibility audit. An audit by a qualified reviewer (for example against WCAG 2.2 AA with assistive-technology users) has **not** taken place.
