## Verdict
**Needs decisions: 3.** Your decisions resolve the save-conflict question (SG-1) and the post-dialog baseline (SG-3). Three issues remain: the dialog-open interaction (SG-4), the new question of whether adding or removing symbols also triggers the check (SG-5), and what the user sees when the latest save fails (SG-2).

## Earlier issues
- SG-1 · Conflict · "Last saved wins" vs the overwrite dialog: **Resolved.** The spec no longer contains "the order saved last wins". It now reads "Before every save, the platform checks… If it was, the dialog below is shown before anything is saved."
- SG-2 · Gap · Save fails after the row has already moved: **Still open.** The spec still says nothing about the latest save failing after release.
- SG-3 · Gap · Dialog after Overwrite or Cancel: **Resolved.** The spec now compares against "the version this device last loaded or last saved successfully", and Cancel loads the latest Watchlist, so the dialog does not reappear for the device's own choice.
- SG-4 · Gap · Actions while the dialog is open or a save is pending: **Still open.** The spec still does not say what a drag does while the dialog is open.

## Issues
### SG-4 · Gap · Drag while the Overwrite/Cancel dialog is open
- Quote: "the dialog below is shown before anything is saved"
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Question for PM: While the Overwrite/Cancel dialog is open, can the user drag or release another row? If yes, what happens to the reorder that triggered the dialog?
- Why it matters: The dialog is not a save in progress, so the "latest order" rule does not cover it. If the user drags again, engineering may save the second order, the first one, or both, and one outcome could overwrite changes the user did not confirm. QA would test different results for the same action.
- Options: (a) The dialog is modal; drag and other row actions are blocked until the user chooses. (b) Drag stays enabled; a new release replaces the pending reorder and the dialog updates. (c) Drag stays enabled; a new release closes the dialog and Cancel is assumed.
- Draft rule once decided: "While the Overwrite/Cancel dialog is open, [chosen behaviour]."

### SG-5 · Ambiguity · Does the check apply to adding and removing symbols?
- Quote: "Before every save, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered)"
- Quote: "**Cancel**: nothing is saved; the reorder is discarded and the latest Watchlist from the user's account is loaded."
- Question for PM: Should the other-device check and dialog also apply when the user adds or removes a symbol, not just when they reorder? If so, what does Cancel discard for an add or remove?
- Why it matters: If the check covers adds and removes, Cancel must discard an add or remove as well as a reorder, and the Cancel text is wrong as written. If it does not, a symbol added or removed on this device can overwrite a reorder or change made on another device with no warning, which is data loss. Engineering and QA would build and test different save paths.
- Options: (a) Yes, the check covers every Watchlist save. Cancel discards the pending change, whatever it was. (b) Only reorders are checked. Adds and removes save without the check.
- Draft rule once decided: (a) "Before any change to a Watchlist's symbols or order is saved, if another device changed it since this device last loaded or saved it, the dialog is shown; Cancel discards that change and loads the latest Watchlist." (b) "Adding or removing a symbol saves without the other-device check; only reorders are checked."

### SG-2 · Gap · Latest save fails after the row has already moved
- Quote: "The row moves to the new position and the new order is saved."
- Quote: "A failure of a save that was replaced by a newer order is ignored; only the result of the latest save is shown."
- Question for PM: When the latest save fails (server error or connection lost after release), should the row stay in the new position, return to its original position, or show an error with a retry?
- Why it matters: If the row stays, the user sees an order that is not saved and will see the old order on another device or after reload. If the row snaps back with no message, the user may think the reorder was lost without knowing why. The spec covers connection drops during a drag, not after release.
- Options: (a) The row stays; show a non-blocking error with a Retry action. (b) The row returns to its previous position with an error message. (c) The row stays; retry silently and show an error only after repeated failures.
- Draft rule once decided: "If saving the new order fails, the row returns to its previous position and the message 'Couldn't save the new order. Try again.' is shown." (Reword for the chosen option.)

## Engineering can decide
- When offline and a column sort is active, both tooltips could apply. Suggested default: show "Reconnect to reorder rows." because the connection state is the stronger block.
- A Watchlist with no saved custom order yet: its first reorder creates the custom order from the current visible order. Suggested default: use the displayed order at the moment of the first drag.

## Checked and fine
- Drag starts only from the handle, and the baseline now covers other-device changes, your decision on tabs as devices, and the reset after the device's own saves.
- Reordering is disabled during a column sort, and clearing the sort restores the saved custom order.
- Offline disables handles, and a connection drop during a drag cancels it and restores the original position.
- Real-time bid/ask updates continue during a drag, and releasing outside the Watchlist cancels the drag.
- Scope is clear: desktop only, mobile and keyboard reordering out of scope, and each Watchlist keeps its own order.
