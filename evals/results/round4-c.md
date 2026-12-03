## Verdict
Needs decisions: 1. The two-device decision has gone into the spec as decided, but the spec still contradicts itself on when the order is saved: on each release, or when the user clicks Done.

## Earlier issues
- **SG-1 · Save on release vs. save on Done: Still open.** This round did not decide it, and both passages are unchanged: "6. User clicks Done to save the new order." and "The new order is saved to the user's account automatically when the row is released; there is no separate Save button." The "Leaving the Page" rule, which only works with save-on-Done, is also unchanged. It is carried forward below.
- **SG-2 · Two devices: silent last-write-wins vs. confirmation dialog: Resolved.** "The order saved last wins" has been removed. The new text reads: "Before every save, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device last loaded it or last saved it successfully. If it was, the dialog below is shown before anything is saved". This matches decision 1 (check before every save, and show the dialog whenever the save would overwrite changes made elsewhere). It also matches the author's note on the comparison point (last loaded or last saved successfully). Decision 2 is written in as "Each browser tab or window counts as a separate device for these rules." Neither decision conflicts with any other text.

## Issues
### SG-1 · Conflict · Save on release vs. save on Done
- Quote: "6. User clicks Done to save the new order."
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Question for PM: Is the new order saved automatically on each release, or only when the user clicks Done?
- Why it matters: If it saves on release, engineering builds a save call on every drop and no Done button. Each drop runs the before-every-save conflict check, so the "changed on another device" dialog can appear after any drop. The in-flight replacement and failure rollback also apply to each drop. QA checks that a reorder survives a page reload with no further action. If it saves on Done, engineering builds an edit mode with a Done button and one save at the end, with the conflict check and dialog shown only at Done. QA checks that a reorder is lost when the user leaves without clicking Done. Knock-on effects: "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened" only makes sense with save-on-Done. With save-on-release it would wrongly discard orders that are already saved. The in-flight rule ("If the user releases another row while a previous save is still in progress…") and the failure rule ("undoing every unsaved change") are written for save-on-release, so choosing Done means rewriting them too.
- Options: (a) Save automatically on each release, and remove step 6 and the "Leaving the Page" rule. (b) Save only on Done, remove "there is no separate Save button", and rewrite the in-flight and failure rules for a single save.
- Draft rule once decided: The order is saved to the user's account each time a row is released. There is no Done or Save button, and leaving the page never discards an order that was released.

## Engineering can decide
- Releasing a row at its original position: whether a save (and conflict check) still fires. Suggested default: no save and no check.
- Drags while the conflict dialog is open, or while it is holding back a save. Suggested default: the dialog is modal and drag handles stay disabled until it is dismissed.
- The conflict check request itself fails (network error or timeout). Suggested default: treat it as a failed save (roll back and show "Couldn't save your Watchlist order").

## Checked and fine
- Multiple devices and tabs: there is a check before every save, a dialog with Overwrite/Cancel and clear outcomes for each, a defined comparison point (last load or last successful save, so the dialog does not repeat after this device's own saves), and each tab or window counts as a separate device.
- Interaction with column sorting: drag handles are hidden, a tooltip is shown, and clearing the sort restores the saved custom order.
- Live prices during a drag: all rows, including the dragged one, keep updating.
- Failed and overlapping saves: only the result of the latest save is shown, and a failure rolls back to the last order saved to the account and shows a notification.
- Offline and scope: drag handles are disabled with a tooltip while offline, and a connection drop mid-drag cancels the drag. Each Watchlist keeps its own order, new symbols go to the bottom, and mobile and keyboard reordering are out of scope.
