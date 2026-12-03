## Verdict
Needs decisions: 1. The spec covers saving, failure and cross-device conflicts well, but one condition ("another device") leaves a data-loss case open: two browser tabs on the same device.

## Issues

### SG-1 · Ambiguity · Does a second browser tab count as "another device"?
- Quote: "Before saving, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device loaded it."
- Question for PM: Should the "changed on another device" check also fire when the other change came from a different tab or window on the same computer?
- Why it matters:
  - **Reading A: only a physically different device counts.**
    - Engineering builds a check keyed on device ID. QA finds that Tab 2 adds a symbol, Tab 1 then reorders and saves with no dialog, and Tab 2's symbol is silently deleted.
  - **Reading B: any other session counts.**
    - Engineering builds a check against the account's last-saved version of the Watchlist. QA expects the "Watchlist Changed on Another Device" dialog in the same scenario.
  - Reading A can silently lose the user's data. The dialog's own warning ("including any symbols added or removed there") assumes the check always runs.
- Options: (a) The check compares the account's saved version, so any change not made by this tab since it loaded or last saved counts, whether from another tab, window or device. (b) Only changes from a different physical device count, and same-device tabs are kept in sync some other way (which the spec does not describe).
- Draft rule once decided: Before saving a reorder, the platform checks whether the Watchlist in the user's account was changed by any other tab, window or device since this tab loaded it or last saved it, and if so shows the "This Watchlist was changed on another device" dialog before saving anything.

## Engineering can decide
- Dropping a row back at its original position: Suggested default: no save, no version check and no notification.
- "Offline" is not defined (browser offline, price feed disconnected, or save API unreachable). Suggested default: treat the platform as offline when the browser reports offline or the connection used for saving is down. Any other save problem falls under the "Couldn't save" rule.
- After a failed **Overwrite** save, "the last order successfully saved to the user's account" could be this device's last-known list or the other device's newer list. Suggested default: revert to this device's last-known list, so a retry shows the dialog again.
- Releasing another row while the "Changed on another device" dialog is open: Suggested default: the dialog is modal, so no further dragging until the user picks Overwrite or Cancel.

## Checked and fine
- Save failure and rollback are fully defined, including the case where several quick releases are replaced by one newer save.
- Multi-device behaviour is covered: other devices are not updated live, last save wins, and the dialog states exactly what Overwrite and Cancel do.
- Column sort versus custom order is covered: handles hidden, tooltip shown, and saved order restored when the sort is cleared.
- Drag edge cases are covered: release outside the list cancels the drag, a connection drop during a drag cancels it, and prices keep updating while dragging.
- Out-of-scope items (mobile, keyboard reordering) are declared, and a newly added symbol goes to the bottom.
