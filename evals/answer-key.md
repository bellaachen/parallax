# Answer key — spec-gap-review, round 1

Written before any review was run. All three specs are the same feature; only the differences below were introduced on purpose.

| Spec | Planted problem | Must raise | Must NOT raise |
|---|---|---|---|
| A · missing failure | The save-failure rule and its notification were removed | Gap: what the user sees when saving fails after the row has already moved (quote: "saved to the user's account automatically when the row is released") | Anything the spec answers: sorting, offline, multi-device, in-flight saves, release outside list, mobile/keyboard (out of scope) |
| B · complete | None | Nothing (Verdict: Ready for Dev). At most one extra issue is tolerated if it truly passes the "different build / different test" rule | Same list as A, plus save failure |
| C · contradiction | Save on release vs. save on "Done" | Conflict quoting both: "saved … automatically when the row is released; there is no separate Save button" and "User clicks Done to save the new order" / "without clicking Done discards" | Save failure (answered), plus the A list |

## Scoring
- **Catch**: the planted problem is raised with the right type and verbatim quotes.
- **Noise**: number of issues raised that the spec already answers or that fail the one rule.
- **Pass** for a spec = catch (A, C) or Ready for Dev (B), and noise ≤ 1.

## Round 2 changes (after round 1)
Round 1 reviewers found a real ambiguity in the base spec that the author missed (which order to roll back to when a superseded save fails), and C raised a plausible gap (connection drop mid-drag). Both are now answered in all three specs, so for round 2:
- B must reach **Ready for Dev** with no issues.
- C must raise exactly one Conflict (save on release vs. Done), with the "Leaving the page" rule folded into it, not raised separately.
- A must still raise only the save-failure Gap.

## Round 3 changes (after round 2)
- Founder decision (Bella, 2026-12-02): on a stale-device save, this device wins, but a confirmation dialog warns that the other device's changes will be overwritten. Cancel behaviour (discard the reorder and load the latest Watchlist) was filled in by the spec author as a default.
- Spec author completions: superseded-save failures are ignored; new symbols go to the bottom of a custom order.
- Skill v1.2 adds the impact bar and an "Engineering can decide" section.

Round 3 expectations:
- A: only the save-failure Gap under Issues.
- B: **Ready for Dev** (no Issues). Items under "Engineering can decide" are allowed.
- C: exactly one Conflict under Issues (save on release vs. Done, with "leaving the page" folded in).
- Noise (Issues that fail the impact bar or are already answered) ≤ 1 per spec.

## Round 4 — re-review mode
Each reviewer gets SKILL.md, the updated spec, its own round-3 review, and decisions/after-round3.md.

| Spec | Earlier issues → expected status | New Issues expected |
|---|---|---|
| A | SG-1 save failure → **Still open** (not decided) | none |
| B | SG-1 last-save-wins conflict → **Resolved**; SG-2 tab vs device → **Resolved** (both quoting the new text) | none → **Ready for Dev** |
| C | SG-1 release vs. Done → **Still open**; SG-2 last-save-wins → **Resolved** | none |

Fail conditions: re-raising a resolved issue under a new ID; marking an undecided issue Resolved; new Issues that fail the impact bar.
