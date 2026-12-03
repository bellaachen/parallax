## Verdict
**Needs decisions: 4.** The spec is clear on drag mechanics, sorting and connection behaviour, but the multi-device save rules contradict each other and leave the detection logic and concurrent-save behaviour undefined. Each of these can lose or misplace a user's Watchlist data.

## Issues

### SG-1 · Conflict · "Last saved wins" vs. the change-check dialog
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Quote: "Before saving, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device loaded it. If it was, the dialog below is shown before anything is saved"
- Question for PM: When a second device saves a reorder over a change made on another device, should the user always be asked first (the dialog), so "last wins" only happens after they choose Overwrite? Or should the order be saved silently when the change is only a reorder?
- Why it matters: If the dialog always appears, "last wins" only happens when the user clicks Overwrite, and QA must test the dialog on every reorder-after-change. If reorders skip the dialog, engineering builds a silent overwrite for reorder-only changes and QA tests that the other device's order is replaced without warning. Both readings mean different builds.
- Options: (a) Always show the dialog when the Watchlist changed elsewhere, including reorder-only changes; "last wins" applies only after Overwrite. (b) Show the dialog only when symbols were added or removed; reorder-only changes save silently and the last save wins.
- Draft rule once decided: "If the Watchlist was changed on another device since this device loaded it, saving a reorder first shows the 'This Watchlist was changed on another device' dialog; the order is saved only after the user chooses Overwrite."

### SG-2 · Ambiguity · What counts as "changed on another device"
- Quote: "the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device loaded it."
- Question for PM: How should the platform decide that the Watchlist changed: any saved write since this device loaded it (even one that left the order identical), or only a difference in the actual symbols and order?
- Why it matters: If any write counts, the dialog appears when nothing visible changed, and the user is warned about overwriting nothing. If only content differences count, the detection must compare the list contents, and a change that was reverted on the other device is not flagged. If the check misses a real change, saving overwrites another device's added or removed symbols without the dialog. That is data loss.
- Options: (a) Compare a version marker saved with the Watchlist (any write counts). (b) Compare the symbols and order against what this device loaded.
- Draft rule once decided: "The dialog appears only when the saved Watchlist's [version / symbols and order] differs from the version this device loaded."

### SG-3 · Gap · Earlier save finishing after a newer save
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "only the result of the latest save is shown."
- Question for PM: When a newer reorder is released while an earlier save is still in flight, should the earlier request be cancelled, or may it complete after the newer one?
- Why it matters: If the earlier request is cancelled, the account ends with the newest order and the screen matches. If it can complete last, the account keeps the older order while the screen shows the newer one, and the user is told nothing. QA can only check this with a slow network, and engineering must decide whether to cancel or sequence the requests.
- Options: (a) Cancel or ignore the earlier request; only the newest order is ever written. (b) Send requests in order and wait for each to finish before sending the next; the account always ends with the newest order.
- Draft rule once decided: "When a newer reorder is released while an earlier save is in progress, the account ends with the newest order, even if the earlier save completes later."

### SG-4 · Gap · Releasing a row while the change dialog is open
- Quote: "the dialog below is shown before anything is saved"
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Question for PM: While the "changed on another device" dialog is open, should the user be able to drag rows again? If so, what happens when they then press Overwrite or Cancel?
- Why it matters: If dragging is allowed, Overwrite could save an order the user no longer sees, or a release could stack a second dialog. If dragging is blocked, the dialog must be modal. Engineering and QA need one of these states to build and test.
- Options: (a) The dialog is modal; drags are blocked until Overwrite or Cancel. (b) Drags are allowed; Overwrite saves the latest order on screen and the dialog closes.
- Draft rule once decided: "While the 'changed on another device' dialog is open, [rows cannot be dragged / Overwrite saves the order currently shown]."

## Engineering can decide
- Sort tooltip vs. offline tooltip when both apply: Suggested default: show "Reconnect to reorder rows." while offline, since reordering is blocked for both reasons.
- Drag handles when a column sort is active and the platform is offline: Suggested default: hidden (the sort rule), since hidden already prevents reordering.

## Checked and fine
- Drag starts only from the handle; clicking the rest of the row still opens the chart.
- Auto-scroll threshold (40 px), release outside the Watchlist cancels, and bid/ask keep updating during drag.
- Added symbols go to the bottom of a custom order; column sorting hides handles and restores the saved order when cleared.
- Save failure rolls back to the last successful order, shows the notification and allows retry; failures of replaced saves are ignored.
- Going offline disables handles, and a connection drop during a drag cancels it and restores the original position.
