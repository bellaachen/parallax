## Verdict
**Needs decisions: 3.** The spec contradicts itself on when the new order is saved, and it leaves two save-related behaviours undefined.

## Issues

### SG-1 · Conflict · When the new order is saved
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Quote: "User clicks Done to save the new order."
- Question for PM: Is the order saved when the user releases the row, or only when they click Done?
- Why it matters: If saved on release, engineering persists each drop and QA checks the order on another device right after a drop, with no Done click. If saved on Done, engineering holds the order in the page until Done and QA checks persistence only after Done. The Leaving the Page rule also changes: "Leaving … without clicking Done discards any reordering" is only true under the Done option. Under the release option, leaving keeps the order, and the rule would have to be removed.
- Options: (a) Save on release; remove the Done step and the discard rule. (b) Save on Done; the list is held until Done, and the save rules and failure handling apply to Done.
- Draft rule once decided (option a): "When the user releases a dragged row at a new position, the Watchlist order is saved to the user's account without any further action, and leaving the page does not undo it."

### SG-2 · Gap · Which order the list returns to when a queued save fails
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "If saving fails, the list returns to the order it had before the drag and shows the notification below."
- Question for PM: When the latest save fails, should the list return to the order before the most recent drag, or to the last order that was saved successfully?
- Why it matters: Suppose the user makes two drags, A then B, and A's save is still in progress when B is released. If the save of B fails, "the order before the drag" could mean the order before B (which may never have been saved) or the order before A (the last saved state). If the list shows an order that is not in the account, the user is misled about what is saved, and the next device load will show a different order from the one on screen. Engineering and QA would test different states after the failure.
- Options: (a) Return to the last successfully saved order. (b) Return to the order before the most recent drag, even if an earlier drag was never saved.
- Draft rule once decided (option a): "If a save of the Watchlist order fails, the list shows the last order that was saved successfully, and the notification 'Couldn't save your Watchlist order' is shown."

### SG-3 · Gap · Where a newly added symbol appears in a custom order
- Quote: "Rows appear in the order the symbols were added, and the only way to change the order is to remove and re-add symbols."
- Quote: "The saved order is applied on every device the next time the Watchlist loads."
- Question for PM: When a user adds a symbol to a Watchlist that has a saved custom order, should the new row appear at the top, at the bottom, or in the position it would have had under the old add-order?
- Why it matters: If the new row goes to the bottom, engineering appends it to the saved order, and QA expects it last. If it goes to the top, engineering inserts it at index 0, and QA expects it first. Under the add-order option, engineering has to keep add timestamps alongside the custom order, which is extra storage and a second ordering rule. Every add to a reordered Watchlist depends on this choice.
- Options: (a) Append to the bottom. (b) Insert at the top. (c) Keep the old add-order for new rows.
- Draft rule once decided (option a): "When a symbol is added to a Watchlist that has a custom order, the new row appears at the bottom of the list, and the saved order includes it."

## Engineering can decide
- When the platform is offline and the user hovers a row during a column sort, both tooltips apply ("Clear sorting to reorder rows." and "Reconnect to reorder rows."). Suggested default: show "Reconnect to reorder rows.", since reconnecting is required before any reorder is possible.

## Checked and fine
- Dragging starts only from the handle, so clicks elsewhere still open the chart.
- Auto-scroll threshold, release outside the list cancelling the drag, and live bid/ask updates during a drag are all specified.
- Column sort hides handles and disables reordering, and clearing the sort restores the saved custom order.
- Each Watchlist keeps its own order, and the scope excludes mobile and keyboard reordering.
- Offline disables handles, and the last-write-wins rule covers the same Watchlist reordered on two devices.
