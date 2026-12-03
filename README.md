# Parallax

**Spec review before development.** Parallax reads a feature spec and raises only the places where engineering and QA would build or test differently, then tracks each decision across versions.

**Live demo:** https://bellaachen.github.io/parallax/ (English / 繁體中文)

The demo replays reviews recorded through the Claude API. Nothing is sent to an AI when you use it.

## What it does

A reviewer agent, Echo, follows one written skill ([`skill/SKILL.md`](skill/SKILL.md)). For each problem it finds, Echo gives:

- the spec text it comes from, quoted word for word
- the question the PM has to answer
- what engineering would build and what QA would test under each reading
- options, and the rule to add once the PM decides

Small points that don't affect data, money, user trust or the main flow go to an "Engineering can decide" list, each with a suggested default. On a new version, Echo marks every earlier issue Resolved or Still open against the PM's decisions.

## How it was tested

- **Three fictional specs** for one feature (drag to reorder Watchlist rows on a made-up trading platform): one missing a rule, one written to be complete, one that contradicts itself.
- **An answer key written before every round**: what must be raised, and what must not.
- **Rounds 1–4:** blind reviewers that saw only the skill and the spec. The skill went from v1.0 to v1.2 based on what each round showed.
- **Round 5:** the same reviews through the Claude API on Sonnet 5.5 and Haiku 5.5. Sonnet was chosen: Haiku found the planted problems too, but kept raising small implementation details as PM decisions, including four on a spec that was already complete.

It is not right every time. On the API, Sonnet missed one planted conflict. The sample is small: 3 specs, 12 blind reviews and 30 API reviews, one run per model. Full write-up: [`evals/RESULTS.md`](evals/RESULTS.md).

## What's in this repository

| Path | Contents |
|---|---|
| `index.html`, `assets/` | The demo site (static, no build step) |
| `skill/SKILL.md` | The review skill, v1.2 |
| `evals/specs/` | The fictional specs: `round1`–`round3` and the current version |
| `evals/answer-key.md` | Expected results, written before each round |
| `evals/decisions/` | The PM decisions given to the re-review |
| `evals/results/` | Blind reviews from rounds 1–4 |
| `evals/api-runs/` | Every Claude API review used in the demo, with token counts, cost and time |

All specs are fictional and were written for this test. None come from a real company.

---

Bella Chen
