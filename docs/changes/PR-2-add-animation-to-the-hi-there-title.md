# PR-2

## Summary
Move the Hi there title to a random spot on click

## What changed
- `index.html`: the h1 now has a pointer cursor and a 0.6s `transform` transition; an inline script moves it on click to a random position inside the viewport via `translate`.
- `test/index.test.js`: new test for the click behaviour.

## Decisions
- Used a CSS transform so the move animates smoothly and layout (flex centring) is untouched.
- The resting position is captured on first click so repeated clicks mid-animation stay in bounds.
- The title's own size is subtracted so it stays fully visible.

## How each criterion is met
- Click moves title to a place in the viewport: test "clicking the message moves it to a random place within the viewport" (runs the page script against a stub h1, checks corners and mid positions are within the viewport and differ from the previous position).

## How to verify
Open `index.html` in a browser and click the title repeatedly; it glides to a new place each time. Run `npm test`.

## Tests
- Added 1 test. Before the implementation: failed (no script). After: `npm test` 3 pass, 0 fail.
- No lint/typecheck configured in the project.

## Docs updated
None needed (no README); this change note added.

## Open questions
None.
