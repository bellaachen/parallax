## Verdict
Needs decisions: 2. The saving rules leave two situations open where the screen or the account could end up different from what the user expects.

## Issues

### SG-1 · Gap · Reordering from a stale device can undo changes made on another device
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Quote: "Devices that already have the Watchlist open are not updated live."
- Question for PM: When a device with an out-of-date list saves a new order, should that save be able to bring back symbols removed elsewhere, or drop symbols added elsewhere?
- Why it matters:
  - **Reading A (the save replaces the whole list):** Engineering saves the full list as the device sees it. QA finds that a symbol removed on Device B reappears, or a symbol added on Device B disappears, after Device A reorders. That is silent loss of the user's changes.
  - **Reading B (the save only sets the order):** Engineering applies the saved order to the symbols currently on the Watchlist. Symbols deleted elsewhere are ignored, and symbols added elsewhere keep their place at the end. QA tests that a stale reorder never adds or removes symbols.
- Options: (a) A reorder only changes order and never adds or removes symbols. (b) The last save replaces the whole Watchlist, as it does today.
- Draft rule once decided: Saving a new order only changes the position of symbols already on the Watchlist; symbols added or removed on another device are never restored or removed by a reorder, and symbols the saved order doesn't mention are placed at the end.

### SG-2 · Ambiguity · A failed save while a newer order is waiting
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "If saving fails, the list returns to the last order successfully saved to the user's account (undoing every unsaved change)"
- Question for PM: If the first save fails after the user has already dropped a second row, is the second order still sent, or does the list roll back immediately and discard it?
- Why it matters:
  - **Reading A (the newer order is still sent):** Engineering sends the latest order after the failure. The list keeps showing the newer order, and it rolls back only if that save also fails. QA tests save 1 failing and save 2 succeeding, with no error shown and the account matching the screen.
  - **Reading B (roll back at once):** Engineering reverts every unsaved change on the first failure and cancels the queued save. QA tests that the list reverts and the error appears, and that no second request is sent.
  - If the queued save is sent anyway under Reading B, the screen shows the old order while the account holds the new one, so the user is misled about what was saved.
- Options: (a) A failed save doesn't cancel a newer waiting save; roll back only if the latest save fails. (b) Any failure rolls back everything unsaved and cancels the waiting save.
- Draft rule once decided: If a save fails while a newer order is waiting to be saved, the newer order is still saved; the list keeps showing the newer order and reverts to the last successfully saved order, with the "Couldn't save your Watchlist order" notification, only if that save also fails.

## Engineering can decide
- Where a newly added symbol appears once a custom order exists. Suggested default: at the bottom, which matches today's "order added" behaviour.
- Which edge the 40 px auto-scroll zone is measured from when the list is taller than the window. Suggested default: the visible edges of the list's scroll container.
- Releasing a row in its original position. Suggested default: no change and no save request.

## Checked and fine
- **Scope:** desktop only, mobile and keyboard reordering out of scope, and each Watchlist keeping its own order are all clear.
- **Drag start versus row click:** dragging only from the handle, with the row click still opening the chart.
- **Column sort:** handles hidden, tooltip shown, and the saved custom order restored when the sort is cleared.
- **Live prices:** they keep updating during the drag, including on the dragged row.
- **Connection loss:** the drag is cancelled mid-drag, and a drop followed by a failed save is covered by the save-failure rule.
- **Multi-device behaviour:** last save wins, and open devices are not updated live.
- **Failure messaging:** the notification title and description are defined, and the user can retry by dragging again.
