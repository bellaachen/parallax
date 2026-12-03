# Parallax eval — claude-haiku-5-5

Run: 2026-12-03T12:55:23.462Z

- Cases fully passing auto-checks: **3 / 6**
- Auto-checks passed: **9 / 12**
- Total cost: **$0.0135** · tokens in 6900, out 24864, cache write 2183, cache read 13098
- Total time: 122.1s (avg 20.3s per review)

| Suite | Spec | Verdict | Auto-checks | Time | Cost |
|---|---|---|---|---|---|
| fresh-v1 | A | Needs 2 | ✅ Raises the save-failure gap<br>✅ At most 2 Issues | 16.5s | $0.0020 |
| fresh-v1 | B | Needs 3 | ✅ Raises which order to restore when a replaced save fails<br>❌ At most 2 Issues | 20.3s | $0.0022 |
| fresh-v1 | C | Needs 3 | ✅ Raises the planted conflict (release vs. Done)<br>✅ At most 3 Issues | 19.7s | $0.0022 |
| fresh-v2 | A | Needs 3 | ✅ Raises the save-failure gap<br>❌ At most 2 Issues | 16.3s | $0.0018 |
| fresh-v2 | B | Needs 3 | ❌ Raises the multi-device overwrite<br>✅ At most 3 Issues | 17.6s | $0.0019 |
| fresh-v2 | C | Needs 3 | ✅ Raises the planted conflict (release vs. Done)<br>✅ At most 3 Issues | 31.7s | $0.0035 |

Auto-checks only catch obvious misses. Read each review file for noise and quality.
