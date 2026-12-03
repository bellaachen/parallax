## Verdict
Ready for Dev — both earlier issues are resolved and written into the spec as the PM decided, and no new divergence passes the impact bar. The items below can be settled by engineering.

## Earlier issues
- **SG-1 · Conflict · "Last save wins" vs. the "changed on another device" dialog — Resolved.** The "the order saved last wins" rule is gone, and the check now applies to every save: "Before every save, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device last loaded it or last saved it successfully. If it was, the dialog below is shown before anything is saved". This matches decision 1. Nothing in the new text contradicts it.
- **SG-2 · Ambiguity · Does "another device" include another tab or window? — Resolved.** "Each browser tab or window counts as a separate device for these rules." This matches decision 2.
- Earlier "Engineering can decide" item about the comparison point: now in the spec ("since this device last loaded it or last saved it successfully"), as the author's note says. The other earlier "Engineering can decide" items were not decided this round, so they are carried forward below.

## Issues
No issues.

## Engineering can decide
- Symbols added or removed **on this device** change the Watchlist version, and a pure version comparison would then show "changed on another device" on the next drag, which is not true. Suggested default: a successful add or remove on this device counts as "last saved it successfully" and moves the comparison point.
- A save that was replaced by a newer order ("only the latest order is saved") may still reach the account. Suggested default: this device's own replaced save never counts as a change from another device, so it doesn't trigger the dialog.
- Where the list rolls back to after a failed save, now that another device may have saved since. "The last order successfully saved to the user's account" could mean this device's last loaded or saved version, or the account's current version, which needs a refetch. Suggested default: roll back to this device's last loaded or saved version with no refetch. The next save still goes through the conflict check, so nothing is overwritten without the dialog.
- The conflict check itself fails, for example from a network error. Suggested default: treat it as a failed save (roll back and show "Couldn't save your Watchlist order").
- The row is released at its original position. Suggested default: don't send a save.
- Offline and a column sort are both active, so two tooltips apply. Suggested default: show "Reconnect to reorder rows."
- The user tries to drag while the conflict dialog is open. Suggested default: the dialog is modal, so no drag can start until the user picks Overwrite or Cancel.

## Checked and fine
- Multi-device and multi-tab conflicts: every save is checked, tabs and windows count as devices, and Overwrite and Cancel each have a defined result. The dialog warns that symbols added or removed elsewhere will be overwritten.
- Failed save after the row has already moved on screen: the list rolls back, a notification is shown, and the user retries by dragging again. Replaced in-flight saves keep only the latest result.
- Live prices during a drag, auto-scroll (40 px from the edge) and a release outside the list are all specified.
- How reordering works with column sorting (disabled, tooltip, custom order restored when the sort is cleared) and with new symbols (added at the bottom).
- Offline and a connection drop mid-drag are covered. Mobile and keyboard reordering are out of scope and were not raised.
