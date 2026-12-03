## Verdict
**Needs decisions: 4.** The core drag, sorting and save rules are clear, but the overwrite dialog and the save-failure path leave data-loss and misleading-message cases undefined.

## Issues

### SG-1 · Gap · Dismissing the overwrite dialog is not defined
- Quote: "Buttons: Overwrite / Cancel"
- Question for PM: If the user closes the dialog with the X, Esc, or a click outside it, should that count as Cancel (discard the reorder and reload the account's Watchlist), or should the dialog stay open until they choose?
- Why it matters: if dismissal counts as Cancel, engineering discards the reorder and reloads, and QA tests that the list reloads with no save. If dismissal leaves the dialog open or does nothing, engineering must add an extra state, and QA tests that the dialog persists. If dismissal saves, the other device's changes are overwritten without consent, and QA tests that the save reaches the account.
- Options: (a) Dismissal = Cancel (b) Dismissal keeps the dialog open until Overwrite or Cancel is chosen
- Draft rule once decided: Closing the overwrite dialog without choosing a button is treated as Cancel: nothing is saved, the reorder is discarded and the latest Watchlist is loaded.

### SG-2 · Ambiguity · Scope of the "changed on another device" check
- Quote: "the platform checks whether the Watchlist was changed on another device … since this device last loaded it or last saved it successfully" and "Applies to all of the user's Watchlists; each Watchlist keeps its own order."
- Question for PM: Should the conflict check look only at the Watchlist being reordered, or at all of the user's Watchlists?
- Why it matters: if per-Watchlist, a change to another list does not trigger the dialog, and Overwrite replaces only this list. If account-wide, the user sees the dialog for a list they did not change, and Overwrite could replace changes to other lists that the user never saw. QA would test different triggers for the same action.
- Options: (a) Per Watchlist: only changes to the list being reordered trigger the dialog (b) Account-wide: any change to any Watchlist triggers the dialog
- Draft rule once decided: The overwrite dialog appears only when the Watchlist being reordered was changed on another device since this device last loaded or saved it; changes to other Watchlists do not trigger it.

### SG-3 · Gap · Save result unknown after a dropped connection or timeout
- Quote: "If saving fails, the list returns to the last order successfully saved to the user's account … and shows the notification below."
- Question for PM: If the save request times out or the connection drops after the server may have received it, should the list show the "Couldn't save" message and revert, or should it re-check the account and show the server's actual order?
- Why it matters: if the list reverts and shows "Couldn't save" while the account already has the new order, the user sees a false failure, and the next drag may trigger an overwrite dialog against this device's own change. If the device re-checks the account, engineering needs a re-fetch step after timeouts, and QA must test a timeout where the server did save.
- Options: (a) Revert and show "Couldn't save" on any failure, including timeouts (b) On timeout or dropped connection, re-fetch the account and show its actual order, showing "Couldn't save" only if the server confirms no save
- Draft rule once decided: If a save times out or the connection drops mid-request, the list reloads the order stored in the user's account and shows the "Couldn't save" notification only if the account does not contain the new order.

### SG-4 · Gap · Input while the overwrite dialog or a save is pending
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Question for PM: While the overwrite dialog is open, can the user keep dragging rows? If yes, what happens to the dialog when a newer reorder is released?
- Why it matters: if the dialog stays open and the user reorders again, the dialog may answer Overwrite for an order the user has already replaced, or the conflict check may run twice. If dragging is blocked during the dialog, engineering disables the list and QA tests that drag is blocked. Both readings change what is saved.
- Options: (a) Block dragging while the overwrite dialog is open (b) Allow dragging; a new release closes the dialog and runs the conflict check again
- Draft rule once decided: While the overwrite dialog is open, the Watchlist cannot be reordered. (Or, if the alternative is chosen: a new release closes the open dialog and the conflict check runs again for the new order.)

## Engineering can decide
- Offline tooltip wording and placement on touch-free desktop: suggested default is the same tooltip as the sort tooltip, shown on row hover.
- Adding a symbol while a column sort is active: suggested default is to place it at the bottom of the saved custom order, since the sort is not applied to the saved order.
- Whether a dragged row that is off-screen during auto-scroll keeps updating its prices: suggested default is yes, as the spec already requires for all rows.

## Checked and fine
- Drag start is limited to the handle, and row click keeps opening the chart.
- Releasing outside the list and a connection drop both cancel the drag and restore the original position.
- Column sort hides handles and reordering; clearing the sort restores the saved custom order.
- Offline state disables handles and shows the reconnect tooltip.
- Each browser tab counts as a separate device for the conflict check.
- Concurrent saves: only the latest order is saved, and failures of replaced saves are ignored.
