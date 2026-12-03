## Verdict
Needs decisions: 1. The User Flow and Leaving the Page sections require clicking Done to save, while Saving Rules say the order saves automatically on release. Engineering and QA would build and test different products.

## Issues

### SG-1 · Conflict · Is the order saved on release, or only when the user clicks Done?
- Quote: "6. User clicks Done to save the new order."
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Quote: "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened."
- Question for PM: Is the order saved when the row is released (no Done step), or only after the user clicks Done?
- Why it matters:
  - **If auto-save on release:** engineering builds no Done button and no discard on leaving. QA checks that the order persists after leaving or reloading. The user sees the order as saved.
  - **If Done required:** engineering builds a Done button and holds the order locally until it is clicked. Leaving the page discards it. QA checks that nothing persists without Done. The save-failure notification, the "changed on another device" dialog and the "replaced save" rule would all have to move to the Done click.
  - **Impact:** under the wrong reading the user loses a reorder they believed was saved. This also settles whether the "Leaving the Page" rule stays.
- Options: (a) Auto-save on release. Remove step 6 and the "Leaving the Page" rule. (b) Save on Done. Remove "no separate Save button" and move the Saving Rules to the Done action.
- Draft rule once decided (for option a): The new order is saved automatically when the row is released. Leaving the Watchlist page does not undo it, and the saved order is shown the next time the Watchlist loads.

## Engineering can decide
- A row released at its original position: Suggested default: no save and no "changed on another device" check, since nothing changed.
- Watchlist deleted on another device before this device saves (the spec lists only added, removed and reordered symbols): Suggested default: treat it as a failed save and show "Couldn't save your Watchlist order".
- The user drags again while the "changed on another device" dialog is open: Suggested default: the dialog is modal, so the drag is blocked until the user chooses.

## Checked and fine
- Save failure: the list reverts to the last successfully saved order, a notification is shown, and a failure of a replaced save is ignored.
- Two devices or tabs: each tab counts as a device, the conflict check runs before every save, and Overwrite and Cancel are both defined.
- Rapid consecutive drags: only the latest order is saved.
- Column sort and offline states: handles are hidden or disabled, tooltips are given, and clearing the sort restores the custom order.
- Live prices, auto-scroll and release outside the list: all are defined. Mobile and keyboard reordering are explicitly out of scope.
