## Verdict
Needs decisions: 3. The spec describes two different save models, and it doesn't say what happens to symbols added or removed on another device, or which order is restored after a failed save.

## Issues

### SG-1 · Conflict · Does the order save on release or on clicking Done?
- Quote: "6. User clicks Done to save the new order."
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Question for PM: Is the order saved automatically on release, or only when the user clicks Done? The "Leaving the Page" rule ("Leaving the Watchlist page without clicking Done discards any reordering…") also depends on this answer.
- Why it matters: If it saves on release, engineering builds no Done button and the leaving-page rule goes away. QA tests that the order persists after leaving the page, and that the failure notification appears right after release. If it saves on Done, engineering builds a Done button and a pending-order state that is discarded on exit. QA then tests discard-on-leave, and there is no save failure until Done is clicked. In that case the "latest order wins while a save is in progress" and failure-rollback rules also need rewriting. With both versions in the spec, users could lose reorders they believe are saved.
- Options: (a) Auto-save on release. Remove step 6 and the "Leaving the Page" rule. (b) Save on Done. Remove the auto-save rules and rewrite the in-progress and failure rules around Done.
- Draft rule once decided: Releasing a row saves the new order to the account immediately; there is no Done button, and leaving the page never discards a reorder.

### SG-2 · Gap · Reordering on a device with stale symbols can overwrite changes made elsewhere
- Quote: "Devices that already have the Watchlist open are not updated live."
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Question for PM: If a symbol was added or removed on device A, and the user then reorders on device B (which still shows the old list), what should the saved Watchlist contain?
- Why it matters: If the save replaces the whole list, a symbol removed on A comes back and a symbol added on A disappears. Engineering builds a full overwrite, and QA tests that the Watchlist matches device B's list. If only the order is saved, A's additions and removals are kept. Engineering builds a merge, and QA tests that no symbols are lost or resurrected. The first reading silently deletes a user's symbols.
- Options: (a) Save order only. Symbols added elsewhere appear at the end, and removed symbols stay removed. (b) The whole list from the saving device wins.
- Draft rule once decided: Saving a new order never re-adds a symbol removed on another device or removes a symbol added on another device. Symbols missing from the saved order appear at the end of the list.

### SG-3 · Ambiguity · "The order it had before the drag" when saves overlap
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "If saving fails, the list returns to the order it had before the drag…"
- Question for PM: If the latest save fails, which order does the list go back to?
- Why it matters: Take the case where the user drags twice quickly (order A→B→C) and the save of C fails. If the list goes back to the order before the last drag, it shows B, which may never have been saved. Engineering builds a rollback to the previous on-screen state, and QA expects B. If it goes back to the last order the server confirmed, it shows A. Engineering tracks the last confirmed order, and QA expects A. The first reading can show an order that isn't actually saved. The same choice decides what happens when the earlier save (B) fails but the later one (C) succeeds.
- Options: (a) Return to the last successfully saved order. (b) Return to the order before the most recent drag.
- Draft rule once decided: If the latest save fails, the list returns to the last order that was successfully saved and shows the "Couldn't save your Watchlist order" notification once.

## Engineering can decide
- Where a newly added symbol appears once a custom order exists. Suggested default: at the end of the list.
- Connection drops during an active drag. Suggested default: cancel the drag and keep the original order.
- A column sort is active and the platform is offline, so two tooltips apply. Suggested default: show "Reconnect to reorder rows."
- A row is dropped back at its original position. Suggested default: no save request and no notification.

## Checked and fine
- Scope: desktop only, with mobile and keyboard reordering explicitly out of scope, and a separate order per Watchlist.
- The drag starts only from the handle, and clicking the row elsewhere still opens the chart.
- Releasing outside the list cancels the drag and keeps the original order, and auto-scroll has a defined 40 px threshold.
- Sorting: reordering is disabled while a column sort is active, there is a tooltip, and clearing the sort restores the saved order.
- Real-time bid/ask prices keep updating during the drag.
- Two-device reorders: last save wins, with no live sync to open devices.
- Save failure has a rollback, a notification with its text, and a retry path. Offline has disabled handles and a tooltip.
