# PM decisions after round 3 (Bella, 2026-12-02)

1. **Last save wins vs. the conflict dialog** — Remove "the order saved last wins". The platform checks before every save; whenever a save would overwrite changes made elsewhere, the "Watchlist Changed on Another Device" dialog is shown.
2. **What counts as another device** — Every browser tab or window counts as a separate device.

Spec author's note: the comparison point is the version this device last loaded or last saved successfully (adopting the reviewer's suggested default), so the dialog does not reappear after the device's own saves.

Not decided in this round: anything else raised earlier stays as it was.
