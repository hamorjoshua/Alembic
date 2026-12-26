# Alembic phone checks

Build with `npm run build` and serve the result with `npm run preview`. Test in an isolated browser profile so the checks leave personal game saves alone.

## Portrait play

- Use touch-enabled WebKit at 320 × 568 and 390 × 664 CSS pixels, and mobile Chromium at 412 × 839. Start a guide, try Practice and Undo, and play a full case.
- Test browser Back while Rules is open. It should dismiss the panel. Verify focus and scroll position when re-entering a reference panel.
- Inspect controls before tapping. Automated taps can scroll to a hidden action. Check the scrolling area between the header and footer, including the bounds of any pinned content.
- For a height comparison, repeat the same case routes at 390 × 664 and 390 × 844. Check enabled actions for full visibility on entry. The winning routes used by unit tests are in `src/solutions.test.ts`.

## Game checks

- In the opening lesson, locate Moon ink and the receiving cup together. Read Heat and Order on the card.
- In Case 01 choose Moon ink, Clock petal, Sun flake, Twilight bell, Wind knot and Ember key. Expect a failed pair review. B should show one excess Brilliance and two missing Resonance.
- Study the last drop. Look for eight triggered rules and the Heat sent to A. Close and reopen Notebook after scrolling. Reload during review and ensure both failed cups remain.
- Begin the second try, reload and check the first recipe is available. Confirm a practice miss still offers Undo.

## Device follow-up

Emulators do not establish physical reach or screen-reader speech. On a phone, test portrait play with browser controls visible and in installed mode. Check large type, focus order and spoken action labels, including disabled actions and costs.
