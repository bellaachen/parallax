## Verdict
Needs decisions: 2. The spec says nothing about what happens when a save fails after the row has already moved. It also contradicts itself on whether a reorder on a second device needs the Overwrite confirmation.

## Issues

### SG-1 · Conflict · Reorder on two devices: silent "last wins" or the Overwrite dialog?
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Quote: "Before saving, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device loaded it. If it was, the dialog below is shown before anything is saved"
- Question for PM: When device B reorders a Watchlist that device A has already reordered, does B's save always go through, or does B see the Overwrite/Cancel dialog first?
- Why it matters:
  - If reorder-vs-reorder is silent ("last wins"), engineering skips the check for pure reorders and QA expects no dialog. Device A's order is lost with no warning.
  - If the dialog applies, engineering shows it for reorders too, and QA expects Cancel to leave A's order in place. In that case "last wins" is only true after Overwrite.
- Options: (a) The dialog applies to reorders too, and "last wins" holds only after Overwrite. (b) Reorder-only changes save silently, and the dialog appears only when symbols were added or removed.
- Draft rule once decided: If this Watchlist was reordered, or had symbols added or removed, on another device since this device loaded it, the "This Watchlist was changed on another device" dialog is shown before saving, and the new order is saved only if the user chooses Overwrite.

### SG-2 · Gap · A save fails after the row has already moved
- Quote: "only the result of the latest save is shown."
- Question for PM: If the latest save fails (server error, or the connection drops after release), what does the user see, and does the row stay in the new position?
- Why it matters:
  - If the row stays in the new position, engineering builds no rollback and QA checks for an error with a retry. The screen shows an order that was never saved, and it silently reverts on the next load.
  - If the row reverts, engineering builds a rollback to the last successfully saved order. QA checks the revert and the error message. This also settles the case where an earlier save succeeded and the latest failed: the list returns to the earlier saved order, not the original one.
  - The spec only covers an offline state that prevents a drag from starting, and the failure of replaced saves. It never covers a failed latest save.
- Options: (a) Revert to the last saved order and show an error message. (b) Keep the new position and show an error with a Retry action.
- Draft rule once decided: If saving the latest order fails, the list returns to the last successfully saved order and an error message is shown (copy to be provided).

## Engineering can decide
- Both the offline and the column-sort tooltips apply to a row at the same time. Suggested default: show "Reconnect to reorder rows.", since the sort message is moot while offline.
- The dialog is dismissed with Esc or a click outside it. Suggested default: treat it as Cancel (nothing saved), and make the dialog modal so no other row can be dragged while it is open.
- A second browser tab on the same account may or may not count as "another device". Suggested default: base the check on the Watchlist's saved version, so any other session counts.

## Checked and fine
- Scope: desktop only, with mobile and keyboard reordering explicitly out of scope.
- Interaction with column sort: handles hidden, tooltip shown, and the saved order restored when the sort is cleared.
- Live bid/ask prices during a drag and a connection drop mid-drag (the drag is cancelled and the row returns).
- Releasing outside the Watchlist, and the click-versus-drag distinction on the row.
- Rapid successive reorders while a save is in flight (only the latest order is saved), and where newly added symbols land.
