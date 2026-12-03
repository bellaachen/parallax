## Verdict
**Needs decisions: 4.** The spec contradicts itself on when a reorder is saved and how cross-device changes are handled, and one overwrite rule could delete data.

## Issues

### SG-1 · Conflict · Is the order saved on release or on Done?
- Quote: "User clicks Done to save the new order." (User Flow, step 6)
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button." (Saving Rules)
- Quote: "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened." (Leaving the Page)
- Question for PM: Is a reorder saved as soon as the row is released, or only when the user clicks Done?
- Why it matters: If saved on release, engineering saves per drop and QA expects the order to persist after leaving the page without clicking anything. If saved on Done, engineering holds the order locally until Done and QA expects leaving the page to discard it. The save-failure and overwrite-dialog timing also depend on this choice.
- Options: (a) Save on release. Remove the Done step, and remove or rewrite the "Leaving the Page" rule, since a reorder is then already saved. (b) Save on Done. Remove "there is no separate Save button" and tie the dialog and failure handling to Done.
- Draft rule once decided: "A reorder is saved to the user's account [on release / when Done is clicked]; leaving the page [keeps / discards] an unsaved reorder."

### SG-2 · Conflict · Does a reorder on two devices overwrite silently or prompt?
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Quote: "Before saving, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device loaded it. If it was, the dialog below is shown before anything is saved"
- Question for PM: When another device has reordered the Watchlist, should this device silently save over it (last save wins) or show the overwrite dialog?
- Why it matters: If last save wins, engineering skips the check for reorder-only changes and QA expects no dialog. If the dialog applies, engineering runs the check on every save and QA expects the dialog whenever the other device reordered. Both readings can't be built.
- Options: (a) Show the dialog for any cross-device change, including reorders; remove "last wins". (b) Last save wins silently for reorder-only changes; show the dialog only when symbols were added or removed.
- Draft rule once decided: "If the Watchlist was [reordered / added to / removed from] on another device since this device loaded it, [the Overwrite/Cancel dialog is shown before saving / the latest save silently replaces the order]."

### SG-3 · Gap · Can Overwrite delete symbols added on the other device?
- Quote: "Overwrite: this device's Watchlist (its symbols and their order) is saved and replaces the changes made on the other device."
- Quote: "Saving will overwrite the changes made on your other device, including any symbols added or removed there."
- Question for PM: When the user reorders on this device, should a stale symbol list here remove symbols that were added on the other device?
- Why it matters: As written, a drag on a stale device saves that device's old symbol list, so a symbol the user added on their phone can disappear without a clear choice. If the reorder only changes order, engineering saves only the order and keeps other-device symbol changes; QA tests that additions survive.
- Options: (a) Overwrite saves only the order; symbols added or removed on the other device are kept. (b) Overwrite saves this device's full symbol list, as written, and the dialog must name the symbols that will be lost.
- Draft rule once decided: "On Overwrite, [only this device's row order is saved and symbols added or removed on the other device are kept / this device's full symbol list replaces the other device's, and the dialog lists the symbols that will be removed]."

### SG-4 · Gap · What happens if the cross-device check can't run?
- Quote: "Before saving, the platform checks whether the Watchlist was changed on another device"
- Quote: "If saving fails, the list returns to the last order successfully saved to the user's account"
- Question for PM: If the connection drops after the user releases a row, or the check itself fails, should the save fail, or should it save without the check?
- Why it matters: If the save proceeds without the check, it can overwrite the other device's changes with no dialog. If it fails, the row returns and "Couldn't save your Watchlist order" is shown. Engineering and QA will otherwise pick different outcomes.
- Options: (a) Treat a failed check as a failed save: revert and show "Couldn't save your Watchlist order". (b) Save anyway without the check.
- Draft rule once decided: "If the platform cannot verify the Watchlist's state before saving, [the save is treated as failed: the list reverts and the 'Couldn't save' notification is shown / the order is saved without showing the dialog]."

## Engineering can decide
- A symbol added to a Watchlist with no custom order: the divergence is where it sits before any reorder. Suggested default: a Watchlist with no custom order keeps add order, and a new symbol is appended to the end.

## Checked and fine
- Drag starts only from the handle, and row clicks still open the chart.
- Auto-scroll threshold, release outside the Watchlist cancels, and prices keep updating during drag.
- Column sort disables reordering and restores the saved custom order on clear.
- Offline disables drag handles, and a drop mid-drag cancels and returns the row.
- Save failure reverts to the last saved order, and superseded saves ignore their own failures.
