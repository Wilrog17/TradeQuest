# TradeQuest design system: Liquid Glass

A refinement of the existing dark navy and emerald brand, not a new theme.

Everything lives in `styles.css`:
- the tokens are in `:root`;
- the components and motion are in the section headed "Liquid Glass: components and motion".

There are no new files, dependencies or images, because the CSP blocks `data:` images. Every sheen and highlight is a CSS gradient.

## Tokens

| Group | Tokens | Use |
|---|---|---|
| Brand (unchanged) | `--bg --panel --line --fg --mut --em --emd --red --amb` | Base colours. `--line` is now used only for dividers and chart grids. |
| Glass fills | `--glass-1`, `--glass-2` | Feature glass (hero) and `.btn.alt`; solid cards use `--solid-1`, `--solid-2` |
| | `--well` | Recessed areas inside cards: calculators, stats, inputs, lesson rows, skeletons |
| | `--float` | Blurred floating layers |
| | `--pop` | Popovers |
| | `--hover` | Hover fill |
| | `--em-wash`, `--info-wash`, `--err-wash` | Tinted messages and callouts |
| Edges | `--stroke` | Glass border |
| | `--stroke-hi` | Raised or interactive border |
| | `--stroke-em` | Active or success border |
| | `--edge` | 1px inner top highlight |
| | `--sheen` | Top reflection gradient |
| Depth | `--shadow-1` | Cards |
| | `--shadow-2` | Hero, nav, hover lift |
| | `--glow-em` | Primary buttons, the next lesson, a correct answer |
| Blur | `--blur` | `saturate(170%) blur(18px)`. Used **only** on the nav, `.pc-pop` and `.tc-tip`. |
| Radii | `--r-sm` 8, `--r-md` 12, `--r-lg` 16, `--r-xl` 22 | |
| Motion | `--ease-out` | Entries and fades |
| | `--ease-spring` | Press, nav and pop; overshoots slightly |
| | `--dur-1` .12s, `--dur-2` .24s, `--dur-3` .45s | Durations |
| | `--press` .97 | Button compression |

## Surfaces

The balance is roughly 80% clean fintech and 20% subtle glass: most surfaces are solid so text always sits on a steady
background, and glass is kept for a few feature surfaces and anything that floats.

1. **Solid cards** (`.card`, `.phase`, `.stats4 .stat`): an opaque navy gradient (`--solid-1` to `--solid-2`), a faint
   top highlight (`--card-hi`), a 1px stroke, the top edge highlight and a soft two-layer shadow (`--shadow-soft`).
   This is the default for every new card.
2. **Feature glass** (`.hero`, `.reward`, `.kc-intro`): translucent tinted gradients with a restrained blur
   (`--blur-soft`, 10px) inside `@supports (backdrop-filter)`, plus one diagonal light sheen (`::after`). None of
   these contains a chart. They are the moments worth marking: the home welcome, the lesson-complete card and the
   knowledge-check start.
3. **Wells**: recessed, darker areas used inside cards.
4. **Floating glass** (the nav, chart popovers, toasts, the sticky exam counter): blurred layers over moving content.
   The opaque fill is the default. Translucency and blur apply only inside `@supports (backdrop-filter)`, using both
   the `-webkit-` prefixed and unprefixed property so iOS and iPadOS are covered.

**States**
- Hover: link cards lift 2px with a slightly deeper shadow; table rows take a very faint highlight; topic chips
  brighten their border. All inside `@media (hover:hover)`.
- Press: buttons, tiles, segments, topic chips and answer options compress to `--press`.
- Selected: segments and the current topic chip use an emerald wash with an inner highlight; a chosen answer option
  takes an emerald wash and a 1px emerald ring.
- No constant animation, neon or particles. One-time motion (reward pop, toast) only, with reduced-motion fallbacks.

