## Verdict
Needs decisions: 3 — the spec says both that the order saves automatically on release and that it saves only when the user clicks Done, so engineering and QA would build and test opposite save models.

## Issues
### SG-1 · Conflict · Auto-save on release vs. save on Done
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button."
- Quote: "6. User clicks Done to save the new order." / "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened."
- Question for PM: Is the order saved automatically each time a row is released, or only when the user clicks Done?
- Why it matters: if auto-save, engineering builds a save request on every release with no Done button, and QA tests that a reorder persists after leaving the page without any extra click. If Done saves, engineering builds an edit mode with a Done button and keeps changes local until clicked, and QA tests that leaving the page throws the changes away. The answer also settles three other rules: the Leaving the Page rule (dropped or kept), what "every unsaved change" in the failure rule rolls back, and when the in-progress save rules in SG-2 apply.
- Options: (a) Auto-save on release; remove step 6 and the Leaving the Page rule. (b) Save on Done; rewrite the Saving Rules so the request fires on Done and remove "there is no separate Save button".
- Draft rule once decided: Each time a row is released at a new position, the full Watchlist order is saved to the user's account; there is no Done or Save button, and leaving the page never discards a successfully saved order.

### SG-2 · Ambiguity · What "only the latest order is saved" means for earlier saves still in flight
- Quote: "If the user releases another row while a previous save is still in progress, only the latest order is saved."
- Quote: "If saving fails, the list returns to the last order successfully saved to the user's account (undoing every unsaved change)"
- Question for PM: When a second release happens during a save, does the client cancel or ignore the earlier save, and if the earlier save then fails, does the list roll back while the latest save is still pending?
- Why it matters: if "only the latest is saved" means the client waits for the first request and then sends only the newest order, engineering builds a queue. QA tests that the server never ends up with an older order, even when responses arrive out of order. If it means both requests are sent and the last one wins, engineering builds no queue, and QA can see an earlier request land after the later one and overwrite it. Separately, if a failed earlier save triggers the rollback, the user's newer drag is undone and the error appears even though the latest save may succeed. If failures of superseded saves are ignored, no rollback or error appears.
- Options: (a) Serialize: at most one save request is in flight, only the newest pending order is sent next, and errors from superseded requests are ignored. (b) Send every save, and let the server keep the last request it receives, with each failure handled on its own.
- Draft rule once decided: At most one order-save request is in flight per Watchlist; releases made during it replace any pending order, and only the newest pending order is sent once the in-flight request completes. A rollback and the "Couldn't save your Watchlist order" notification happen only if the latest order fails to save.

### SG-3 · Gap · Where newly added symbols go in a custom order
- Quote: "Rows appear in the order the symbols were added"
- Question for PM: Once a user has a custom order, does a newly added symbol appear at the top or at the bottom of the Watchlist?
- Why it matters: if new symbols go to the bottom, engineering appends to the saved order and QA expects the new row last. If they go to the top, engineering prepends and QA expects it first. The same choice decides where the symbol sits when the user clears a column sort.
- Options: (a) Append to the bottom, matching today's behaviour. (b) Insert at the top.
- Draft rule once decided: A symbol added to a Watchlist with a custom order is placed at the bottom of that order and saved as part of it.

## Checked and fine
- Live prices during a drag: all rows, including the dragged row, keep updating in real time.
- Interaction with sorting: handles are hidden while a sort is active, a tooltip explains why, and clearing the sort restores the saved custom order.
- Offline and disconnects: handles are disabled with a tooltip, and a drag in progress is cancelled with the row returned to its place.
- Multi-device: the order is applied on the next load, there is no live update, and the last save wins.
- Drag edges: the list auto-scrolls within 40 px of its top or bottom edge, and releasing a row outside the Watchlist cancels the drag. Mobile and keyboard reordering are out of scope.
