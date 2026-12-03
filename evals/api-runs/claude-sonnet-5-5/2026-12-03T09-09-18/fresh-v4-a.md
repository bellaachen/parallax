## Verdict
Needs decisions: 2. The spec says a save result is shown but never says what the user sees when a save fails. It also leaves open how the conflict check treats the user's own rapid successive saves.

## Issues

### SG-1 · Gap · What happens when the latest save fails
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved. A failure of a save that was replaced by a newer order is ignored; only the result of the latest save is shown."
- Question for PM: If the latest save fails (server error, timeout, or the connection drops after release), what does the user see, and does the row stay in the new position or go back?
- Why it matters:
  - If the row stays in the new position with no message, the screen shows an order that was never saved. The user believes it is saved and the old order reappears on the next load. Engineering builds no failure handling, and QA only tests the success path.
  - If the row reverts and an error is shown, engineering builds a rollback and an error message. QA then tests the failure path and which order it rolls back to (for example, an earlier replaced save may have succeeded).
- Options: (a) Keep the new position and show an error with a Retry action. (b) Revert to the last successfully saved order and show an error message.
- Draft rule once decided (recommending b): If saving the latest order fails, the Watchlist returns to the last successfully saved order and the message "Couldn't save the new order. Please try again." is shown.

### SG-2 · Gap · Conflict check against the user's own in-flight save
- Quote: "…since this device last loaded it or last saved it successfully." and "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Question for PM: When a second row is released while the first save is still in progress, should the first save ever count as "changed on another device"?
- Why it matters:
  - Reading A: the check compares against the last confirmed save. If the first save has reached the server but has not been confirmed on the device, the second save's check sees a change it cannot attribute to itself.
    - Engineering builds nothing special, and a single-device user who reorders twice quickly sees "This Watchlist was changed on another device".
    - QA expects the dialog in that case, and Cancel throws away the user's own reorder.
  - Reading B: the device's own saves are never counted as another device's changes.
    - Engineering sequences the saves, and no dialog appears.
    - QA expects no dialog in this scenario.
- Options:
  - (a) The second save waits for the in-flight one to finish, then runs its check against the result of that save.
  - (b) The in-flight request is cancelled and the check uses the baseline from before it. This is risky because the cancelled request may already have been applied.
- Draft rule once decided (recommending a): A save made by this device is never treated as a change from another device. If another row is released while a save is in progress, the new save starts once the current one finishes, and only the most recent order is sent.

## Engineering can decide
- Row released at its original position: Suggested default: no save and no conflict check, so no dialog appears for a no-op.
- Dialog closed by Esc or a click outside it: Suggested default: it can only be closed with Overwrite or Cancel.
- Both "Clear sorting to reorder rows." and "Reconnect to reorder rows." apply at once: Suggested default: show the offline tooltip, because clearing the sort alone won't enable reordering.
- "Offline" is not defined (browser offline, price stream down, or API unreachable): Suggested default: treat the platform as offline when the connection to the platform's servers is lost. Any other save failure follows SG-1.
- Auto-scroll speed near the 40 px edge zone: Suggested default: constant speed, stopping when the row leaves the zone.

## Checked and fine
- Scope: desktop only, with mobile and keyboard reordering explicitly out of scope, and a separate order per Watchlist.
- Drag start only from the handle, and releasing outside the list cancels the drag with the order unchanged.
- Live prices keep updating during the drag, and a connection drop mid-drag cancels the drag.
- New symbols go to the bottom, and clearing a column sort restores the saved custom order.
- Multi-device and multi-tab behaviour: tabs count as devices, other devices are not updated live, and the Overwrite and Cancel outcomes are each defined.
