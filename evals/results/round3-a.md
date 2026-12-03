## Verdict
Needs decisions: 1 — the spec moves the row and treats the order as saved on release, but never says what the user sees when that save fails. The screen could show an order that is not saved.

## Issues
### SG-1 · Gap · What the user sees when saving the new order fails
- Quote: "The row moves to the new position and the new order is saved." / "A failure of a save that was replaced by a newer order is ignored; only the result of the latest save is shown."
- Question for PM: When the latest save fails (server error, timeout, or connection lost after release), should the row go back to the last saved order, or stay where the user put it with a retry?
- Why it matters: if the row is reverted, engineering rolls the list back to the last order the server confirmed (not just one step back, since earlier saves in a burst may also have been dropped) and shows an error, and QA checks that a failed save visibly restores the confirmed order. If the row stays put, engineering keeps the new order on screen and retries in the background, and QA checks the retry and what happens when it also fails. If the spec stays silent, the likely build keeps the new order on screen with no feedback, so the user thinks the order is saved, and then a reload or another device shows the old order. The spec says "only the result of the latest save is shown", but it never defines that result for a failure. The same decision covers a connection drop after release (the Connection Rules cover only a drop *during* a drag) and a failure of the pre-save check against other devices.
- Options: (a) Revert to the last saved order and show an error toast; the user reorders again. (b) Keep the new order on screen, retry automatically a set number of times, then revert and show an error if every retry fails.
- Draft rule once decided: If the latest save of a reorder fails, the Watchlist returns to the last order confirmed by the server and an error toast "Couldn't save the new order. Please try again." is shown; earlier saves replaced by a newer order are still ignored.

## Engineering can decide
- After this device's own save succeeds, the check against other devices might compare against the old loaded version, so the user's own next reorder would trigger the "changed on another device" dialog. Suggested default: update this device's baseline version after each successful save, so only changes from other devices trigger the dialog.
- Releasing a row at its original position could still send a save, or the check against other devices. Suggested default: treat it as no change and send nothing.

## Checked and fine
- Changes on two devices: the spec defines a check before saving, an Overwrite/Cancel dialog that warns about symbol changes on the other device, what each button does, and that open devices are not updated live.
- Rapid repeated reorders: only the latest order is saved, and failures of replaced saves are ignored.
- Interaction with column sorting: handles are hidden while a sort is active, a tooltip explains why, and clearing the sort restores the custom order.
- Offline, and a connection drop during a drag: handles are disabled with a tooltip, and the drag is cancelled with the row returned to its place.
- Live prices during a drag, auto-scroll, releasing outside the list, new symbols going to the bottom, and order kept per Watchlist are all stated. Mobile and keyboard reordering are declared out of scope.
