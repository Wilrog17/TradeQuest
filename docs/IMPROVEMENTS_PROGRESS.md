# Improvements progress

Six improvements, done one at a time. Each is finished, tested and pushed before the next starts.
The curriculum work (Units 25–80) is paused while these are done; Unit 25 is next there (see CURRICULUM_PROGRESS.md).

| # | Improvement | Status | Commit |
|---|---|---|---|
| 1 | Lesson experience: one screen per topic | Done | c08418b |
| 2 | Knowledge check completion requirements | Next | |
| 3 | Motivation and completion rewards | Not started | |
| 4 | Faster, more visible simulated price movement | Not started | |
| 5 | Subscription structure (no payments) | Not started | |
| 6 | Subtle glossy visual refinement | Not started | |

**Last completed:** Improvement 1. **Next:** Improvement 2.

## 1. Lesson experience

Applies to every published lesson (Units 1–24, 240 lessons). Units 25–80 are not written yet; they will use the same
screens automatically, because the screens are built from the lesson data, not written by hand.

- Each lesson is a sequence of screens: Overview, one screen per section of the lesson, Practice, Recap and key terms,
  then the Knowledge check. "Section 3 of 8" and a segmented progress bar show where the learner is; a topic list
  (a rail on desktop, a scrolling row on phones and tablets) shows the current and remaining topics. Later topics stay
  locked until reached. Nothing was removed from the lessons: every paragraph, table, worked example, tool and source is
  on one of the screens.
- Next and Back buttons; screens change with a short slide (none with reduced motion). Next is held on a screen until
  its activities are done, and tapping it says what is left.
- Activities, all with feedback: quick checks and sort-it items already in the lessons (renamed "Quick check" so they
  are not confused with the knowledge check), plus generated practice on every lesson: **Match each term to its
  meaning** (all 240), and **Put the steps in order** (16 lessons whose worked example is a chain of steps) or **Work it
  out** (129 lessons: the last line of a worked example with the answer left blank, two tries).
- Key terms are highlighted definition cards. The knowledge check is the last screen, visually distinct, and lists its
  rules: 8 questions, answer every one, pass with 6.
- Progress is kept on the server: the furthest screen reached (it only moves forward one screen at a time) and the
  current one. The lesson and the check are in the address (#learn/lesson/12, #learn/check/12), so a refresh, the back
  button or a saved link returns to the same place.
- No way round the check: the server refuses to start a knowledge check until every screen has been reached (except for
  lessons already passed). A check in progress is resumed with the same questions and the answers already given after a
  refresh, after leaving, or after starting another lesson's check or a unit exam, so refreshing can no longer deal a
  fresh set.
- Screen saves go to the server one at a time, in order; if one is lost on a bad connection, opening the knowledge
  check replays the missing screens first, so the learner is never stuck on the last screen. Finished activities are
  remembered for the browser tab, so a refresh does not ask for them again. Topic chips are 44px tall on touch screens.
- Also fixed: the offline clickable model (tradequest.html) had stopped loading when the compact units were added,
  because two shared curriculum files were not bundled. The build now follows every require, and a unit test runs it.

Tests: unit tests for screen progress, the server gate, resuming, and rendering every published lesson as screens;
`e2e/stepper.js` walks a full-tier and a compact lesson in a browser at phone, tablet and desktop widths, including
refresh, Back, the topic list, the held Next button, typing the check's address early, and resuming the check.
