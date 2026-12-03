# spec-gap-review — evaluation log

Each run is a fresh reviewer that sees only SKILL.md and one spec (never the answer key). Scoring follows [answer-key.md](answer-key.md).

## Round 1 — skill v1.0

| Spec | Planted problem caught? | Other issues | Verdict vs. key |
|---|---|---|---|
| A · missing failure | ✅ Gap, correct quotes | 0 | Pass |
| B · "complete" | — | 1: rollback target when a superseded save fails — **a real ambiguity the spec author missed** | Pass (≤1 genuine) |
| C · contradiction | ✅ Conflict, both quotes | 3: "leaving the page" (duplicate of the conflict), the same rollback ambiguity as B, connection drop mid-drag; plus one minor "also worth deciding" | Borderline |

Problems found in the skill: a knock-on effect of the conflict was raised as a separate issue; draft rules sometimes used Given/When/Then; "Also worth deciding" was used for polish.

Changes → v1.1: "one decision, one issue" rule; plain-sentence draft rules; "Also worth deciding" must pass the one rule. Specs fixed: rollback target and connection drop now stated.

## Round 2 — skill v1.1

| Spec | Planted problem caught? | Other issues | Verdict vs. key |
|---|---|---|---|
| A · missing failure | ✅ Gap, correct quotes | 1: a stale device's save may overwrite symbols added/removed elsewhere (data loss) | Pass — the extra issue is real |
| B · complete | — | 3: same stale-device issue; save failure arriving mid-drag; which tooltip wins when offline **and** sorted | **Fail** — expected Ready for Dev |
| C · contradiction | ✅ Conflict, "leaving the page" correctly folded in | 2: in-flight save semantics; where newly added symbols go | Pass on catch, noisy |

## What we learned

1. **Recall is solid.** Every planted gap and conflict was caught, with verbatim quotes, in both rounds.
2. **The merge rule worked.** In round 2 the "leaving the page" rule was folded into the conflict instead of raised separately.
3. **Precision is the hard part.** Fixing the spec did not make B "Ready for Dev": each round the reviewer found new, technically valid but smaller divergences (tooltip precedence, failure during a second drag). The one rule ("different build or different test") is necessary but not sufficient: almost any spec has some edge where two builds differ.
4. **Some extra findings are genuinely valuable.** The stale-device overwrite (data loss) was found independently in 2 of 3 round-2 runs and was missed by the spec author. A severity bar must keep issues like this while dropping tooltip-precedence issues.

## Round 3 — skill v1.2 (impact bar added)

Before this round the founder decided the stale-device case (this device wins, after a confirmation dialog), and the spec author wrote it into all three specs.

| Spec | Planted problem caught? | Issues | Engineering can decide | Verdict vs. key |
|---|---|---|---|---|
| A · missing failure | ✅ | 1 (the planted gap) | 2 | Pass, 0 noise |
| B · complete | — | 2: **"last save wins" contradicts the new dialog rule**; does "another device" include another browser tab | 5 (incl. tooltip precedence, which was an Issue in round 2) | Not Ready for Dev — but both Issues are real |
| C · contradiction | ✅ | 2: the planted conflict + the same "last save wins" conflict | 3 | Pass, 0 noise |

What changed:
1. **Noise under Issues dropped to zero.** Minor divergences (tooltip precedence, releasing at the original position, a failing conflict check) moved to "Engineering can decide" with sensible defaults.
2. **The reviewer caught an error the author made while applying the founder's decision**: the new dialog rule was added but the old "the order saved last wins" rule was left in place. Found independently in B and C. This is exactly the re-review moment the tool exists for.
3. B is still not Ready for Dev, but now for real reasons, both pending founder decisions.

## Round 4 — re-review mode (skill v1.2)

Founder decisions after round 3: remove "last save wins" (check before every save, dialog whenever a save would overwrite other changes); every tab or window counts as a separate device. Each reviewer got the new spec, its own round-3 review and the decisions.

| Spec | Earlier issues (expected → got) | New Issues | Verdict vs. key |
|---|---|---|---|
| A | save failure: Still open → **Still open** | 0 | ✅ Pass |
| B | last-save-wins conflict: Resolved → **Resolved**; tab vs. device: Resolved → **Resolved**, both with the new quotes | 0 → **Ready for Dev** | ✅ Pass |
| C | release vs. Done: Still open → **Still open**; last-save-wins: Resolved → **Resolved** | 0 | ✅ Pass |

