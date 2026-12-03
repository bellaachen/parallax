## Verdict
Needs decisions: 2. The spec does not say what happens when a save fails after the row has already moved, or what a reorder does to symbols that were added or removed on another device.

## Issues

### SG-1 · Gap · Reorder saved from a device with an out-of-date symbol list
- Quote: "The saved order is applied on every device the next time the Watchlist loads. Devices that already have the Watchlist open are not updated live."
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Question for PM: If a symbol was added or removed on another device, what should a reorder from an out-of-date device do to the Watchlist's contents?
- Why it matters:
  - If the save replaces the whole list with the order the device shows, engineering builds a full overwrite. QA then sees symbols deleted elsewhere come back, and symbols added elsewhere disappear.
  - If the save only changes the order of symbols that still exist, engineering builds a merge. QA then sees deleted symbols stay deleted and new symbols kept.
  - This is silent loss of user data, so it needs a decision.
- Options: (a) A reorder never adds or removes symbols. Symbols removed elsewhere stay removed, and symbols added elsewhere are kept and placed at the bottom. (b) The save is rejected if the Watchlist changed since it was loaded, the list reloads, and the user is told.
- Draft rule once decided: Saving a new order never adds or removes symbols: a symbol deleted on another device stays deleted, and a symbol added on another device is kept and placed at the bottom of the list.

### SG-2 · Gap · Save fails after the row has already moved
- Quote: "The row moves to the new position and the new order is saved."
- Question for PM: If the save fails (server error, timeout, or connection lost after release), should the row go back to its old position or stay where the user dropped it?
- Why it matters:
  - If the row stays with no message, engineering builds nothing extra. QA sees the screen show an order that is gone after reload, which misleads the user about what was saved.
  - If the row reverts with a message, engineering builds a rollback and an error state, and QA tests the failure path.
  - "Only the latest order is saved" adds a knock-on case. If an earlier save succeeds and the latest fails, the list must go back to the last successfully saved order. That follows from this decision.
- Options: (a) Revert to the last saved order and show an error message. (b) Keep the new order on screen, show a "not saved" indicator, and retry.
- Draft rule once decided: If saving the new order fails, the Watchlist returns to the last successfully saved order and shows the message "Couldn't save the new order. Please try again."

## Engineering can decide
- A symbol added to a Watchlist that already has a custom order could appear at the top or the bottom. Suggested default: bottom.
- "Offline" and "the connection drops" could mean the price feed is down or the API is unreachable. Suggested default: use the same connection status the platform already shows to the user.
- If a column sort is active and the platform is offline, two tooltips apply. Suggested default: show "Reconnect to reorder rows.", because clearing the sort alone would not make reordering possible.

## Checked and fine
- Drag started only from the handle, so the row click that opens the chart is unaffected.
- Release outside the list, and connection loss during a drag, both cancel and restore the original order.
- Column sort disables reordering, and clearing the sort restores the saved custom order.
- Simultaneous reorders of the same Watchlist on two devices: the spec states that last-saved wins.
- Live prices keep updating during a drag, and column sorting is the only thing that reorders rows, which is already blocked.
- Mobile apps and keyboard reordering are declared out of scope, so they are not raised.
