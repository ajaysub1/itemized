# Itemized

One receipt a day. Guess whose it is.

## Files

- `index.html`: the whole game. Launch date and point values are at the top of the script.
- `names.js`: the suggestions shown while typing, by category.
- `receipts.js`: the receipts, scrambled so answers aren't readable at a glance. Made by `build.mjs`, so don't edit it by hand.
- `receipts-source.json`: the readable receipts, with answers. Git ignores this file so it stays private. Keep your own backup.

## Add a receipt

1. Add it to `receipts-source.json` with 7 items, from vague to obvious. Each item is `[quantity, "text", price, "explanation"]`.
2. Make sure the answer is in the right category in `names.js`, along with names that start the same way. The build step checks this.
3. Run `node build.mjs`.
4. Push `receipts.js` and `names.js`.

The tester passcode is stored as a hash in `PASS`, near the top of the script in `index.html`. It keeps casual players out, but it is not real security.

## Daily receipts

A daily receipt also has a `date` (like `2027-01-14`) and a `today` line saying why it fits that date. It plays on that day only. When there is no receipt for a date, the game uses one of the undated ones.

A new category needs its own list in `names.js`.
