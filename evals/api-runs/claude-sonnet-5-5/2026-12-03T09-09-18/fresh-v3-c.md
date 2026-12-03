## Verdict
Needs decisions: 2. The spec says both that the order saves automatically on release and that the user must click Done, and the failure rollback is unclear when several saves overlap.

## Issues

### SG-1 · Conflict · Does the order save on release, or only when the user clicks Done?
- Quote: "User clicks Done to save the new order." (User Flow, step 6)
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button." (Saving Rules)
- Question for PM: Is the order saved when the row is released, or only when the user clicks Done?
- Why it matters: "Leaving the Page" also says "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened". That rule only makes sense if Done is the save, so the answer settles it too.
  - If auto-save on release is right, engineering builds a save per drop with no Done button. QA tests that the order persists after leaving the page. The stale-device dialog and the failure notification fire at release.
  - If Done is right, engineering builds a draft state with a Done button. QA tests that leaving discards the order, and the save, stale-device and failure behaviour all move to the Done click.
  - Under the second reading a user could believe the order is saved when it is not, or lose it by navigating away.
- Options: (a) Auto-save on release; remove step 6 and the "Leaving the Page" rule. (b) Save only on Done; remove the auto-save wording and rewrite the Saving Rules around the Done click.
- Draft rule once decided: Releasing a row saves the new order to the user's account automatically; there is no Done or Save button, and leaving the page does not discard an order that has been saved.

### SG-2 · Ambiguity · Which order does the list return to when a newer save fails while an earlier save was in flight?
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved. A failure of a save that was replaced by a newer order is ignored…" and "If saving fails, the list returns to the last order successfully saved to the user's account (undoing every unsaved change)"
- Question for PM: When a user drops row A and then row B quickly, what happens to the first save, and what does the list show if the second save fails?
- Why it matters: The spec does not say whether the first request is cancelled or is still sent and may succeed.
  - If the first save is never applied, a failure of the second returns the list to the order before A. Engineering builds request cancellation or ignoring, and QA expects the pre-A order.
  - If the first save can still succeed, a failure of the second leaves the account holding the A-only order. Engineering builds a rollback to that order, and QA expects the list to show it.
  - Under a wrong guess the screen shows an order that differs from what is actually saved.
- Options: (a) After a failed latest save, reload the order actually stored in the account and show that. (b) Guarantee that a replaced save is never applied, and return to the order before the whole burst of drops.
- Draft rule once decided: If the latest save fails, the list shows the order currently stored in the user's account, which may include an earlier save that succeeded, and the "Couldn't save your Watchlist order" notification appears.

## Engineering can decide
- Whether releasing a row at its original position triggers a save, and so possibly the stale-device dialog. Suggested default: no save, no dialog.
- What happens if the user drops another row while the "changed on another device" dialog is open. Suggested default: block further drags until the user chooses Overwrite or Cancel.
- What happens if the Watchlist was deleted on another device before the save. Suggested default: treat it as a failed save, show "Couldn't save your Watchlist order", and do not recreate the Watchlist.
- What "outside the Watchlist" means for cancelling a drag. Suggested default: outside the Watchlist panel's bounds.

## Checked and fine
- Two devices: "last save wins", the stale-change check, and the exact effect of Overwrite and Cancel are all stated.
- Sorting: drag handles are hidden while a column sort is active, and clearing the sort restores the saved order.
- Offline and connection drop: the disabled state, the tooltip and the in-drag cancel are covered.
- New symbols: they are placed at the bottom of the custom order.
- Live prices during a drag, auto-scroll distance, drag start only from the handle, and the out-of-scope items (mobile, keyboard) are stated.
