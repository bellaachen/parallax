## Verdict
Needs decisions: 3 — the spec covers drag, sorting, saving, conflicts and offline well; what remains is what a stale device's save does to symbols changed elsewhere, and two timing/precedence edges that QA cannot test without a stated rule.

## Issues
### SG-1 · Gap · Saving an order from a device with a stale Watchlist
- Quote: "Devices that already have the Watchlist open are not updated live."
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Question for PM: If device A still shows an old version of the Watchlist (symbols added or removed on device B since it loaded) and the user reorders on A, what happens to the symbols A doesn't know about or still shows?
- Why it matters: if the saved order replaces the whole list as shown on A, engineering sends A's full row list and the server overwrites it, so QA would see a symbol added on B disappear (or a symbol removed on B come back) — data loss the user did not ask for; if the save only changes the order of symbols that still exist, engineering merges on the server (drop unknown IDs, append symbols missing from A's list), and QA checks that membership is unchanged. "Order saved last wins" covers two reorders, not a reorder racing an add/remove.
- Options: (a) A reorder never changes which symbols are in the Watchlist: symbols removed elsewhere are dropped from the saved order, symbols added elsewhere keep their server position at the end (b) Reject the save if the Watchlist changed since it was loaded, reload the latest Watchlist and show a notification asking the user to reorder again
- Draft rule once decided: Saving a new order never adds or removes symbols; symbols removed on another device are ignored, and symbols added on another device that this device has not loaded are placed at the bottom of the saved order.

### SG-2 · Gap · Save failure arriving while the user is mid-drag
- Quote: "If saving fails, the list returns to the last order successfully saved to the user's account (undoing every unsaved change) and shows the notification below."
- Question for PM: If a previous save fails while the user is already dragging another row, is the current drag cancelled immediately, or does the revert wait until the row is released?
- Why it matters: if the revert happens immediately, engineering cancels the active drag and snaps all rows back, and QA tests that the held row is dropped from the cursor; if it waits, engineering queues the revert until release and discards the drop that just happened, and QA tests that the drop is undone after release. Either way, the user's result differs from what they see while dragging.
- Options: (a) Cancel the active drag at once, revert to the last saved order and show the notification (b) Let the drag finish, then revert everything including that drop and show the notification
- Draft rule once decided: If a save fails while a row is being dragged, the drag is cancelled immediately, the list returns to the last successfully saved order, and the "Couldn't save your Watchlist order" notification is shown.

### SG-3 · Ambiguity · Which tooltip shows when offline and sorted at the same time
- Quote: "Hovering a row while a column sort is active shows the tooltip: \"Clear sorting to reorder rows.\""
- Quote: "While the platform is offline, drag handles are disabled and hovering a row shows the tooltip: \"Reconnect to reorder rows.\""
- Question for PM: When a column sort is active and the platform is offline, which tooltip is shown on hover?
- Why it matters: if offline wins, engineering checks connection first and QA expects "Reconnect to reorder rows."; if sorting wins, the order of checks is reversed and QA expects "Clear sorting to reorder rows." Both rules apply as written, so the test result is undefined.
- Options: (a) Offline tooltip takes priority (b) Sorting tooltip takes priority
- Draft rule once decided: When the platform is offline, hovering a row always shows "Reconnect to reorder rows.", even if a column sort is active.

## Checked and fine
- Failure after the UI changed: auto-save on release, revert to last successfully saved order, notification copy and retry path are all stated.
- Timing: releasing another row during an in-flight save saves only the latest order.
- Concurrency and scope: order is per Watchlist and per account; last save wins; other open devices are not updated live.
- Interaction with sorting: handles hidden, tooltip given, and clearing the sort restores the saved custom order.
- Live data and connection: prices keep updating during drag; drag cancels on disconnect or drop outside the list; mobile and keyboard reordering are out of scope.
