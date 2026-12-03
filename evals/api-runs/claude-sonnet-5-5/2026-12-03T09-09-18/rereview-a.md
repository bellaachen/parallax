## Verdict
Needs decisions: 1. The conflict over reorders on two devices is resolved. The spec still doesn't say what the user sees when the latest save fails after the row has already moved.

## Earlier issues
- **SG-1 · Resolved.** The "last wins" sentence is gone. The new text reads: "Before every save, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device last loaded it or last saved it successfully." The new text also matches your decisions: "Each browser tab or window counts as a separate device for these rules." Cancel is defined as "nothing is saved; the reorder is discarded and the latest Watchlist from the user's account is loaded."
- **SG-2 · Still open.** You didn't decide this one, and the spec still says only "only the result of the latest save is shown." Nothing states what that result looks like when it is a failure.

## Issues
### SG-2 · Gap · A save fails after the row has already moved
- Quote: "A failure of a save that was replaced by a newer order is ignored; only the result of the latest save is shown."
- Question for PM: If the latest save fails (server error, or the connection drops after release), what does the user see, and does the row stay in the new position?
- Why it matters:
  - If the row stays in the new position, engineering builds no rollback and QA checks for an error with a retry. The screen shows an order that was never saved, and it silently reverts on the next load.
  - If the row reverts, engineering builds a rollback to the last successfully saved order, and QA checks the revert and the error message. This also settles the case where an earlier save succeeded and the latest failed: the list returns to the earlier saved order, not the original one.
  - The spec only covers an offline state that prevents a drag from starting, and the failure of replaced saves. It never covers a failed latest save.
- Options: (a) Revert to the last saved order and show an error message. (b) Keep the new position and show an error with a Retry action.
- Draft rule once decided: If saving the latest order fails, the list returns to the last successfully saved order and an error message is shown (copy to be provided).

## Engineering can decide
- Both the offline tooltip and the column-sort tooltip could apply to a row at the same time. Suggested default: show "Reconnect to reorder rows.", since the sort message is moot while offline.
- The dialog could be dismissed with Esc or a click outside it. Suggested default: treat it as Cancel (nothing saved), and make the dialog modal so no other row can be dragged while it is open.

## Checked and fine
- Reorder-versus-reorder across devices: the dialog now applies to reorders, and Cancel and Overwrite each have a defined outcome.
- What counts as another device: every tab or window, with the comparison point being the last load or last successful save, so the dialog doesn't reappear after the device's own saves.
- Column sort: handles hidden, tooltip shown, and the saved order restored when the sort is cleared.
- Live prices during a drag, a connection drop mid-drag, and releasing outside the Watchlist.
- Rapid successive reorders while a save is in flight, and where newly added symbols land.
- Scope: desktop only, with mobile and keyboard reordering explicitly out of scope.
