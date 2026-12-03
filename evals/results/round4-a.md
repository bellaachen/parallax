## Verdict
Needs decisions: 1 — the two decisions are written into the spec correctly, but the earlier gap is still open: the spec still never says what the user sees when the latest save fails, so the screen could show an order that was never saved.

## Earlier issues
- **SG-1 · Gap · What the user sees when saving the new order fails — Still open.** The new version has the same text as before ("A failure of a save that was replaced by a newer order is ignored; only the result of the latest save is shown.") and still does not say what that result is when the latest save fails. The decisions say this was not decided in this round, so it is carried forward below with the same ID.
- Round 3 "Engineering can decide": comparing against the old loaded version after this device's own save — **Resolved**: "since this device last loaded it or last saved it successfully".
- Round 3 "Engineering can decide": releasing a row at its original position — not addressed; it stays with engineering (repeated below).
- Note on the decisions: decisions 1 ("last save wins" vs. the dialog) and 2 (what counts as another device) do not match any issue in the round 3 review of this spec, but I checked both against the new text anyway. Both are written in as decided. "The order saved last wins" is gone. The spec now says "Before every save, the platform checks whether the Watchlist was changed on another device… If it was, the dialog below is shown before anything is saved". It also says "Each browser tab or window counts as a separate device for these rules." Neither contradicts the decision.

## Issues
### SG-1 · Gap · What the user sees when saving the new order fails (still open)
- Quote: "The row moves to the new position and the new order is saved." / "A failure of a save that was replaced by a newer order is ignored; only the result of the latest save is shown."
- Question for PM: When the latest save fails (server error, timeout, connection lost after release, or the pre-save check against other devices fails), should the row go back to the last saved order, or stay where the user put it with a retry?
- Why it matters: if the row is reverted, engineering rolls the list back to the last order the server confirmed (not just one step, since earlier saves in a burst were dropped) and shows an error, and QA checks that a failed save visibly restores the confirmed order. If the row stays, engineering keeps the new order on screen and retries in the background, and QA tests the retry and what happens when it also fails. If the spec stays silent, the likely build keeps the new order with no feedback, so the user believes it is saved and then sees the old order after a reload or on another device. The Connection Rules cover only a drop *during* a drag, so a drop after release also falls under this decision. Whatever is chosen also sets the "last saved successfully" baseline that the new conflict check compares against: a failed save must not move it.
- Options: (a) Revert to the last saved order and show an error toast; the user reorders again. (b) Keep the new order on screen, retry automatically a set number of times, then revert and show an error if every retry fails.
- Draft rule once decided: If the latest save of a reorder fails, the Watchlist returns to the last order confirmed by the server and the toast "Couldn't save the new order. Please try again." is shown; earlier saves replaced by a newer order are still ignored.

## Engineering can decide
- If the user releases a second row while this device's first save is still in flight, the check before the second save may see the first save as a "change on another device" and show the dialog by mistake. Suggested default: count this device's own in-flight saves as its own changes and never show the dialog for them.
- "Before every save" could be read as also covering saves from adding or removing symbols, but the dialog's Cancel text ("the reorder is discarded") fits only reorders. Suggested default: apply the check and dialog to reorder saves only, and leave adding and removing symbols with their existing save behaviour.
- Releasing a row at its original position could still send a save (and the check against other devices). Suggested default: treat it as no change and send nothing.

## Checked and fine
- Changes on two devices: the check runs before every save against the version this device last loaded or saved successfully. The dialog warns that symbols added or removed elsewhere will be lost, and each button's result is defined. This matches the PM's decisions.
- Multiple tabs: each tab or window counts as a separate device, and devices that are already open are not updated live.
- Rapid repeated reorders: only the latest order is saved, and failures of replaced saves are ignored.
- Column sorting, offline state, and a connection drop during a drag: handles are hidden or disabled with tooltips, clearing the sort restores the custom order, and a dropped drag returns the row to its place.
- Live prices during a drag, auto-scroll, releasing outside the list, new symbols going to the bottom, and a separate order for each Watchlist are all stated. Mobile and keyboard reordering are out of scope.
