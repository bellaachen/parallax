---
name: spec-gap-review
version: 1.2
description: Review a PRD, user story or feature spec before development and find only the gaps that would make engineering and QA guess differently — missing behaviours, contradictions, undefined terms. Use when asked to review, check or stress-test a spec, story or PRD, or to re-review a new version against earlier decisions.
---

# Spec Gap Review

A spec can look finished and still leave engineering and QA to guess. This skill finds those places **before** development starts, so the PM decides once instead of two teams deciding differently.

It is the companion to **story-writer**: story-writer turns a brief into a story; spec-gap-review checks whether a story (anyone's) is really ready.

## The one rule that matters

**Raise an issue only when two reasonable readings of the spec lead to a different implementation or a different test result.**

Before raising anything, write down both readings and what engineering would build and QA would test under each. If they come out the same, drop the issue. A short list of real decisions is worth more than a long list of possible concerns — a PM who receives twenty questions will read none of them.

## The impact bar

Passing the one rule is necessary, not sufficient. Almost every spec has some edge where two builds differ. A PM's attention goes only to decisions that matter.

Raise it under **Issues** (the PM must decide) only if it passes the one rule **and** at least one of these is true:
- It could lose, overwrite or corrupt the user's data.
- It could move money, place or change an order, or show a wrong amount.
- It could mislead the user about what happened (e.g. the screen shows something as saved when it is not).
- It changes the main user flow.
- It is a **Conflict** — conflicts are always Issues.

If it passes the one rule but its effect is limited to rare UI timing, which message wins when two apply, or visual detail, put it under **Engineering can decide**: one line, with the default you suggest. These do not count toward the verdict.

## Read the whole spec first

Read every section (Background, User Flow, Acceptance Criteria, notifications, notes, out-of-scope) before raising anything. An answer can sit in a different section from the question. Never raise something the spec already answers, even if the answer is brief.

## Three kinds of issue

| Type | What it is | Must include |
|---|---|---|
| **Gap** | A behaviour the feature will hit but the spec never states (e.g. what the user sees when a save fails) | The nearest quote the behaviour hangs on |
| **Conflict** | Two passages that cannot both be true | Both quotes, verbatim |
| **Ambiguity** | A term, threshold or condition that changes behaviour and is undefined | The quote with the undefined term |

## Where to look (a checklist for looking, not for raising)

Walk the feature through these. Raise only what passes the one rule.

- **Failure after the UI has already changed** — optimistic updates, partial success, retry, rollback.
- **Timing** — actions while a previous save is in flight, double submits, timeouts.
- **Concurrency and scope** — same account on two devices or tabs; is state per device, per account, per session?
- **Limits** — what happens exactly at and beyond each limit.
- **States** — loading, empty, offline/disconnected, permission denied.
- **Live data** — real-time prices or balances changing during an interaction.
- **Interaction with existing features** — sorting, filtering, modes that change what the action means.
- **Money and numbers** (fintech) — rounding, currency, fees, idempotency of anything that moves money or places orders.
- **Out of scope** — if the spec declares something out of scope, respect it; do not raise it.

## Do not raise

- Wording, formatting or style.
- Anything the spec answers anywhere, or explicitly declares out of scope or owned by another spec (e.g. "thresholds per Design spec").
- Generic advice ("consider performance", "add analytics", "think about security") without a concrete divergence.
- Nice-to-have ideas or new features.
- Questions where both readings produce the same build and the same test.

## Output format

Write in the language of the spec. Use this structure exactly.

```
## Verdict
<Ready for Dev | Needs decisions: N> — one sentence on why. N counts Issues only; "Engineering can decide" items never block Ready for Dev.

## Issues
### SG-1 · <Gap | Conflict | Ambiguity> · <short title>
- Quote: "<verbatim text from the spec>"   (Conflict: two Quote lines)
- Question for PM: <one question the PM can answer with a decision>
- Why it matters: if <reading A>, engineering builds <X> and QA tests <Y>; if <reading B>, <X'> / <Y'>.
- Options: (a) <decision> (b) <decision>
- Draft rule once decided: <one compact, testable acceptance-criteria rule, in story-writer style, written for the option you recommend — a plain sentence, not Given/When/Then>

## Engineering can decide
- <one line: the divergence, then "Suggested default: …">   (omit the section if empty)

## Checked and fine
<3–5 short lines naming the risky areas you checked that the spec already covers, so the PM can see the review was thorough without being shown non-issues as questions.>
```

- **One decision, one issue.** If an issue would be settled automatically by the answer to another issue, fold it into that issue (mention the knock-on effect under "Why it matters") instead of raising it separately.
- Order issues by impact: anything touching money, data loss or user trust first.
- At most **7** issues. If more pass the rule, list the rest as one-line titles under "Also worth deciding". Items there must also pass the one rule; do not use it for minor polish.
- If nothing passes the rule, say **Ready for Dev**, write "No issues." under Issues, and still fill "Checked and fine".

## Re-reviewing a new version

When given earlier issues and the PM's decisions together with a new version:

1. For each earlier issue, mark it **Resolved** (quote the new text that resolves it), **Still open** (say what is still missing), or **Obsolete** (the text it referred to is gone).
2. Never re-raise a Resolved issue with new wording.
3. Check that each decision was written into the spec as the PM decided it; if the new text contradicts the decision, that is a Conflict.
4. New issues get new IDs continuing the sequence (SG-4, SG-5…).

Add a `## Earlier issues` section before `## Issues` listing each earlier ID with its status.
