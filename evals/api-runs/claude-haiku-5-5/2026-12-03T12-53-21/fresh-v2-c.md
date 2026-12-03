## Verdict
**Needs decisions: 3.** The spec contradicts itself on whether reordering saves on release or on Done, and two data-related behaviours are undefined.

## Issues

### SG-1 · Conflict · When the new order is saved: on release or on Done
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Quote: "User clicks Done to save the new order." (User Flow, step 6)
- Quote: "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened."
- Question for PM: Is the order saved on each release, or only when the user clicks Done? If it saves on release, what does Done do, and should leaving the page without Done undo saved changes?
- Why it matters: if saved on release, engineering persists each drop and QA expects the order on another device after release, with no Done click. The "discard on leave" rule then has nothing to discard. If saved on Done, engineering holds the order in memory until Done, and QA expects a closed tab to lose the reorder. The save-failure rule and the "latest save wins" rule also depend on which trigger applies.
- Options:
  (a) Save on each release; Done only closes the reorder mode. Leaving the page keeps saved changes.
  (b) Save only on Done; releases are local until Done; leaving the page discards them.
- Draft rule once decided (option a): "Releasing a dragged row saves the full Watchlist order to the user's account immediately, and clicking Done only exits reorder mode without changing the saved order."

### SG-2 · Gap · Where a newly added symbol appears in a custom-ordered Watchlist
- Quote: "Rows appear in the order the symbols were added, and the only way to change the order is to remove and re-add symbols." (Background)
- Quote: "The saved order is applied on every device the next time the Watchlist loads."
- Question for PM: When a user with a custom order adds a symbol, should it go to the top, the bottom, or the position it would have had under the old add-order?
- Why it matters: if the new symbol goes to the bottom, engineering appends it and QA expects it at the end. If it goes to the top, engineering prepends it and QA expects it first. Either way a row can appear somewhere the user did not expect and may miss a price move while scanning. The spec also does not say what happens when a symbol is removed from a custom-ordered list, which affects the saved order record.
- Options:
  (a) New symbols are added at the bottom of the custom order.
  (b) New symbols are added at the top of the custom order.
- Draft rule once decided: "A symbol added to a Watchlist with a saved custom order appears at the bottom of that order. Removing a symbol removes it from the saved order without changing the position of other rows."

### SG-3 · Gap · What a device saves when its view is out of date
- Quote: "Devices that already have the Watchlist open are not updated live."
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Question for PM: When a device with a stale view releases a row, should it save its full displayed order, or only the moved row's new position?
- Why it matters: if the full displayed order is saved, a stale device silently reverts another device's reorder, and QA would expect the first device's change to be lost. If only the moved row is saved, the other rows keep the server's order and QA would expect a mixed result. Both readings satisfy the current text, so the user may lose a reorder without knowing it.
- Options:
  (a) Save the full displayed order (last save overwrites everything).
  (b) Save only the moved row's position and keep the server's order for other rows.
  (c) Reload the latest saved order before the drag starts, and warn if it has changed.
- Draft rule once decided (option a): "Each save replaces the full saved order for that Watchlist with the order shown on the device that released the row."

## Engineering can decide
- Offline and sorted at the same time: both tooltips ("Reconnect to reorder rows." and "Clear sorting to reorder rows.") could apply on hover. Suggested default: show the offline tooltip, since reconnecting is required before any reorder can happen.

## Also worth deciding
- None.

## Checked and fine
- Dragging starts only from the handle, and clicking elsewhere still opens the chart.
- Dragged rows and all other rows keep updating prices during the drag. Auto-scroll is set at 40 px.
- Releasing outside the Watchlist cancels the drag. A dropped connection cancels the drag and returns the row to its place.
- A column sort hides the handles and blocks reordering. Clearing the sort restores the custom order.
- A failed save reverts to the last successfully saved order, shows the notification, and allows retry.
- Each Watchlist keeps its own order, and desktop web is the only platform in scope.
