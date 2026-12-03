## Verdict
Needs decisions: 2. The spec does not say what happens when the automatic save fails, and it does not say what a stale device saves when it overwrites another device's changes.

## Issues

### SG-1 · Gap · Save fails or connection drops after the row has moved
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Question for PM: If the save does not reach the server (network error, server error, or the platform goes offline during the drag or just after release), what should the user see, and should the new order stay on screen?
- Why it matters: If engineering keeps the new order on screen and retries silently, the user believes the order is saved when it is not, and it reverts on the next load on any device. If engineering reverts the row and shows an error, the user loses the change and must redo it. QA cannot test either outcome until one is chosen. The spec's offline rule covers only handles and hover, not a drop during an active drag. Overlapping saves can also return out of order, so the spec should say which response counts.
- Options: (a) Keep the new order on screen, retry automatically, and show a visible "not saved" notice until a save succeeds. (b) Revert the row to its previous position and show an error the user can dismiss. (c) Something else you specify.
- Draft rule once decided: If the order cannot be saved, the Watchlist shows the [option chosen] and the saved order is not changed. A save is only considered complete when the server confirms it, and a late response from an earlier save never replaces a later one.

### SG-2 · Ambiguity · What a stale device saves when it overwrites another device
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Question for PM: When a device that has been open for a while saves a new order, should that save send the entire list as it appears on that device, or only the moved row's new position?
- Why it matters: If the whole list is sent, a device with a stale view can silently drop a symbol that was added or removed on another device, and it can also undo reorders made elsewhere. If only the moved row's position is sent, the server merges the change and the other device's edits survive. Engineering builds different save logic depending on the answer, and QA's test for "last wins" changes: one test checks that all symbols survive, the other checks only the order.
- Options: (a) Send only the moved row's position and merge with the server's current list. (b) Send the full list, and if the server list has changed since the device loaded it, reload the Watchlist and ask the user to repeat the move. (c) Send the full list as-is and accept that a stale device can drop symbols.
- Draft rule once decided: When a row is moved, only the symbols shown on this device are reordered. Symbols added or removed on another device since this device loaded the Watchlist are kept in the saved list.

## Engineering can decide
- Symbols added while a custom order is saved: they are added at the end of the list. Suggested default: append to end, since the spec does not say where they land.

## Checked and fine
- Drag starts only from the handle, so clicking elsewhere still opens the chart.
- Releasing outside the Watchlist cancels the drag and keeps the original order.
- Column sorts hide handles and block reordering, and clearing the sort restores the saved order.
- Each Watchlist keeps its own order.
- Bid/ask prices keep updating during a drag.
- Mobile and keyboard reordering are explicitly out of scope.
