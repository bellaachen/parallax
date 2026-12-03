## Verdict
**Needs decisions: 2.** The spec contradicts itself on when a reorder is saved, and the conflict dialog does not say what happens when it is dismissed without choosing a button.

## Issues

### SG-1 · Conflict · When is the new order saved: on release, or on Done?
- Quote: "User clicks Done to save the new order." (User Flow, step 6)
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button." (Saving Rules)
- Quote: "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened." (Leaving the Page)
- Question for PM: Is a reorder saved as soon as the row is released, or only when the user clicks Done?
- Why it matters: If saving happens on release, engineering builds an auto-save with its own conflict check and rollback on failure, and QA tests that a reorder survives leaving the page. If saving happens on Done, engineering builds a Done-triggered save, leaving the page discards unsaved reorders, and QA tests that a reorder is lost when the user navigates away without clicking Done. Both cannot be true, and the two builds differ in what the user loses.
- Options: (a) Auto-save on release. Done only exits or confirms the view. Leaving the page keeps saved reorders. (b) Save on Done. Release only previews the order. Leaving the page discards unsaved reorders, and the Saving Rules are rewritten to match.
- Draft rule once decided (option a): "Releasing a dragged row saves the new order to the user's account immediately. Leaving the page after a release keeps that saved order."

### SG-2 · Gap · What happens when the conflict dialog is dismissed, and can the user reorder while it is open?
- Quote: "Buttons: Overwrite / Cancel" (Notification: Watchlist Changed on Another Device)
- Quote: "Cancel: nothing is saved; the reorder is discarded and the latest Watchlist from the user's account is loaded." (Saving Rules)
- Question for PM: If the user closes the dialog with Esc, a close icon, or a click outside it, should that count as Cancel, and should the Watchlist stay locked until the user chooses?
- Why it matters: If dismissing the dialog is treated as Overwrite or as "save later", the other device's symbol changes are erased without the user choosing that. If the Watchlist stays reorderable while the dialog is open, a second release can start another save or be discarded by Cancel without the user knowing which change was lost.
- Options: (a) Dismissing counts as Cancel. The dialog is modal, and the Watchlist cannot be reordered until it is closed. (b) Dismissing keeps the reorder pending and the dialog reappears on the next release.
- Draft rule once decided (option a): "Closing the conflict dialog without choosing a button counts as Cancel. While the dialog is open, rows cannot be dragged."

## Engineering can decide
- Hovering a row while offline and with a column sort active: two tooltips apply ("Clear sorting to reorder rows." and "Reconnect to reorder rows."). Suggested default: show the sort tooltip, since reordering is unavailable for that reason first.
- The conflict check cannot reach the server (timeout or error before the dialog can be shown). Suggested default: nothing is saved and the "Couldn't save your Watchlist order" notification is shown, consistent with "before anything is saved".

## Checked and fine
- Reordering only from the drag handle, with row clicks still opening the chart.
- Releasing outside the Watchlist cancels the drag.
- Rapid successive releases: only the latest order is saved, and older failures are ignored.
- Save failure rolls back to the last successfully saved order and offers retry.
- Connection drop during a drag cancels it and returns the row to its original position.
- Column sort disables handles, and clearing the sort restores the saved custom order.
- Out-of-scope items (mobile reordering, keyboard reordering) are respected.
