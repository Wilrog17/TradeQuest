# Accessibility review (Phase 6)

Date: 2026-12-10. Scope: the signup, Home, Learn, a lesson, a quiz, Markets, a company page, Portfolio and Profile.

## Automated check
axe-core 4 was run against WCAG 2.0 A and AA and WCAG 2.1 AA, in Chromium at 1280px, while signed in:
- **Result:** no violations on any page checked.
- **How to repeat it:** the script is not committed, because it needs an extra package. Load axe-core into each page and call `axe.run` with `runOnly: ['wcag2a','wcag2aa','wcag21aa']`. The page's CSP blocks injected scripts, so open the page with CSP bypass turned on.

## Re-check for the beta pages (2026-12-12)
The same axe-core 4 rules were run, in Chromium at 1280px with Dark and Light appearance, on: the landing page, Terms, Privacy, Disclaimers and About the beta (signed out), Home with the onboarding card, the feedback form, About the beta (signed in), and the admin sign-in and dashboard. **Result: no violations on any of them.** axe was installed in a scratch folder only, not added to the project; the run used Playwright's `bypassCSP` option to load it.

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
- A pass using only the keyboard through a whole lesson, quiz and trade.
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