No resolved issue was re-raised, no undecided issue was marked Resolved, and each reviewer checked that the decisions were written in as decided.

## Summary across rounds

| Round | Skill | Planted problems caught | Noise under Issues | B reaches Ready for Dev |
|---|---|---|---|---|
| 1 | v1.0 | 2 / 2 | 1 (duplicate) | — (found a real gap the author missed) |
| 2 | v1.1 | 2 / 2 | 2–3 minor items | ✗ |
| 3 | v1.2 | 2 / 2 | 0 | ✗ (two real issues, incl. one the author introduced) |
| 4 | v1.2 re-review | statuses 5 / 5 correct | 0 | ✅ |

## v1.2 proposal (adopted after round 2)

Add an impact bar on top of the one rule:
- **Issues** (PM must decide): divergences that can lose data, move money incorrectly, mislead the user about what happened, or change the core flow — plus all Conflicts.
- **Engineering can decide** (one line each, with a suggested default): divergences limited to rare UI timing or message precedence.

Round 3 then re-runs the same three specs (plus the stale-device rule added to the base) and should show B at Ready for Dev.

## Round 5 — Claude API: Sonnet 5.5 vs Haiku 5.5 (2026-12-03)

Same 9 reviews through the real API (`npm run eval`, skill v1.2 as a cached system prompt): fresh review of the round-3 specs, fresh review of the current specs, and re-review with each model's own round-3 output plus the founder decisions. Raw output: `api-runs/<model>/<timestamp>/`.

| | Sonnet 5.5 | Haiku 5.5 |
|---|---|---|
| Auto-checks passed | 19 / 22 | 15 / 22 |
| Planted problems raised | 5 / 6 (missed "last save wins" in round-3 B) | 6 / 6 |
| Issues per review (fresh) | 1–2 | 2–4 |
| Complete spec B → Ready for Dev | ✅ fresh and re-review | ✗ 4 issues every time |
| Re-review statuses | correct | B wrong |
| Cost, 9 reviews | $0.50 (~$0.055 per review) | $0.047 (~$0.005 per review)* |
| Avg time per review | 39 s | 45 s* |

\* Haiku ran before max_tokens was raised: every review was cut off at 4,000 tokens once and retried, which inflates its time and cost.

Two of Sonnet's three failed auto-checks are check artefacts, not misses: re-review B had only one earlier issue to resolve (the check expected two), and re-review C states the "last save wins" decision is gone in different wording. The one real miss: on round-3 B it listed "last save wins" under Checked and fine instead of flagging the conflict with the dialog. In re-review C it raised a sharp new issue the earlier rounds missed: the device's own in-flight save could trigger the "changed on another device" dialog.

**Decision: Sonnet 5.5 for Parallax.** Haiku finds the planted problems but cannot tell a finished spec from an unfinished one — it keeps raising implementation details as PM decisions, which would make a good spec look broken in front of a reader. At ~$0.055 per review, a US$3 public cap covers about 50 reviews. Haiku stays a candidate for a cheap pre-scan.

Lesson for the engine: the 5.5 models reason before answering and that counts toward `max_tokens`; a ~1,500-token review can use 8,000+. Default is now 16,000, and a failed review keeps the model's last reply.

### Round 5b — versions 1 and 2 on the API (2026-12-03)

Added so the replay site shows all four versions. Skill v1.2, first review only.

| | Sonnet 5.5 | Haiku 5.5 |
|---|---|---|
| Answer-key checks | 12 / 12 | 9 / 12 |
| PM questions per review | 2–3 | 2–3 |
| Cost, 6 reviews | $0.24 (~$0.040 each) | $0.014 (~$0.002 each) |
| Avg time | 29 s | 20 s |

Both raise the real issues each version had: v1 B, which order to restore when a replaced save fails; v2 B, an out-of-date device overwriting another device's changes. With skill v1.2 Sonnet also finds the multi-device gap already in v1, which the round-1 reviewers (skill v1.0) only reached in round 2. Haiku again mixes in lower-impact items (tooltip precedence, where a new symbol lands) and misses the multi-device gap on v2 B. Haiku's cost and time here reflect the 16,000-token limit (no retries).
