# PR-1

## Summary
Add home page showing centred "Hi there!" message

## What changed
- `index.html`: static page with an `<h1>Hi there!</h1>` centred via flexbox on a full-height body.
- `test/index.test.js`, `package.json`, `.gitignore`.

## Decisions
- The branch held no earlier attempt (empty repo), so it was built from scratch as plain HTML with no dependencies.
- Flexbox centring with `margin: 0` on html/body so the centre is exact with no scrollbar offset.

## How each criterion is met
- Criterion 1: `home page shows the Hi there! message` and `message is centred horizontally and vertically in the full viewport` in `test/index.test.js`.

## How to verify
Open `index.html` in a browser; "Hi there!" sits at the centre. Run `npm test`.

## Tests
Added 2 node:test tests (check markup and centring CSS; no browser available). `npm test`: 2 passed.

## Docs updated
None needed (no README exists).

## Open questions
None.
