## Verdict
Needs decisions: 1 — the row moves on screen as soon as it is released, but the spec never says what the user sees or what order is kept if the automatic save then fails.

## Issues
### SG-1 · Gap · Save fails after the row has already moved
- Quote: "The row moves to the new position and the new order is saved." / "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Question for PM: When the automatic save fails (server error, timeout, or connection lost before the save completes), should the row go back to its last saved position, or stay where the user dropped it?
- Why it matters: if the moved row stays put, engineering keeps the local order with no rollback, and QA expects the new order on screen but the old order after reload or on another device (the screen silently disagrees with the account); if the row reverts, engineering builds rollback plus an error message, and QA tests that the row snaps back and a message appears. With no rule, neither the error message nor the order after a failure can be tested, and the user may trust an order that was never saved.
- Options: (a) Revert to the last successfully saved order and show an error message (b) Keep the new order on screen, retry in the background, and show an error only if the retry also fails
- Draft rule once decided: If saving a new order fails (error, timeout, or connection lost before the save completes), the Watchlist returns to the last successfully saved order and shows the message "Couldn't save the new order. Please try again."; this also applies when the failed save was the latest of several quick reorders.

## Checked and fine
- Concurrency: two devices — last save wins; open devices are not updated live, and the order applies on next load.
- Timing: releasing another row while a save is in progress — only the latest order is saved.
- Live data: bid/ask prices of all rows, including the dragged row, keep updating during the drag.
- Interaction with sorting: handles hidden and a tooltip shown while a column sort is active; clearing the sort restores the saved custom order.
- States and scope: offline disables handles with a tooltip; dropping outside the list cancels; each Watchlist keeps its own order; mobile and keyboard reordering are out of scope.
