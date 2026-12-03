## Earlier issues
- **SG-1 · Resolved.** The text "the order saved last wins" is gone. "Before every save, the platform checks…" and the dialog now apply to every save that would overwrite changes made elsewhere, as decided.
- **SG-2 · Still open.** The comparison point is now defined ("since this device last loaded it or last saved it successfully"), but the spec still doesn't say how a change is detected.
- **SG-3 · Still open.** Both quotes are unchanged, and the spec doesn't say whether an earlier in-flight save may finish after a newer one.
- **SG-4 · Still open.** The dialog is still not stated as modal or non-modal, and drag behaviour while it is open is still undefined.

## Verdict
**Needs decisions: 4.** SG-1 is resolved. SG-2, SG-3 and SG-4 are still open, and a new issue (SG-5) arises from the "every save" wording. Each can overwrite or misplace another device's Watchlist data.

## Issues

### SG-2 · Ambiguity · How "changed on another device" is detected (still open)
- Quote: "Before every save, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device last loaded it or last saved it successfully."
- Question for PM: Should the platform decide a change happened when any save has been written since this device's comparison point (even one that left the symbols and order identical), or only when the symbols or their order actually differ from that point?
- Why it matters: The author's note says "the version this device last loaded", which points to a version marker. If any write counts, the dialog can appear when the other device saved nothing visible, yet the dialog text says "changes made on your other device". If the comparison is by content, a change that was reverted on the other device is not flagged; saving then restores the same content, so no data is lost. If the check misses a real change, the save overwrites another device's added or removed symbols without the dialog. That is data loss.
- Options: (a) Compare a version marker saved with the Watchlist; any write since the comparison point counts. (b) Compare the symbols and their order against the copy this device last loaded or saved.
- Draft rule once decided: "The dialog appears only when the saved Watchlist's [version marker / symbols and order] differs from the copy this device last loaded or saved successfully."

### SG-3 · Gap · Earlier save finishing after a newer save (still open)
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "only the result of the latest save is shown."
- Question for PM: When a newer reorder is released while an earlier save is still in flight, should the earlier request be cancelled, or may it complete after the newer one?
- Why it matters: If the earlier request is cancelled, the account ends with the newest order and the screen matches it. If it can complete last, the account keeps the older order while the screen shows the newer one, and the user is told nothing. QA can only reproduce this on a slow network, and engineering must choose between cancelling and sequencing requests.
- Options: (a) Cancel or ignore the earlier request; only the newest order is ever written. (b) Send requests in order and wait for each to finish before sending the next; the account always ends with the newest order.
- Draft rule once decided: "When a newer reorder is released while an earlier save is in progress, the account ends with the newest order, even if the earlier save completes later."

### SG-4 · Gap · Releasing a row while the change dialog is open (still open)
- Quote: "If the change dialog is shown before anything is saved" (spec: "the dialog below is shown before anything is saved")
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Question for PM: While the "Watchlist Changed on Another Device" dialog is open, should the user be able to drag rows? If so, what does Overwrite save: the order the dialog was shown for, or the latest order on screen?
- Why it matters: If dragging is allowed and Overwrite saves the order on screen, the user may overwrite the other device with an order they did not intend to confirm. If dragging is allowed and Overwrite saves the order from when the dialog appeared, the screen and the account disagree. If dragging is blocked, the dialog must be modal. Engineering and QA need one of these states.
- Options: (a) The dialog is modal; drags are blocked until Overwrite or Cancel. (b) Drags are allowed; Overwrite saves the order currently on screen and the dialog closes.
- Draft rule once decided: "While the 'Watchlist Changed on Another Device' dialog is open, [rows cannot be dragged / Overwrite saves the order currently shown]."

### SG-5 · Ambiguity · Does the check apply to adding and removing symbols? (new)
- Quote: "Before every save, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered)…"
- Quote: "A symbol added to a Watchlist that has a custom order is placed at the bottom of that order."
- Question for PM: Should the check and the dialog apply to every save of a Watchlist (including adding and removing symbols, which already exist), or only to saves made by reordering rows?
- Why it matters: If the check applies to all saves, adding or removing a symbol shows the dialog after another device has changed the list. This changes an existing main flow, and QA must test add and remove after a change elsewhere. If the check applies only to reorders, adding a symbol on a stale tab saves the whole list without the dialog and can overwrite another device's changes. That is data loss.
- Options: (a) Apply the check to every save of the Watchlist's symbols or order, including add and remove. (b) Apply it to reorder saves only; add and remove save without the check.
- Draft rule once decided: "Before any save of a Watchlist's symbols or order, if the Watchlist was changed on another device since this device last loaded or saved it, the 'Watchlist Changed on Another Device' dialog is shown before anything is saved." (Option a) or "Before a reorder is saved, …" (Option b)

## Engineering can decide
- Sort tooltip vs. offline tooltip when both apply: Suggested default: show "Reconnect to reorder rows." while offline, since reordering is blocked for both reasons.
- Drag handles when a column sort is active and the platform is offline: Suggested default: hidden (the sort rule), since hidden already prevents reordering.

## Checked and fine
- Drag starts only from the handle; clicking the rest of the row still opens the chart.
- Auto-scroll threshold (40 px), release outside the Watchlist cancels, and bid/ask keep updating during drag.
- Cancel in the change dialog discards the reorder and loads the latest account Watchlist; this is stated.
- Save failure rolls back to the last successful order, shows the notification and allows retry; failures of replaced saves are ignored.
- Going offline disables handles, and a connection drop during a drag cancels it and restores the original position.
