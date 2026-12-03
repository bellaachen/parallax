## Verdict
**Ready for Dev**: no spec questions would make engineering and QA build or test differently on anything that affects user data, money or the main flow. The six small points below can be settled during implementation.

## Issues
No issues.

## Engineering can decide
- **Sort tooltip and offline tooltip can both apply** (column sort active while offline). Suggested default: show the offline tooltip "Reconnect to reorder rows.", since reconnecting is the first step.
- **Dialog dismissed without a button** (Esc, click outside). Suggested default: only the two buttons close it. If the design system allows other dismissals, treat them as Cancel, so the screen never shows an unsaved order.
- **Row dropped back in its original position.** Suggested default: no save and no conflict check, so no dialog appears for a no-op.
- **The pre-save conflict check itself fails** (network or server error). Suggested default: treat it as a failed save, which reverts the list and shows "Couldn't save your Watchlist order". Never save without the check.
- **Add or remove symbol on this device, then reorder.** Suggested default: this device's own successful changes also refresh the "last loaded or saved" baseline, so the "changed on another device" dialog does not appear falsely.
- **Definition of "offline".** Suggested default: use the same connection state the platform already shows elsewhere, not a new detection rule.

## Checked and fine
- Save failure after the UI has already changed: the revert target ("last order successfully saved") and the failure notification are defined.
- Rapid successive drops while a save is in flight: only the latest order is saved, and failures of replaced saves are ignored.
- Multi-device and multi-tab behaviour: each tab counts as a device, there are no live updates, and the Overwrite and Cancel outcomes are explicit, including the effect on symbols added or removed elsewhere.
- Interaction with column sort: handles are hidden, a tooltip is shown, and clearing the sort restores the saved order.
- Live prices during a drag, click-to-open-chart behaviour, the auto-scroll threshold, and the mobile and keyboard exclusions are all stated or declared out of scope.
