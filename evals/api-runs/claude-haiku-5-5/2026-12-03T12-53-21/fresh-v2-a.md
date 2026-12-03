## Verdict
**Needs decisions: 3.** The spec covers the interaction rules well, but it does not say what the user sees or what gets stored when a save fails or when two saves overlap.

## Issues

### SG-1 · Gap · Save fails or never reaches the server after the row has moved
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Question for PM: When the save fails (server error, or the connection drops after release but before the save completes), should the row snap back to its previous position, stay in the new position with a warning, or retry silently?
- Why it matters: if the row stays moved with no warning, the user believes the order is saved, but after the next load it reverts on every device. If the row snaps back, the user sees their change undone with no explanation. QA has no expected result to test for either case. The "connection drops during a drag" rule covers only drops before release, so it does not answer this.
- Options: (a) Revert the row and show a brief error message (b) Keep the new position, show a "not saved" indicator and retry automatically (c) Keep the new position and retry silently with no user message
- Draft rule once decided: If saving the new order fails, the row returns to its previous position and an error message appears saying the order was not saved. (Adjust to the chosen option.)

### SG-2 · Ambiguity · What happens to an earlier save that is still in progress
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Question for PM: Should the earlier save request be cancelled or never sent, so that only the latest order reaches the server? Or may both requests be sent, with whichever response arrives last winning?
- Why it matters: if the earlier request is never sent, the server receives one request with the latest order. If both are sent and responses arrive out of order, the stored order can be the older one, even though the screen shows the newer one. Engineering and QA would test different server states.
- Options: (a) Hold the latest order and send it only after the in-flight save completes (b) Cancel the in-flight request and send the latest order (c) Send both and accept that the last response to arrive wins
- Draft rule once decided: If a row is released while an earlier save is still in progress, the server receives only the most recent order, and a late response from the earlier save does not replace it.

### SG-3 · Gap · Saved order when the symbol list changed on another device
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins." and "Devices that already have the Watchlist open are not updated live."
- Question for PM: When a device with a stale view saves an order, what does it save: the full list as it appears on that device, or only the moved row's position? If it saves the full list, what happens to symbols added or removed on another device since the page loaded?
- Why it matters: if the full stale list is saved, a symbol added on another device can be dropped from the saved order, and a symbol removed elsewhere can reappear. Either way the user loses a watchlist entry or its position without any action on their part.
- Options: (a) Save only the moved row's position and merge with the current server list (b) Save the full stale list and accept the overwrite (c) Reload the Watchlist before saving if its membership has changed
- Draft rule once decided: When a Watchlist is reordered, every symbol currently in that Watchlist keeps its place in the saved order, and no symbol added or removed on another device is lost or duplicated.

## Engineering can decide
- Sort active and offline at the same time, so both tooltips apply: Suggested default: show "Clear sorting to reorder rows." because the sort is the reason the handle is hidden.
- Releasing a row back in its original position: Suggested default: skip the save, since the order did not change.
- Watchlist with one row: Suggested default: hide the drag handle, since there is nothing to reorder.

## Checked and fine
- Drag starts only from the handle, and clicking elsewhere still opens the chart.
- Auto-scroll is defined with a 40 px threshold, and releasing outside the list cancels the drag.
- Bid/ask prices keep updating during a drag, including the dragged row.
- Each Watchlist keeps its own order, and clearing a column sort restores the saved custom order.
- A connection drop during a drag cancels it and returns the row to its original position.
