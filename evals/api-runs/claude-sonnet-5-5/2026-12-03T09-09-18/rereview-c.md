## Verdict
Needs decisions: 3. Both of your decisions are written into the spec correctly, but SG-1 and SG-2 are still open. A new gap (SG-3) comes from the "check before every save" rule combined with quick successive drops.

## Earlier issues
- **SG-1 · Still open.** Step 6 still says "User clicks Done to save the new order." and Saving Rules still say the order is saved automatically on release. "Leaving the Page" still says "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened". Round 3 did not address this.
- **SG-2 · Still open.** The spec still says "only the latest order is saved" and "the list returns to the last order successfully saved to the user's account". It still does not say whether a replaced save can reach the account.

Your round-3 decisions were checked against the new text and match:
- "The order saved last wins" is gone.
- The check now runs "Before every save".
- "Each browser tab or window counts as a separate device for these rules."
- The comparison point is "since this device last loaded it or last saved it successfully".

No new conflict was introduced.

## Issues

### SG-1 · Conflict · Does the order save on release, or only when the user clicks Done?
- Quote: "User clicks Done to save the new order." (User Flow, step 6)
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button." (Saving Rules)
- Question for PM: Is the order saved when the row is released, or only when the user clicks Done?
- Why it matters:
  - If auto-save on release is right, engineering builds a save per drop with no Done button, and the conflict check and the failure notification fire at release. QA tests that the order persists after leaving the page.
  - If Done is right, engineering builds a draft state with a Done button, and the conflict dialog and failure handling move to the Done click. QA tests that leaving the page discards the order.
  - Under the second reading a user could believe the order is saved when it is not.
  - The new "Before every save" dialog also depends on this answer, because it fires either at each release or at Done.
- Options: (a) Auto-save on release; remove step 6 and the "Leaving the Page" rule. (b) Save only on Done; remove the auto-save wording and move the Saving Rules to the Done click.
- Draft rule once decided: Releasing a row saves the new order to the user's account automatically; there is no Done or Save button, and leaving the page does not discard an order that has been saved.

### SG-2 · Ambiguity · Which order does the list return to when a newer save fails while an earlier save was in flight?
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved. A failure of a save that was replaced by a newer order is ignored; only the result of the latest save is shown."
- Quote: "If saving fails, the list returns to the last order successfully saved to the user's account (undoing every unsaved change)"
- Question for PM: When a user drops row A and then row B quickly, what happens to the first save, and what does the list show if the second save fails?
- Why it matters:
  - If the first save is never applied, a failure of the second returns the list to the order before A. Engineering builds cancellation or ignoring, and QA expects the pre-A order.
  - If the first save can still succeed, a failure of the second leaves the account holding the A-only order. Engineering builds a reload of that order, and QA expects the list to show it.
  - Under a wrong guess the screen shows an order that differs from what is actually saved.
- Options: (a) After a failed latest save, reload the order stored in the account and show that. (b) Guarantee that a replaced save is never applied, and return to the order before the whole burst of drops.
- Draft rule once decided: If the latest save fails, the list shows the order currently stored in the user's account, which may include an earlier save that succeeded, and the "Couldn't save your Watchlist order" notification appears.

### SG-3 · Ambiguity · Can the user's own in-flight save trigger the "changed on another device" dialog?
- Quote: "Before every save, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device last loaded it or last saved it successfully."
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Question for PM: When the user drops row B while the save for row A is still in progress, should the check count A's save as this device's own change?
- Why it matters:
  - "Last saved successfully" is only known after the first save returns.
  - If the check compares against the last confirmed save, the second drop can see the first save as a change from another device. The user then gets the Overwrite/Cancel dialog about their own action, and Cancel would throw away the reorder. Engineering builds a plain check, and QA expects the dialog on a fast double drop.
  - If the device's own in-flight saves count, no dialog appears. Engineering builds tracking of pending versions or waits for the first save, and QA expects no dialog on a fast double drop.
  - The spec says drops during a save are allowed, so users will hit this.
- Options: (a) Own in-flight saves count as this device's changes, so a fast double drop never shows the dialog. (b) The next save waits for the previous one to finish before the check runs.
- Draft rule once decided: Changes made by this device's own saves, including saves still in progress, never trigger the "This Watchlist was changed on another device" dialog.

## Engineering can decide
These are unchanged from the previous review.
- Whether releasing a row at its original position triggers a save, and so possibly the dialog. Suggested default: no save, no dialog.
- What happens if the user drops another row while the "changed on another device" dialog is open. Suggested default: block further drags until the user chooses Overwrite or Cancel.
- What happens if the Watchlist was deleted on another device before the save. Suggested default: treat it as a failed save, show "Couldn't save your Watchlist order", and do not recreate the Watchlist.
- What "outside the Watchlist" means for cancelling a drag. Suggested default: outside the Watchlist panel's bounds.

## Checked and fine
- Two devices and tabs: the check before every save, the comparison point, the exact effect of Overwrite and Cancel, and tabs counting as devices are all stated.
- Dialog text: the dialog says that symbols added or removed elsewhere are overwritten, which matches the Overwrite behaviour.
- Sorting: drag handles are hidden while a column sort is active, and clearing the sort restores the saved order.
- Offline and connection drop: the disabled state, the tooltip and the in-drag cancel are covered.
- New symbols, live prices during a drag, auto-scroll distance, drag start only from the handle, and the out-of-scope items (mobile, keyboard) are stated.
