## Verdict
Needs decisions: 2. The spec contradicts itself on two points: when the order is saved (on release or on Done), and what happens when two devices reorder the same Watchlist (last save wins silently, or a confirmation dialog). Engineering and QA would build and test different behaviour for each.

## Issues
### SG-1 · Conflict · Save on release vs. save on Done
- Quote: "6. User clicks Done to save the new order."
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Question for PM: Is the new order saved automatically on each release, or only when the user clicks Done?
- Why it matters: if it saves on release, engineering builds a save call (with the conflict check, in-flight replacement and failure rollback) on every drop and no Done button. QA checks that a reorder survives a page reload with no further action. If it saves on Done, engineering builds an edit mode with a Done button and one save at the end. QA checks that a reorder is lost when the user leaves without Done. The knock-on: "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened" only makes sense under save-on-Done. Under save-on-release it would wrongly discard orders already saved. The in-flight rule ("If the user releases another row while a previous save is still in progress…") and the failure rule ("undoing every unsaved change") are written for save-on-release, so choosing Done would mean rewriting them too.
- Options: (a) Save automatically on each release; remove step 6 and the "Leaving the Page" rule. (b) Save only on Done; remove "there is no separate Save button" and rewrite the in-flight and failure rules for a single save.
- Draft rule once decided: The order is saved to the user's account each time a row is released; there is no Done or Save button, and leaving the page never discards an order that was released.

### SG-2 · Conflict · Two devices: silent last-write-wins vs. confirmation dialog
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Quote: "Before saving, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device loaded it. If it was, the dialog below is shown before anything is saved"
- Question for PM: When this device saves after the same Watchlist was changed on another device, should the save silently overwrite, or should the "changed on another device" dialog appear first?
- Why it matters: if last-write-wins is silent, engineering saves with no version check. QA reorders on device A, then on device B, and expects B's order with no prompt. If the dialog rule applies, engineering adds a version or timestamp check before each save. QA expects the dialog on B, and expects B's order only after Overwrite. This matters because Overwrite also replaces symbols added or removed on the other device. A silent save could delete or restore symbols without the user knowing. The knock-on: if the dialog stays, "since this device loaded it" needs to say whether the baseline moves forward after this device saves successfully. If it does not, the dialog would reappear on every later drag until the page is reloaded.
- Options: (a) Keep the dialog. Remove "the order saved last wins", or reword it as "after Overwrite, this device's Watchlist wins". The check compares against the version this device last loaded or successfully saved. (b) Silent last-write-wins; remove the check and the dialog.
- Draft rule once decided: Before each save, if the Watchlist changed on another device since this device last loaded or successfully saved it, the "This Watchlist was changed on another device" dialog is shown and nothing is saved until the user chooses Overwrite or Cancel.

## Engineering can decide
- Releasing a row at its original position: whether a save (and conflict check) still fires. Suggested default: no save and no check.
- Drags while the conflict dialog is open, or while a save is held back by it. Suggested default: the dialog is modal and drag handles are disabled until it is dismissed.
- If the conflict check request itself fails (network or timeout). Suggested default: handle it like a failed save (roll back and show "Couldn't save your Watchlist order").

## Checked and fine
- Interaction with column sorting: handles hidden, tooltip given, and clearing the sort restores the saved custom order.
- Live prices during a drag: all rows, including the dragged one, keep updating.
- Failed and overlapping saves: only the latest save's result is shown, and failure rolls back to the last order saved to the account, with a notification.
- Offline: handles disabled with a tooltip, and a connection drop mid-drag cancels the drag and restores the position.
- Scope and new symbols: each Watchlist keeps its own order, new symbols go to the bottom, other devices update on next load, and mobile and keyboard reordering are out of scope.
