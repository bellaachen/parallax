## Verdict
**Needs decisions: 3.** The spec covers most drag, sort and offline behaviour, but three open questions would make engineering and QA build different things for saving and for adding rows.

## Issues

### SG-1 · Conflict · Failed save when a newer release is queued
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "If saving fails, the list returns to the last order successfully saved to the user's account (undoing every unsaved change)"
- Question for PM: If save A fails while a newer order B is waiting to be saved, should the list revert to the order before A and drop B, or keep B on screen and retry it?
- Why it matters: If the list reverts, engineering discards B and QA expects the pre-A order after failure. If B is kept, engineering retries B and QA expects B to stay visible. The user's last move is either kept or silently lost.
- Options: (a) Revert to the last saved order and discard B. (b) Keep B on screen, retry it, and revert only if the retry fails.
- Draft rule once decided: If a save fails and the user has made a later reorder, the list shows [the option's result] and the "Couldn't save your Watchlist order" notification appears.

### SG-2 · Gap · Connection drop or tab close after release but before the save completes
- Quote: "The new order is saved to the user's account automatically when the row is released"
- Quote: "If the connection drops during a drag, the drag is cancelled and the row returns to its original position."
- Question for PM: If the connection drops or the user closes the tab after releasing a row but before the save is confirmed, should the new order be queued and sent on reconnect, or treated as a failed save?
- Why it matters: The drag-cancel rule covers only the drag itself, not the save. If queued, engineering must persist the pending order locally and QA must test reconnect. If failed, the list reverts and shows the notification, and the user might think the change was saved when it was not.
- Options: (a) Queue the order and send it on reconnect, showing it as pending until confirmed. (b) Treat it as a failed save: revert and show the notification.
- Draft rule once decided: If the connection drops after a row is released and before the save is confirmed, [the option's result] and the user is told whether the order was saved.

### SG-3 · Gap · Where a newly added symbol appears in a custom order
- Quote: "Rows appear in the order the symbols were added, and the only way to change the order is to remove and re-add symbols."
- Quote: "each Watchlist keeps its own order."
- Question for PM: Once a user has a custom order, where should a symbol they add appear: at the bottom, at the top, or at the position they last dragged it to?
- Why it matters: This affects every user who reorders and then adds symbols. Engineering must choose an insert position for new rows, and QA cannot verify where a new row should land. The current wording suggests bottom, but the spec does not say so.
- Options: (a) Add to the bottom. (b) Add to the top. (c) Add at the position of the last reorder.
- Draft rule once decided: When a symbol is added to a Watchlist with a custom order, it appears [the option's position] and the saved order is updated to include it.

## Engineering can decide
- When offline and a column sort is active, both tooltips apply. Suggested default: show "Reconnect to reorder rows." because the connection state is the more basic blocker.
- Auto-scroll speed while the row is held within 40 px of the list edge. Suggested default: a speed that reaches the end of a long list in about two seconds.
- Placeholder line styling and drag-handle visibility animation. Suggested default: match the existing row hover style.

## Checked and fine
- Dragging starts only from the handle, and clicking elsewhere still opens the chart.
- Releasing outside the Watchlist cancels the drag and keeps the original order.
- Bid/ask prices keep updating during a drag, including for the dragged row.
- Column sort hides handles and disables reordering. Clearing the sort restores the saved custom order.
- Offline disables handles and shows the reconnect tooltip.
- Two-device conflicts are covered by "the order saved last wins". Keyboard reordering and mobile are declared out of scope and were not raised.
