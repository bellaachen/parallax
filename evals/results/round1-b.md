## Verdict
Needs decisions: 1 — the spec covers drag, sort, offline, save failure and multi-device behaviour well; one rollback rule is unclear when a save fails after an earlier save was replaced.

## Issues
### SG-1 · Ambiguity · Which order to roll back to when the latest of several quick saves fails
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "If saving fails, the list returns to the order it had before the drag and shows the notification below."
- Question for PM: If the user makes drag 1 and then drag 2 before drag 1 has saved, and the save fails, should the list go back to the order before drag 2 or to the last order the server confirmed?
- Why it matters: if "before the drag" means before the last drag, engineering snapshots the list when each drag starts. After a failure the list still shows drag 1, which was never saved, so a reload shows a different order than the user saw. QA would expect drag 1 to stay on screen. If it means the last confirmed saved order, engineering tracks the server-confirmed order and rolls back both drags. QA would expect both changes undone, and the screen matches the account after a reload.
- Options: (a) Roll back to the last order confirmed as saved on the account, undoing every drag that wasn't saved. (b) Roll back only the latest drag and keep the earlier unsaved changes on screen.
- Draft rule once decided: If saving fails, the list returns to the last order successfully saved to the user's account, undoing all unsaved drags, and shows the "Watchlist Order Not Saved" notification.

## Checked and fine
- Save failure and retry: rollback, notification text and retry by dragging again are all defined.
- Timing and concurrency: saves that overlap (the latest one wins), two devices (the last save wins) and how other devices pick up the order (the next time the Watchlist loads, with no live update) are all stated.
- Interaction with existing features: when a column sort is active, reordering is turned off and a tooltip explains why. Clearing the sort brings back the saved order. Clicking a row still opens the chart.
- Live data and states: prices keep updating during a drag, and drag handles are turned off while offline, with a tooltip.
- Edge positions and scope: dropping a row outside the list cancels the drag, the auto-scroll zone is 40 px, each Watchlist keeps its own order, and mobile and keyboard reordering are out of scope.
