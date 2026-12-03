## Verdict
Needs decisions: 2. The spec covers the main drag, sort, offline and save flows well. Two cases are still open: a reorder from an out-of-date device, and a failed save when a second save is already in flight.

## Issues

### SG-1 · Gap · What a reorder save does to symbols added or removed on another device
- Quote: "Devices that already have the Watchlist open are not updated live."
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins."
- Question for PM: Device B still shows an old list, and meanwhile device A has added or removed symbols. When the user reorders on B, should the save change which symbols are in the Watchlist?
- Why it matters: If the save replaces the whole list as B sees it, engineering builds a full overwrite and QA expects the symbol added on A to disappear and the symbol removed on A to come back. If the save only changes order, engineering builds a merge and QA expects A's additions and removals to survive. The first reading silently loses the user's data.
- Options: (a) Saving only changes order. Symbols added elsewhere are kept and placed after the reordered ones, and symbols removed elsewhere stay removed. (b) The saved list replaces the whole Watchlist, membership included.
- Draft rule once decided: Saving a new order never adds or removes symbols. A symbol added on another device since this list was loaded stays in the Watchlist and appears after the reordered symbols, and a symbol removed on another device stays removed.

### SG-2 · Gap · Which order to restore when a save fails while another save is in flight
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "If saving fails, the list returns to the order it had before the drag and shows the notification below."
- Question for PM: The user makes drag 1 (save 1 pending) and then drag 2 (which replaces save 1). If save 2 fails, which order should the list return to?
- Why it matters:
  - If "before the drag" means the order right before drag 2, the list returns to the order from drag 1. That order may never have been saved, so the screen shows an order the account doesn't have, next to a notification saying the changes weren't saved. Engineering builds a local undo stack, and QA expects drag 1's order to be shown.
  - If it means the last order the server confirmed, engineering tracks the last confirmed order, and QA expects the list to return to the order from before drag 1, assuming save 1 never completed.
  - Related knock-on: if save 1 fails after save 2 has been sent, the spec doesn't say whether the user sees a notification. Option (a) settles this too: only the latest save's result counts.
- Options: (a) On failure, return to the last order confirmed as saved, and only the latest save's result triggers the notification. (b) Return to the order before the failed drag, even if it is unsaved.
- Draft rule once decided: When the latest save fails, the list returns to the last order confirmed as saved and shows the notification. The failure of a save that a later save has replaced is ignored.

## Engineering can decide
- Releasing a row at its original position: no save and no notification. Suggested default: treat it as no change.
- Clicking the drag handle without dragging: the spec only says clicking elsewhere opens the chart. Suggested default: the handle does nothing on a plain click.
- Auto-scroll speed within the 40 px zone: undefined. Suggested default: a constant speed, or one that increases closer to the edge.
- Connection lost mid-drag: no rule. Suggested default: let the drop proceed and handle it through the existing save-failure rule.

## Checked and fine
- Reordering is limited to desktop web, and the spec explicitly excludes keyboard reordering and mobile apps.
- Column sort and reorder: handles are hidden, a tooltip is shown, and clearing the sort restores the custom order.
- Each Watchlist keeps its own order, and live bid/ask updates continue during a drag.
- Two devices reordering the same Watchlist are covered by last-save-wins, and other open devices are explicitly not updated live.
- Offline state: handles are disabled and a tooltip explains why.
- Cancelling a drag by releasing outside the Watchlist keeps the original order.
