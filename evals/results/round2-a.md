## Verdict
Needs decisions: 2. The spec covers drag, sorting, offline and in-flight saves, but not what happens when the auto-save fails after the row has already moved, or when a stale device saves over a changed list.

## Issues
### SG-1 · Gap · Auto-save fails after the row has already moved
- Quote: "The row moves to the new position and the new order is saved." / "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Question for PM: When the save request fails while the platform is online (server error or timeout), does the row go back to its last saved position, or stay where the user dropped it?
- Why it matters: if the UI reverts, engineering builds a rollback to the last successfully saved order plus an error message, and QA tests that a failed save puts the row back and tells the user. If the UI keeps the new order, engineering builds a local pending state with retry, and QA tests that the order survives a failed save and is saved later. With neither stated, the user can see an order that is not saved, then lose it on the next load or on another device with no warning. This also settles the in-flight case: if the "latest order" save fails, the order rolls back to (or retries) the last saved order, not an intermediate one.
- Options: (a) Revert to the last successfully saved order and show an error. (b) Keep the new order on screen, retry in the background, and show an error only if retries fail.
- Draft rule once decided: If saving the new order fails, the Watchlist returns to the last successfully saved order and shows the message "Couldn't save the new order. Please try again."

### SG-2 · Ambiguity · "Order saved last wins" when the device's list is out of date
- Quote: "Devices that already have the Watchlist open are not updated live." / "If the same Watchlist is reordered on two devices, the order saved last wins."
- Question for PM: If device A has an out-of-date copy of the Watchlist (a symbol was added or removed on device B) and the user reorders on A, does A's save replace only the order, or the whole list of symbols?
- Why it matters: if "last wins" means the whole saved list, engineering sends the full list from A, and QA expects a symbol added on B to disappear (or a symbol removed on B to come back) — data loss users will notice. If it means order only, engineering saves positions for the symbols A knows about and keeps the current membership, and QA expects B's added symbol to stay (for example, at the bottom) and B's removed symbol to stay removed.
- Options: (a) Reordering changes order only; symbols added elsewhere are kept and placed at the bottom, symbols removed elsewhere stay removed. (b) The last saved list replaces everything, including which symbols are in it.
- Draft rule once decided: Reordering changes only the order of symbols, never which symbols are in the Watchlist; symbols added on another device since the Watchlist was loaded are kept at the bottom of the saved order.

## Checked and fine
- Interaction with column sorting: handles hidden, tooltip given, saved order restored when sort is cleared.
- Offline and connection drop: handles disabled with tooltip; a drop mid-drag cancels and restores the row.
- Double submits: releasing again while a save is in flight saves only the latest order.
- Live prices during drag and drop-outside-list cancel are both stated.
- Mobile and keyboard reordering are declared out of scope and were not raised.
