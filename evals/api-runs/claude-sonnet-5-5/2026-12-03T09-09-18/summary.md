# Parallax eval — claude-sonnet-5-5

Run: 2026-12-03T09:15:06.165Z

- Cases fully passing auto-checks: **6 / 9**
- Auto-checks passed: **19 / 22**
- Total cost: **$0.4965** · tokens in 19338, out 45041, cache write 2183, cache read 19647
- Total time: 347.7s (avg 38.6s per review)

| Suite | Spec | Verdict | Auto-checks | Time | Cost |
|---|---|---|---|---|---|
| fresh-v3 | A | Needs 2 | ✅ Raises the save-failure gap<br>✅ At most 2 Issues | 40.1s | $0.0582 |
| fresh-v3 | B | Needs 1 | ❌ Raises the 'last save wins' conflict<br>✅ Raises tab vs. device<br>✅ At most 3 Issues | 51.5s | $0.0675 |
| fresh-v3 | C | Needs 2 | ✅ Raises the planted conflict (release vs. Done)<br>✅ At most 3 Issues | 29.6s | $0.0403 |
| fresh-v4 | A | Needs 2 | ✅ Raises the save-failure gap<br>✅ At most 2 Issues | 51.3s | $0.0682 |
| fresh-v4 | B | Ready for Dev | ✅ Ready for Dev | 58.0s | $0.0747 |
| fresh-v4 | C | Needs 1 | ✅ Raises the planted conflict (release vs. Done)<br>✅ At most 2 Issues | 22.3s | $0.0315 |
| rereview | A | Needs 1 | ✅ Has an Earlier issues section<br>✅ Save failure marked Still open<br>✅ Not Ready for Dev | 35.7s | $0.0623 |
| rereview | B | Ready for Dev | ✅ Has an Earlier issues section<br>❌ Earlier issues marked Resolved (≥2)<br>✅ Ready for Dev | 29.5s | $0.0446 |
| rereview | C | Needs 3 | ✅ Has an Earlier issues section<br>✅ Release vs. Done still open<br>❌ 'Last save wins' resolved<br>✅ Release vs. Done still raised as a Conflict | 29.8s | $0.0491 |

Auto-checks only catch obvious misses. Read each review file for noise and quality.
