## Verdict
Needs decisions: 2 — the spec is thorough, but two rules decide whether another device's or tab's changes get overwritten without warning. One is a conflict between "last save wins" and the conflict dialog. The other is that "another device" is undefined.

## Issues
### SG-1 · Conflict · "Last save wins" vs. the "changed on another device" dialog
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Quote: "Before saving, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device loaded it. If it was, the dialog below is shown before anything is saved"
- Question for PM: When device B saves a reorder after device A has already saved one, should B's order silently replace A's, or should B always get the "This Watchlist was changed on another device" dialog first?
- Why it matters: Under "last save wins", engineering saves B's order without a check, and QA expects B's order on reload with no dialog. Under the dialog rule, engineering runs a version check before every save. QA then expects the dialog, and if the user picks Cancel, A's earlier order is kept, so the last save does not win. The same test (reorder on A, then reorder on B without reloading) passes under one rule and fails under the other. The two rules can only both hold if "last save wins" is meant just for the race where both saves pass the check at the same moment, and the spec doesn't say that.
- Options: (a) The dialog rule applies to every save. Narrow "last save wins" to the case where two saves pass the check at the same time, or delete it. (b) Reorder-only conflicts save silently with last save wins, and the dialog appears only when symbols were added or removed on the other device.
- Draft rule once decided: Before any save, if the Watchlist has changed in the account since this device last loaded or saved it, the "Watchlist Changed on Another Device" dialog is shown. "Last save wins" applies only when two saves pass this check at the same moment.

### SG-2 · Ambiguity · Does "another device" include another tab or window on the same computer?
- Quote: "Before saving, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device loaded it."
- Question for PM: Should two browser tabs or windows on the same computer count as different devices for the conflict check?
- Why it matters: If "device" means each open copy of the Watchlist (tab or session), engineering compares a Watchlist version that each tab keeps. A symbol added in tab 2 then triggers the dialog when tab 1 saves, and QA tests that. If "device" means a physical device or browser, engineering compares device IDs. Tab 1 then saves without a dialog, and its order can drop or overwrite the symbol tab 2 just added, so the user loses data with no warning. QA would then expect no dialog between tabs.
- Options: (a) Every tab or window counts as a separate device for the check. (b) Only different physical devices or browsers count, and the spec states what happens to symbols added in another tab.
- Draft rule once decided: The conflict check compares against the Watchlist version this tab or window last loaded or saved. A change made in any other tab, window or device triggers the dialog.

## Engineering can decide
- What the check compares against after this device saves or picks Overwrite: the literal "since this device loaded it" would show the dialog again on the next drag. Suggested default: after each successful save from this device, the comparison point resets to the version just saved.
- The conflict check itself fails, for example from a network error. Suggested default: treat it as a failed save (roll back to the last saved order and show "Couldn't save your Watchlist order").
- The row is released at its original position. Suggested default: don't send a save.
- Offline and a column sort are both active, so two tooltips apply. Suggested default: show "Reconnect to reorder rows."
- The user tries to drag while the conflict dialog is open. Suggested default: the dialog is modal, so no drag can start until the user picks Overwrite or Cancel.

## Checked and fine
- Failed save after the row has already moved on screen: the list rolls back to the last saved order, shows a notification, and the user retries by dragging again.
- New drags while a save is still in progress: only the latest order is saved, and failures of replaced saves are ignored.
- Live prices during a drag, auto-scroll (40 px from the top or bottom edge) and a release outside the list are all specified.
- How reordering works with column sorting (disabled while a sort is active, with a tooltip, and the custom order comes back when the sort is cleared) and with adding symbols (new symbols go to the bottom).
- Offline and the connection dropping mid-drag are covered. Mobile and keyboard reordering are out of scope, so they were not raised.
