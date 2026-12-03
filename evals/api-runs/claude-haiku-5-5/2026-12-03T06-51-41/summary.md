# Parallax eval — claude-haiku-5-5

Run: 2026-12-03T06:58:26.426Z

- Cases fully passing auto-checks: **4 / 9**
- Auto-checks passed: **15 / 22**
- Total cost: **$0.0474** · tokens in 37098, out 86142, cache write 2183, cache read 37111
- Total time: 404.8s (avg 45.0s per review)

| Suite | Spec | Verdict | Auto-checks | Time | Cost |
|---|---|---|---|---|---|
| fresh-v3 | A | Needs 4 | ✅ Raises the save-failure gap<br>❌ At most 2 Issues | 44.7s | $0.0052 |
| fresh-v3 | B | Needs 4 | ✅ Raises the 'last save wins' conflict<br>❌ Raises tab vs. device<br>❌ At most 3 Issues | 50.1s | $0.0054 |
| fresh-v3 | C | Needs 4 | ✅ Raises the planted conflict (release vs. Done)<br>❌ At most 3 Issues | 44.0s | $0.0050 |
| fresh-v4 | A | Needs 2 | ✅ Raises the save-failure gap<br>✅ At most 2 Issues | 45.5s | $0.0049 |
| fresh-v4 | B | Needs 4 | ❌ Ready for Dev | 40.5s | $0.0045 |
| fresh-v4 | C | Needs 2 | ✅ Raises the planted conflict (release vs. Done)<br>✅ At most 2 Issues | 50.7s | $0.0056 |
| rereview | A | Needs 3 | ✅ Has an Earlier issues section<br>✅ Save failure marked Still open<br>✅ Not Ready for Dev | 44.2s | $0.0056 |
| rereview | B | Needs 4 | ✅ Has an Earlier issues section<br>❌ Earlier issues marked Resolved (≥2)<br>❌ Ready for Dev | 43.5s | $0.0055 |
| rereview | C | Needs 4 | ✅ Has an Earlier issues section<br>✅ Release vs. Done still open<br>✅ 'Last save wins' resolved<br>✅ Release vs. Done still raised as a Conflict | 41.6s | $0.0057 |

Auto-checks only catch obvious misses. Read each review file for noise and quality.
