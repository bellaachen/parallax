## Verdict
**Needs decisions: 4.** The spec does not yet say how the save-conflict dialog interacts with "last saved wins", what the user sees when a save fails, how the dialog behaves after it has been answered, or what happens when the user acts while the dialog is open.

## Issues

### SG-1 · Conflict · "Last saved wins" vs the overwrite dialog
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Quote: "Before saving, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device loaded it. If it was, the dialog below is shown before anything is saved"
- Question for PM: When another device has reordered the Watchlist, should this device ask before saving (the dialog), or silently let its save win?
- Why it matters: If the dialog always appears for a reorder on another device, the "last saved wins" outcome only happens when the user clicks Overwrite. If the PM intends silent last-save-wins for reorders, engineering skips the check for reorder-only changes and QA tests a different flow. The rule also decides whether any change can be lost without the user's consent.
- Options: (a) Keep the dialog for every other-device change, including reorder-only; "last saved wins" applies only after Overwrite. (b) Show the dialog only when symbols were added or removed; reorder-only changes save silently with last-save-wins.
- Draft rule once decided: "If another device has changed this Watchlist since this device loaded it, saving a reorder shows the 'This Watchlist was changed on another device' dialog before anything is saved." (Reword for option b if chosen.)

### SG-2 · Gap · Save fails after the row has already moved
- Quote: "The row moves to the new position and the new order is saved."
- Quote: "A failure of a save that was replaced by a newer order is ignored; only the result of the latest save is shown."
- Question for PM: When the latest save fails (server error or connection lost after release), should the row stay in the new position, return to its original position, or show an error with a retry?
- Why it matters: If the row stays in the new position, the user sees an order that is not saved and will see the old order on another device or after reload. If the row snaps back with no message, the user may think the reorder was lost without knowing why. If an error is shown, engineering needs its wording and retry behaviour. The spec only covers connection drops during a drag, not after release.
- Options: (a) Row stays; show a non-blocking error with a Retry action. (b) Row returns to its previous position with an error message. (c) Row stays; retry silently in the background and show an error only after repeated failures.
- Draft rule once decided: "If saving the new order fails, the row returns to its previous position and the message 'Couldn't save the new order. Try again.' is shown." (Reword for the chosen option.)

### SG-3 · Gap · Dialog after Overwrite or Cancel
- Quote: "If it was, the dialog below is shown before anything is saved"
- Quote: "**Cancel**: nothing is saved; the reorder is discarded and the latest Watchlist from the user's account is loaded."
- Question for PM: After the user chooses Overwrite or Cancel, is this device treated as having the latest version, so the dialog does not appear again on the next reorder?
- Why it matters: If the device's "loaded" baseline is not updated, every later release shows the dialog again, even though the user has already decided. After Overwrite, the next reorder may prompt again for changes the user just overwrote. After Cancel, the reloaded list may differ from what the user saw, and engineering needs to know whether that reload resets the baseline. This decides how often the dialog appears and whether it can mislead the user.
- Options: (a) After either choice, this device's baseline is set to the latest saved state, and the dialog only reappears for a new change on another device. (b) The dialog reappears on every reorder until the device reloads the Watchlist.
- Draft rule once decided: "After the user chooses Overwrite or Cancel, the dialog is not shown again on this device unless the Watchlist changes on another device after that choice."

### SG-4 · Gap · Actions while the dialog is open or a save is pending
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "the dialog below is shown before anything is saved"
- Question for PM: While the Overwrite/Cancel dialog is open, can the user drag or release another row? If yes, what happens to the first pending reorder?
- Why it matters: The dialog is not a save in progress, so the spec's "latest order wins" rule does not cover it. If the user drags again while the dialog is open, engineering may save the second order, the first one, or both. QA would test different outcomes for the same action, and one of them could overwrite changes the user did not confirm.
- Options: (a) The dialog is modal; drag and other actions are blocked until the user chooses. (b) Drag stays enabled; a new release replaces the pending reorder and the dialog updates. (c) Drag stays enabled; a new release closes the dialog and Cancel is assumed.
- Draft rule once decided: "While the Overwrite/Cancel dialog is open, [chosen behaviour]."

## Engineering can decide
- When offline and a column sort is active, both tooltips could apply. Suggested default: show "Reconnect to reorder rows." because the connection state is the stronger block.
- A Watchlist with no saved custom order yet: its first reorder creates the custom order from the current visible order. Suggested default: use the displayed order at the moment of the first drag.

## Checked and fine
- Drag starts only from the handle, and clicking elsewhere still opens the chart.
- Reordering is disabled during a column sort, and clearing the sort restores the saved custom order.
- Offline disables handles, and a connection drop during a drag cancels it and restores the original position.
- Real-time bid/ask updates continue during a drag, and releasing outside the Watchlist cancels the drag.
- Scope is clear: desktop only, mobile and keyboard reordering out of scope, and each Watchlist keeps its own order.
