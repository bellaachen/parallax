# Drag to Reorder Watchlist Rows

> Fictional demo spec for a fictional web trading platform ("Kumo Trade"). Not taken from any real company document.

## Background
Users can already add symbols to a Watchlist and see live bid/ask prices for each row. Rows appear in the order the symbols were added, and the only way to change the order is to remove and re-add symbols.

This enhancement introduces drag-to-reorder, allowing users to arrange Watchlist rows in the order they monitor them for faster scanning during active trading.

## User Flow
1. User hovers over a Watchlist row; a drag handle appears on the left of the row.
2. User presses and holds the drag handle.
3. User drags the row up or down; a placeholder line shows where the row will land.
4. User releases the row at the new position.
5. The row moves to the new position.
6. User clicks Done to save the new order.

## Acceptance Criteria

### Scope
* Desktop web only. Mobile apps and keyboard-based reordering are out of scope for this release.
* Applies to all of the user's Watchlists; each Watchlist keeps its own order.

### Drag Interaction Rules
* Dragging is started only from the drag handle; clicking elsewhere on the row keeps its existing behaviour (open the symbol's chart).
* While dragging, the list auto-scrolls when the row is held within 40 px of the top or bottom edge of the list.
* Releasing the row outside the Watchlist cancels the drag and keeps the original order.
* Bid/ask prices of all rows, including the dragged row, keep updating in real time during the drag.

### Adding Symbols
* A symbol added to a Watchlist that has a custom order is placed at the bottom of that order.

### Sorting Rules
* When a column sort (e.g. by Change %) is active, drag handles are hidden and reordering is disabled.
* Hovering a row while a column sort is active shows the tooltip: "Clear sorting to reorder rows."
* Clearing the column sort restores the user's saved custom order.

### Saving Rules
* The new order is saved to the user's account automatically when the row is released; there is no separate Save button.
* The saved order is applied on every device the next time the Watchlist loads. Devices that already have the Watchlist open are not updated live.
* Each browser tab or window counts as a separate device for these rules.
* Before every save, the platform checks whether the Watchlist was changed on another device (symbols added, removed or reordered) since this device last loaded it or last saved it successfully. If it was, the dialog below is shown before anything is saved:
  * **Overwrite**: this device's Watchlist (its symbols and their order) is saved and replaces the changes made on the other device.
  * **Cancel**: nothing is saved; the reorder is discarded and the latest Watchlist from the user's account is loaded.

Notification: Watchlist Changed on Another Device
Title: This Watchlist was changed on another device
Description: Saving will overwrite the changes made on your other device, including any symbols added or removed there. Do you want to continue?
Buttons: Overwrite / Cancel
* If the user releases another row while a previous save is still in progress, only the latest order is saved. A failure of a save that was replaced by a newer order is ignored; only the result of the latest save is shown.
* If saving fails, the list returns to the last order successfully saved to the user's account (undoing every unsaved change) and shows the notification below. The user can drag again to retry.

Notification: Watchlist Order Not Saved
Title: Couldn't save your Watchlist order
Description: Your changes weren't saved. Please try again.

### Leaving the Page
* Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened.

### Connection Rules
* While the platform is offline, drag handles are disabled and hovering a row shows the tooltip: "Reconnect to reorder rows."
* If the connection drops during a drag, the drag is cancelled and the row returns to its original position.
