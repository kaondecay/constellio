# Daily Puzzle difficulty and forfeit update

## What will change
- Remove the duplicate white “Constellio” heading from Daily Puzzle.
- Replace latitude selection with Easy and Hard difficulty choices.
- Make Easy use constellations visible from 45° N and only daily puzzles with at most three intermediate constellations.
- Make Hard use every constellation with no path-length cap; each difficulty gets its own stable daily puzzle.
- Hide scoring while play is active and show it only after a completed game.
- Add a Forfeit game button that ends the attempt as DNF and reveals the solution.
- Replace the How to Play copy with the supplied rules.
- Lower the Madelyn site name in the shared top navigation for better alignment.

## Technical details
- Extend the puzzle picker with an optional maximum intermediate-step constraint while preserving deterministic daily generation.
- Add a forfeited state and display the optimal route on the globe and result panel.
- Reset play state when difficulty changes, without adding restart or undo controls.
- Verify the Daily Puzzle on desktop and mobile and confirm the app remains error-free.
