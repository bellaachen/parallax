## Verdict
**Needs decisions: 4.** SG-2 is resolved, but the spec still contradicts itself on when a reorder is saved (SG-1), Overwrite still deletes other-device symbols (SG-3), the check-failure case is still undefined (SG-4), and the new dialog introduces an open question about reorders made while it is showing (SG-5).

## Earlier issues
- **SG-1 · Still open.** The spec still says "User clicks Done to save the new order." (User Flow, step 6) and "there is no separate Save button" (Saving Rules).
- **SG-2 · Resolved.** The "last save wins" line is removed. The spec now reads "Before every save, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device last loaded it or last saved it successfully. If it was, the dialog below is shown before anything is saved." Your decisions on the dialog scope and on "every browser tab or window counts as a separate device" are both written in.
- **SG-3 · Still open.** "Overwrite: this device's Watchlist (its symbols and their order) is saved and replaces the changes made on the other device." is unchanged. The dialog now mentions symbols added or removed, but does not name them.
- **SG-4 · Still open.** The spec still says "Before saving, the platform checks…" and "If saving fails…" without stating what happens when the check itself cannot complete.

## Issues
### SG-1 · Conflict · Is the order saved on release or on Done?
- Quote: "User clicks Done to save the new order." (User Flow, step 6)
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button." (Saving Rules)
- Quote: "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened." (Leaving the Page)
- Question for PM: Is a reorder saved as soon as the row is released, or only when the user clicks Done?
- Why it matters: If saved on release, engineering saves per drop and QA expects the order to persist after leaving the page without clicking anything. If saved on Done, engineering holds the order locally until Done and QA expects leaving the page to discard it. The timing of the cross-device dialog and of save-failure handling also depends on this choice.
- Options: (a) Save on release. Remove the Done step and rewrite the "Leaving the Page" rule, since a reorder is then already saved. (b) Save on Done. Remove "there is no separate Save button" and tie the dialog and failure handling to Done.
- Draft rule once decided: "A reorder is saved to the user's account [on release / when Done is clicked]; leaving the page [keeps / discards] an unsaved reorder."

### SG-3 · Gap · Can Overwrite delete symbols added on the other device?
- Quote: "Overwrite: this device's Watchlist (its symbols and their order) is saved and replaces the changes made on the other device."
- Quote: "Saving will overwrite the changes made on your other device, including any symbols added or removed there."
- Question for PM: When the user reorders on this device, should a stale symbol list here remove symbols that were added on the other device?
- Why it matters: As written, a drag on a stale device saves that device's old symbol list, so a symbol the user added on their phone can disappear. If Overwrite saves only the order, engineering keeps other-device symbol changes and QA tests that additions survive. If the full list is saved, the dialog must name the symbols that will be lost, and QA tests that it does.
- Options: (a) Overwrite saves only the order; symbols added or removed on the other device are kept. (b) Overwrite saves this device's full symbol list, and the dialog names the symbols that will be removed.
- Draft rule once decided: "On Overwrite, [only this device's row order is saved and symbols changed on the other device are kept / this device's full symbol list replaces the other device's, and the dialog lists the symbols that will be removed]."

### SG-4 · Gap · What happens if the cross-device check can't run?
- Quote: "Before every save, the platform checks whether the Watchlist was changed on another device"
- Quote: "If saving fails, the list returns to the last order successfully saved to the user's account (undoing every unsaved change) and shows the notification below."
- Question for PM: If the connection drops after the user releases a row, or the check itself fails, should the save fail, or should it save without the check?
- Why it matters: If the save proceeds without the check, it can overwrite the other device's changes with no dialog. If the save fails, the row returns and "Couldn't save your Watchlist order" is shown. Engineering and QA will otherwise pick different outcomes.
- Options: (a) Treat a failed check as a failed save: revert and show "Couldn't save your Watchlist order". (b) Save without the check and show no dialog.
- Draft rule once decided: "If the platform cannot verify the Watchlist's state before saving, [the save is treated as failed: the list reverts and the 'Couldn't save' notification is shown / the order is saved without showing the dialog]."

### SG-5 · Gap · What happens to a reorder made while the dialog is open?
- Quote: "If it was, the dialog below is shown before anything is saved"
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Question for PM: While the "Watchlist Changed on Another Device" dialog is open, can the user drag another row? If so, should Overwrite save the order as it was when the dialog appeared, or the latest order including the new drag?
- Why it matters: If the dialog is modal, engineering disables drag until the user chooses, and QA expects no reorder to occur while it is open. If it is not modal, a later drag may either trigger a second dialog or be lost when Overwrite saves the older order. The user could then believe their latest reorder was saved when it was not.
- Options: (a) The dialog is modal; drag and other actions are disabled until Overwrite or Cancel is chosen. (b) The dialog is not modal; a later release replaces the pending order, and Overwrite saves the latest order.
- Draft rule once decided: "While the 'Watchlist Changed on Another Device' dialog is open, [the rest of the page is disabled / releasing another row replaces the pending order and Overwrite saves the latest order]."

## Engineering can decide
- A symbol added to a Watchlist with no custom order: the spec's new "Adding Symbols" rule covers only Watchlists that have a custom order. Suggested default: a Watchlist with no custom order keeps add order, and a new symbol is appended to the end.

## Checked and fine
- Drag starts only from the handle, row clicks still open the chart, and the auto-scroll threshold is defined.
- Release outside the Watchlist cancels, and prices keep updating during drag.
- Column sort disables reordering and restores the saved custom order on clear.
- Offline disables drag handles, and a drop mid-drag cancels and returns the row.
- Save failure reverts to the last saved order, and superseded saves ignore their own failures.
- The cross-device check uses the last load or successful save as its comparison point, so the device's own saves do not trigger the dialog.
