## Verdict
Ready for Dev. The earlier issue is resolved, both PM decisions are written into the spec as decided, and I found no new decision that would make engineering and QA build or test differently.

## Earlier issues
- **SG-1 · Does a second browser tab count as "another device"?** Resolved. The new text says: "Each browser tab or window counts as a separate device for these rules." The check is now "since this device last loaded it or last saved it successfully", which matches the PM decision and the author's note, so a tab's own saves don't trigger the dialog.

**Decisions checked against the new text**
- **Decision 1 (last save wins vs. the conflict dialog):** "the order saved last wins" is gone. The text now reads "Before every save, the platform checks… If it was, the dialog below is shown before anything is saved". "Devices that already have the Watchlist open are not updated live" doesn't contradict this, because the check happens at save time.
- **Decision 2 (every tab or window is a separate device):** written in as decided.

## Issues
No issues.

## Engineering can decide
These are carried over unchanged, as you said earlier items stay as they were.
- Dropping a row back at its original position. Suggested default: no save, no version check and no notification.
- "Offline" is not defined. Suggested default: offline means the browser reports offline or the connection used for saving is down. Any other save problem falls under the "Couldn't save" rule.
- After a failed **Overwrite** save, "the last order successfully saved to the user's account" is unclear: it could be this device's last-known list or the other device's newer list. Suggested default: revert to this device's last-known list, so a retry shows the dialog again.
- Releasing another row while the "Changed on another device" dialog is open. Suggested default: the dialog is modal, so no further dragging until the user picks Overwrite or Cancel.

## Checked and fine
- The conflict check is fully specified. It covers symbols added, removed or reordered, uses a defined comparison point, and runs "before every save", including add and remove. The dialog states exactly what Overwrite and Cancel do.
- Cancel loads the latest Watchlist from the account, so a stale tab recovers without needing live updates.
- Save failure and rollback are defined, including quick successive releases where only the latest save counts.
- Column sort versus custom order, drag edge cases (release outside the list, connection drop, live prices) and the offline tooltip are all covered.
- Out-of-scope items (mobile, keyboard reordering) are declared, and a newly added symbol goes to the bottom.
