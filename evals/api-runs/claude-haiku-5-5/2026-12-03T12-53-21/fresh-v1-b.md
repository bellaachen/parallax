## Verdict
**Needs decisions: 3.** The spec covers the main drag flow well, but three behaviours will be built differently by different people: which tooltip shows when two conditions apply, what happens to the list when saves overlap or fail, and whether a stale device can overwrite another device's order.

## Issues

### SG-1 · Conflict · Two tooltips for the same hover
- Quote: "Hovering a row while a column sort is active shows the tooltip: "Clear sorting to reorder rows.""
- Quote: "While the platform is offline, drag handles are disabled and hovering a row shows the tooltip: "Reconnect to reorder rows.""
- Question for PM: When the platform is offline and a column sort is active, which tooltip should show on hover?
- Why it matters: If the sort message wins, engineering builds a check for sort first and QA tests "Clear sorting to reorder rows." offline. If the offline message wins, the user is told to reconnect, and QA tests "Reconnect to reorder rows." even though clearing the sort would also be needed. Either way, the user may fix only one of two problems.
- Options: (a) Offline message wins. (b) Sort message wins. (c) Show both lines in one tooltip.
- Draft rule once decided: When the platform is offline and a column sort is active, hovering a row shows only "<chosen message>".

### SG-2 · Gap · Failed or overlapping saves can revert the list to an order the user didn't see
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "If saving fails, the list returns to the order it had before the drag and shows the notification below."
- Question for PM: When a save fails after the user has made a later drag, which order should the list return to: the order before the failed drag, or the latest order the user dragged to?
- Why it matters: If the list returns to the order before the failed drag, the later drag the user made is silently undone, while the account may still hold a different order from an earlier successful save. If it returns to the latest drag, the notification says "Your changes weren't saved" while the account is not updated, so the user may think the on-screen order is stored. The same applies if the connection drops during a save: the spec's offline rule covers new drags but not a save already in flight.
- Options: (a) Revert to the last order confirmed as saved, and show the notification. (b) Keep the user's latest order on screen, show the notification, and retry automatically. (c) Keep the user's latest order on screen, show the notification, and require the user to retry manually.
- Draft rule once decided: If a save fails, the list shows <chosen order>, and the notification "Couldn't save your Watchlist order" appears. If a later drag was made while the save was in progress, that drag is <kept / undone> according to the chosen option.

### SG-3 · Gap · A stale device can silently overwrite another device's order
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Quote: "Devices that already have the Watchlist open are not updated live."
- Question for PM: When Device A still shows an old order and the user reorders a row there after Device B has saved a different order, should Device A's save replace the whole saved order, or only the position of the row that was moved?
- Why it matters: If the whole order is saved, Device A's stale view overwrites Device B's changes, and the user loses the order they set on Device B without any warning. If only the moved row is saved, the result depends on how the two changes combine, and engineering and QA need a rule for that too.
- Options: (a) Save the whole list order; the last save wins, as the spec says. (b) Save only the moved row's position and merge with the saved order. (c) Before saving, check whether the saved order changed since this device loaded it, and if so, reload it and ask the user to drag again.
- Draft rule once decided: When a row is released, the saved order is <chosen behaviour>, and a device with an outdated order does not overwrite changes saved from another device without <chosen behaviour>.

## Engineering can decide
- A symbol added to a Watchlist with a custom order: the spec doesn't say where it goes. Suggested default: append it to the bottom of the custom order.
- A drag starts from the handle: the user flow says "presses and holds," but the rules don't set a hold time or distance threshold. Suggested default: start the drag on the first movement after pressing the handle, with no hold delay.

## Checked and fine
- Scope is stated: desktop only, with mobile and keyboard reordering out of scope, and each Watchlist keeps its own order.
- Drag handle behaviour: a click elsewhere on the row still opens the chart, and releasing outside the Watchlist cancels the drag.
- Live prices: bid/ask keeps updating during the drag, including the dragged row.
- Column sort: it hides handles, disables reordering, and clearing it restores the saved custom order.
- Save failure: the notification text is given and the user can retry by dragging again.
