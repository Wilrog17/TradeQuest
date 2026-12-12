# Accessibility review (Phase 6)

Date: 2026-12-10. Scope: the signup, Home, Learn, a lesson, a quiz, Markets, a company page, Portfolio and Profile.

## Automated check
axe-core 4 was run against WCAG 2.0 A and AA and WCAG 2.1 AA, in Chromium at 1280px, while signed in:
- **Result:** no violations on any page checked.
- **How to repeat it:** now committed as `e2e/a11y.js` (see below).

## Re-check for the beta pages (2026-12-12): corrected

An earlier version of this section said the scratch run covered "Dark and Light appearance". **That overstated it.** The app's default theme is Dark, and the scratch script never switched themes, so every page in that run was checked in Dark only. The light theme was first checked by the committed suite below, which also found real light-theme problems.

## Committed automated suite: `e2e/a11y.js` (2026-12-12)

- **Tools:** axe-core 4.14.1 and Playwright 1.63.0, pinned as dev dependencies. Runs in `npm run e2e` locally and in the GitHub Actions "Browser tests" job (green on the run for commit 0daf9b5 and later).
- **Rules:** WCAG 2.0 A and AA and WCAG 2.1 AA (`wcag2a`, `wcag2aa`, `wcag21aa`).
- **Coverage:** 17 screens × {dark, light} × {390 px, 1280 px} = 68 checks.
  - The suite sets the theme before each page loads and asserts the page really is in that theme.
  - Screens: the signed-out landing, Terms, Privacy, Disclaimers and Beta pages; Home with onboarding; a lesson; Learn; Markets; a company page; order review; Portfolio; Profile; Plans; Feedback; admin sign-in and the admin dashboard.
- **Found and fixed by this suite:**
  - In the light theme, emerald text on emerald tints (the current lesson topic and `.tag` labels) had borderline contrast; it now uses a darker emerald.
  - Admin tables that scroll sideways weren't keyboard-focusable; they are now focusable regions with labels.
- **Keyboard-only journey:**
  - The skip link moves focus into the main content.
  - Then, using only the keyboard: sign up, complete every activity in lesson 1, answer the quiz, search Markets, buy shares, and go backwards with Shift+Tab.
  - Every focus stop must show a visible focus ring.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, no animation longer than 50 ms runs. A control run shows the animations do run otherwise.

**What this does not cover:**
- Automated rules catch only part of WCAG.
- No screen reader was used, and no real iPhone or iPad was tested (see `docs/DEVICE_TEST_CHECKLIST.md`).
- **No professional or external accessibility review has taken place.**

## Already in place
- The page language is set (`lang="en"`).
- Every page has one `h1`, and headings follow in order.
- A visible `:focus-visible` outline uses the emerald accent.
- `prefers-reduced-motion` turns off page animations.
- Touch targets are 44px or larger on touch widths, checked by `npm run e2e`.
- No sideways scrolling at 390, 820, 1024 or 1440px.
- Navigation icons are `aria-hidden`, and each has a text label.
- The current page is marked with `aria-current`.
- Order and reset steps say what they will do before you confirm.
- Charts carry text labels, and their values also appear as text on the page.
- Price changes show an arrow and a sign as well as red or green.

## Not yet checked (a person is needed)
- A full pass with a screen reader: VoiceOver on iPhone and Mac, and NVDA on Windows. Check especially that lesson interactives (classify, knowledge checks) and quiz feedback are announced.
- A person repeating the keyboard pass. The automated keyboard journey covers lesson 1, its quiz and a trade, but not every unit's activities, exams or the admin pages.
- Zooming to 200% and 400%, and text-spacing overrides.
- Contrast of muted text on the panel gradients. axe passed, but gradients are sampled unreliably.
- Whether the time limits that exist (the session expires after 7 days) need warnings.
- Whether quiz and exam feedback should move focus or announce the result through a live region.

## Markets & Complete Curriculum milestone (2026-12-10)
- axe-core was run again on 11 screens. It found 0 WCAG 2.0/2.1 A and AA violations. The screens were:
  - sign-up;
  - home;
  - learn;
  - markets;
  - a company page;
  - order review;
  - a chart with trade markers and details open;
  - portfolio;
  - profile;
  - a lesson;
  - a quiz.
- **Problem found and fixed:** the chart's focusable summary had `role="img"` and held the marker buttons, which is a nested-interactive violation. The summary is now a separate focus layer.
- **Keyboard:** Tab reaches the chart. Left, Right, Home and End move the price readout. Every marker is a button, and Enter or Space opens its details.
- **Touch:** markers have a 44 px hit area. A tap on the chart moves the readout.
- **Motion:** the highlighted trade-history row uses an outline instead of an animation under `prefers-reduced-motion`.

## Liquid Glass design language (2026-12-10)

**Automated (axe)**
- 0 WCAG 2.0/2.1 A and AA violations on 8 app screens at 390, 820 and 1280px.
- Fixed: the tip buttons' accessible names now start with their visible text, "Got it" (2.5.3).

**Built in**
- Reduced motion and forced colours: rendered and checked.
- Reduced transparency and `prefers-contrast: more`: built, not rendered.
- Text contrast on glass was measured from pixels: 1,213 text boxes, all at least 4.5:1. axe marks text on gradients as "incomplete", so its 0 violations do not cover contrast on its own.
- The blurred layers keep opaque fallbacks.
- Every surface keeps a real border.

**Not yet checked by a person**
- VoiceOver on a real iPhone and iPad.
- Windows High Contrast on a real device.
- Scrolling smoothness with the blurred nav on an older iPhone.