**Rules**
- Never put `transform`, `filter` or `backdrop-filter` on a card that contains a chart (`.pchart`, `.tchart`). Doing so moves the plot under the pointer, or creates a containing block, which breaks the crosshair and marker positions.
- Hover lift and press compression apply only to surfaces that are links or buttons: `.card.stock`, `a.tile`, `.lesson-btn`, `.btn`, segmented buttons and steppers. Hover effects sit inside `@media (hover:hover)`.

## Components

- **Navigation.** A floating rounded glass panel: a sticky side panel on desktop and tablet, and an inset bottom bar on phones that respects the safe-area insets. `app.js` builds the nav once and only toggles `aria-current="page"`, so a glass `.nav-pill` can slide to the active link with the spring easing (`placePill()`). The active icon lifts slightly. In forced-colours mode the pill is replaced by an outline.
- **Buttons.** `.btn` is a glossy emerald gradient with an inner highlight and glow. `.alt` is glass and `.danger` is a red gradient. All of them compress to `--press` when pressed, with the spring easing.
- **Segmented controls** (`.ranges`, `.seg`). A recessed track with a lit active segment; `aria-pressed` is unchanged.
- **Progress.**
  - `.bar` is a glowing gradient fill.
  - `.ring` is a masked conic ring with a see-through centre. Its fallback is the original disc when masks are unsupported.
  - The quiz shows a progress bar that grows from the previous question's position (`bar(n, of, from)`).
- **Learning.**
  - The next lesson glows.
  - Passed lessons have a lit check.
  - The chosen quiz option is tinted.
  - Earned achievements are lit with a star; unearned ones are dimmed.
  - A newly earned achievement shows a glass toast with a gold medal that springs in and throws sparks (`.ach-toast`, `celebrate()` in `app.js`). It pauses while hovered or focused and closes after 6 seconds.
  - A passed quiz or exam shows a decorative check badge (`h1.win`) that springs in once. The heading text is unchanged.

## Motion

Motion is purposeful only, and every animation uses `transform`, `opacity`, `clip-path` or a registered custom property.

- **Screen entry.** `#main` gets the `enter` class only when the view changes (hash, page type, question or lesson). The entries are:
  - a rise and fade, with a small stagger;
  - bars growing;
  - the ring filling (`@property --p`);
  - the win badge appearing.
  The 30-second price refresh and in-place redraws never replay them.
- **Chart transitions.** A range or chart-type change marks the chart slot `.reveal`: the plot wipes in from left to right and the slot fades from 0.5 opacity. The chart engine, its data and its numbers are untouched.
- **Skeleton shimmer** while data loads.

## Accessibility fallbacks

Status:
- **Rendered and checked:** reduced motion (all screenshots and axe runs use it) and forced colours (emulated in Chromium with a light theme).
- **Built but not yet rendered:** reduced transparency and higher contrast. Chromium cannot emulate either here.
- **Text contrast:** measured from real pixels rather than by axe, because axe cannot compute contrast through gradients and translucent layers. The test was each text box against the 95th-percentile lightest background pixel behind it, on 7 screens at 390px and 1280px: 1,213 text boxes, all at least 4.5:1 (3:1 for large text).
- **The nav fill** is dense enough (`--float` at 0.85) to keep 4.5:1 even with a bright emerald button directly behind a label.


- `prefers-reduced-motion: reduce`: all animations and transitions are cut to almost nothing, and all lift and press transforms are removed.
- `prefers-reduced-transparency: reduce`: the glass tokens switch to opaque colours, blur is removed from floating and feature glass, and the sheen layer is hidden.
- `prefers-contrast: more`: stronger strokes and a lighter muted text colour.
- `forced-colors: active`: decorative layers are hidden. Every surface keeps a real 1px border, so nothing relies on shadows.
- Touch targets stay at 44px or more, and focus rings are unchanged (`:focus-visible` in emerald).

## Adding a new surface

Use the tokens. Do not hard-code colours.
- A new card is a `.card` (solid). Make it glass only if it is a rare feature moment and holds no chart.
- An inner panel uses `background:var(--well);border:1px solid var(--stroke)`.
- Only a layer that floats over moving content may blur, and it needs an opaque fallback.
