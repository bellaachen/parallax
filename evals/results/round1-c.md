## Verdict
Needs decisions: 4 — the spec says the order is both saved automatically on release and saved only when the user clicks Done, which changes the whole save model, and the failure and offline rules leave two more behaviours to guess.

## Issues
### SG-1 · Conflict · Save on release vs. save on Done
- Quote: "6. User clicks Done to save the new order."
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Question for PM: Is the order saved automatically on each release, or only when the user clicks Done?
- Why it matters: if it autosaves, engineering sends a save request on every release with no Done button, and QA checks that the order persists after a release and a page reload; if Done saves, engineering builds an edit mode with a Done button and one batch save, and QA checks that nothing persists until Done is clicked.
- Options: (a) Autosave on release; remove step 6 and any Done button (b) Save only on Done; rewrite the Saving Rules around a single save on Done
- Draft rule once decided: (a) Given a Watchlist with no column sort active, when the user releases a dragged row at a new position, then the new order is saved to the account at once, with no Done or Save button shown.

### SG-2 · Conflict · Leaving the page discards changes that were already saved
- Quote: "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened."
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Question for PM: When the user leaves the Watchlist page, is reordering kept or discarded?
- Why it matters: if autosave holds, engineering does nothing on leave and QA expects the new order after coming back; if leaving discards, engineering must undo saved changes (or hold them locally until Done) and QA expects the original order after coming back. This follows from SG-1: deciding (a) there means deleting this rule; deciding (b) means keeping it.
- Options: (a) Delete the Leaving the Page rule; reordering is kept once released (b) Keep the rule and make Done the only save point (SG-1 b)
- Draft rule once decided: (a) Given the user has reordered rows and the save succeeded, when they leave the Watchlist page and return, then the Watchlist shows the new order.

### SG-3 · Ambiguity · Which order to revert to when a superseded save fails
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "If saving fails, the list returns to the order it had before the drag and shows the notification below."
- Question for PM: When the user makes several quick drags and the final save fails, does the list revert to the order before the last drag or to the last order the server actually saved?
- Why it matters: if it reverts to "before the last drag", engineering keeps only one previous state, and the list shows an order (including earlier unsaved drags) that is not on the server, so QA sees a different order after reload; if it reverts to the last saved order, engineering tracks the server-confirmed order, and QA expects all quick drags to be undone and the screen to match the order after reload.
- Options: (a) Revert to the last order the server confirmed (b) Revert to the order before the final drag only
- Draft rule once decided: (a) Given the user releases rows two or more times while a save is in progress, when the final save fails, then the list returns to the last order confirmed by the server and shows "Couldn't save your Watchlist order".

### SG-4 · Gap · Connection drops during a drag
- Quote: "While the platform is offline, drag handles are disabled and hovering a row shows the tooltip: \"Reconnect to reorder rows.\""
- Question for PM: If the connection drops while a row is being dragged, is the drag cancelled at once, or does it continue and fail on save?
- Why it matters: if it is cancelled, engineering ends the drag on disconnect and QA expects the row to snap back with no error notification; if it continues, engineering lets the drop happen and the save fails, and QA expects the row to move, then revert with the "Couldn't save your Watchlist order" notification.
- Options: (a) Cancel the drag immediately and keep the original order (b) Let the drag finish; the save fails and the failure rule applies
- Draft rule once decided: (a) Given the user is dragging a row, when the platform goes offline, then the drag is cancelled, the row returns to its original position, and drag handles become disabled.

## Also worth deciding
- When both a column sort is active and the platform is offline, which tooltip is shown on hover.

## Checked and fine
- Scope: mobile and keyboard reordering are declared out of scope; per-Watchlist order is stated.
- Sorting: handles hidden, tooltip text, and restoring the custom order when sorting is cleared are all defined.
- Multi-device: applied on next load, no live update, last save wins.
- Drag mechanics: handle-only start, row click still opens the chart, 40 px auto-scroll, release outside cancels.
- Live data: bid/ask keep updating for all rows during the drag.
