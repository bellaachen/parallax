## Verdict
Needs decisions: 2. The spec covers a save that never starts (offline) but not a save that fails after the row has already moved. It also doesn't say what a reorder on an out-of-date device does to symbols added or removed elsewhere.

## Issues

### SG-1 · Gap · Save fails after the row has already moved
- Quote: "The row moves to the new position and the new order is saved."
- Quote: "While the platform is offline, drag handles are disabled and hovering a row shows the tooltip: 'Reconnect to reorder rows.'"
- Question for PM: If the save fails after the user releases the row (server error, timeout, or connection lost mid-drag or mid-save), what does the user see and which order is shown?
- Why it matters:
  - If the new order stays on screen with no feedback, engineering builds no error handling. QA sees an order that disappears on the next load, and the user was misled into thinking it was saved.
  - If the row reverts and an error is shown, engineering builds rollback plus a message. QA tests that the failure returns the previous order and shows the error.
  - This also decides what "offline" means. The spec only covers offline before the drag starts, so it is unclear whether a failed save counts as offline.
- Options: (a) Revert to the last saved order and show an error message. (b) Keep the new order on screen, mark it "not saved", and retry automatically or on user action.
- Draft rule once decided: If saving the new order fails, the Watchlist returns to its last saved order and shows the message "Couldn't save the new order. Please try again."

### SG-2 · Gap · Reordering on an out-of-date device vs. symbols added or removed elsewhere
- Quote: "Devices that already have the Watchlist open are not updated live."
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Question for PM: Device B has the Watchlist open and is out of date. Device A has since added or removed a symbol. When the user reorders on B, should the symbol changes made on A be kept?
- Why it matters:
  - If the saved order replaces the whole list, engineering builds a full overwrite. A symbol added on A silently disappears, and one removed on A comes back. QA tests that the Watchlist ends up with B's old symbol set.
  - If the save only changes order, engineering builds a merge. Symbols added elsewhere are kept and placed at the bottom, and removed ones are ignored. QA tests that membership is unchanged after the reorder.
  - The spec's "last wins" rule only covers two reorders, so this case is undefined.
- Options: (a) Reorder never changes which symbols are in the Watchlist. Symbols missing from the saved order go to the bottom, and removed symbols are ignored. (b) If the Watchlist changed since the device loaded it, reject the save and reload the list.
- Draft rule once decided: Saving a new order never adds or removes symbols. Symbols added on another device after this device loaded the Watchlist appear at the bottom, and symbols removed on another device stay removed.

## Engineering can decide
- Where a newly added symbol appears in a custom-ordered Watchlist (top or bottom). Suggested default: bottom, consistent with "rows appear in the order the symbols were added".
- Which tooltip shows when a column sort is active and the platform is offline. Suggested default: the offline tooltip.
- Releasing a row at its original position. Suggested default: no save is triggered.

## Checked and fine
- Starting a drag only from the handle, with a click elsewhere still opening the chart.
- Column sort versus reordering: handles are hidden, a tooltip is shown, and clearing the sort restores the custom order.
- Two devices reordering the same Watchlist: last save wins, with no live update to open devices.
- Rapid successive releases during a save: only the latest order is saved.
- Release outside the Watchlist cancels the drag, and live prices keep updating during the drag.
- Mobile and keyboard reordering are declared out of scope, so they were not raised.
