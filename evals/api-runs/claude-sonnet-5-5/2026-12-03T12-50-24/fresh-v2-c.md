## Verdict
**Needs decisions: 2.** The spec describes two different save models (a Done button and auto-save), and it does not say what happens when a device with an out-of-date list saves an order.

## Issues

### SG-1 · Conflict · Done button vs. auto-save
- Quote: "User clicks Done to save the new order." (User Flow, step 6)
- Quote: "The new order is saved to the user's account automatically when the row is released; there is no separate Save button." (Saving Rules)
- Quote: "Leaving the Watchlist page without clicking Done discards any reordering made since the page was opened." (Leaving the Page)
- Question for PM: Is the order saved on release, or only when the user clicks Done?
- Why it matters:
  - **Reading A (auto-save on release):** Engineering builds no Done button and saves on every drop. QA tests that the order persists after leaving the page without clicking anything.
  - **Reading B (Done saves):** Engineering holds changes locally until Done. QA tests that leaving the page discards them. The rules on in-flight saves, save failure and revert, and "saved on every device" would all need rewriting, because they assume a save happens on release.
  - Either way, a user who reorders and leaves could lose the order, or see it saved when the team expected it discarded.
- Options: (a) Auto-save on release. Remove step 6 and the "Leaving the Page" rule. (b) Save only on Done. Remove the auto-save rules and redefine the failure and in-flight rules around Done.
- Draft rule once decided (for a): The new order is saved automatically when the row is released. There is no Done or Save button, and leaving the page never discards a reorder that was saved.

### SG-2 · Gap · Saving an order from a device whose list is out of date
- Quote: "If the same Watchlist is reordered on two devices, the order saved last wins." The spec also says "Devices that already have the Watchlist open are not updated live."
- Question for PM: If another device has added or removed symbols since this device loaded the Watchlist, what happens to those symbols when this device saves its order?
- Why it matters:
  - **Reading A (the last saved order replaces the whole list):** Engineering saves the full list from the stale device. A symbol removed on another device reappears, and a symbol added elsewhere disappears. QA expects the list to match the stale device's.
  - **Reading B (the order is applied to the current list):** Engineering merges the order into the server's list. Removed symbols stay removed, and new symbols are kept and placed at the end. QA expects no symbols to be added or lost by a reorder.
  - Reading A can silently change which symbols the user is watching.
- Options: (a) Apply the saved order to the current list. Removed symbols stay removed, and symbols not in the saved order go at the end. (b) The last saved full list wins, including its symbols.
- Draft rule once decided (for a): Saving an order never adds or removes symbols. Symbols removed on another device are not restored, and symbols added on another device that are missing from the saved order are placed at the end of the list.

## Engineering can decide
- "Offline" and "the connection drops" are not defined (network down, price feed down, or save API unreachable). Suggested default: use the platform's existing offline state.
- Save 1 is in flight, the user releases another row, and save 1 then fails. Suggested default: send the latest order anyway. If that also fails, revert to the last order successfully saved.
- A symbol added while a custom order exists. Suggested default: place it at the end, as rows are today.

## Checked and fine
- **Sorting:** handles are hidden, the tooltip is defined, and clearing the sort restores the saved order.
- **Drag cancellation:** releasing outside the list, losing the connection mid-drag, and auto-scroll at 40 px are all specified.
- **Live prices:** they keep updating during a drag, including on the dragged row.
- **Save failure:** the revert target ("undoing every unsaved change") and the notification text are explicit.
- **Scope:** per-Watchlist order, desktop only, and no mobile or keyboard reordering. These are declared out of scope, so I did not raise them.
