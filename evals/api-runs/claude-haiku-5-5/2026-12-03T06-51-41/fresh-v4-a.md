## Verdict
**Needs decisions: 2.** The spec covers most drag, sort and connection behaviour, but it does not say what the user sees or what is saved when a save fails, or how the overwrite dialog interacts with a second release.

## Issues

### SG-1 · Gap · Save failure after the row has already moved
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Question for PM: When the save fails (server error, or connection drops after release), should the row stay in its new position or return to its previous one, and should the user see an error?
- Why it matters: If the row stays moved with no message, the user believes the order is saved on this device, but other devices and reloads show the old order. If the row snaps back with no message, the user may repeat the drag without knowing why. Engineering and QA would otherwise pick different behaviour. The same question applies to the pre-save check: if the check itself cannot reach the server, the spec does not say whether the save proceeds, is blocked, or shows the overwrite dialog. A connection that drops after release may also leave the outcome unknown, so the spec should say what the device shows then.
- Options: (a) Keep the new position and show an error with a retry action. (b) Revert to the previous position and show an error. Either way, state what happens when the check or the save cannot reach the server.
- Draft rule once decided: If saving a reordered Watchlist fails, the rows show [option a: the new order with an error message and a retry action / option b: the previous order with an error message], and the order is not shown as saved until the platform confirms the save.

### SG-2 · Gap · Overwrite dialog when a second row is released during a save
- Quote: "Before every save, the platform checks whether the Watchlist was changed on another device … the dialog below is shown before anything is saved"
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Question for PM: If the first save is still in flight when the second release triggers the dialog, and the user then clicks Cancel (or closes the dialog with Escape or the X), should the first save still complete?
- Why it matters: If the first save completes, the Cancel loads the latest account Watchlist and then the first order is written, so the user ends up with an order they just cancelled. If the first save is also cancelled, the user loses a reorder they had not cancelled. Engineering and QA would build different outcomes. The spec also does not say whether closing the dialog without a button counts as Cancel.
- Options: (a) Cancel discards every pending reorder and any in-flight save is not applied. Closing the dialog counts as Cancel. (b) Cancel discards only the reorder that triggered the dialog. An earlier save that already started still completes.
- Draft rule once decided: If the user cancels the overwrite dialog, [option a: all unsaved reorders are discarded and the latest account Watchlist is loaded / option b: only the reorder that triggered the dialog is discarded], and closing the dialog without a button is treated as Cancel.

## Engineering can decide
- The spec says to "press and hold" the handle, but gives no hold time, so a quick drag may or may not start. Suggested default: start the drag on mouse movement after press, with no hold delay.
- Clicking the drag handle without dragging is not covered; the spec only says clicking elsewhere opens the chart. Suggested default: a click on the handle does nothing.
- When a Watchlist is both column-sorted and offline, two hover tooltips could apply. Suggested default: show "Reconnect to reorder rows." because reordering is blocked for both reasons.

## Checked and fine
- Scope: desktop only, each Watchlist keeps its own order, and keyboard reordering is out of scope.
- Drag starts only from the handle; clicks elsewhere keep opening the chart; release outside the list cancels; auto-scroll is defined at 40 px.
- Real-time bid/ask updates continue during a drag; a newly added symbol goes to the bottom of the custom order.
- Column sort hides handles and blocks reordering, shows its tooltip, and restores the saved custom order when cleared.
- Overwrite dialog text and both button outcomes are defined; the latest save wins and only its result is shown; offline disables handles and a connection drop cancels the drag.
