# Parallax eval — claude-sonnet-5-5

Run: 2026-12-03T12:53:20.712Z

- Cases fully passing auto-checks: **6 / 6**
- Auto-checks passed: **12 / 12**
- Total cost: **$0.2429** · tokens in 5837, out 22468, cache write 2183, cache read 10915
- Total time: 176.2s (avg 29.4s per review)

| Suite | Spec | Verdict | Auto-checks | Time | Cost |
|---|---|---|---|---|---|
| fresh-v1 | A | Needs 2 | ✅ Raises the save-failure gap<br>✅ At most 2 Issues | 26.9s | $0.0416 |
| fresh-v1 | B | Needs 2 | ✅ Raises which order to restore when a replaced save fails<br>✅ At most 2 Issues | 31.2s | $0.0418 |
| fresh-v1 | C | Needs 3 | ✅ Raises the planted conflict (release vs. Done)<br>✅ At most 3 Issues | 29.4s | $0.0404 |
| fresh-v2 | A | Needs 2 | ✅ Raises the save-failure gap<br>✅ At most 2 Issues | 28.4s | $0.0376 |
| fresh-v2 | B | Needs 2 | ✅ Raises the multi-device overwrite<br>✅ At most 3 Issues | 31.0s | $0.0410 |
| fresh-v2 | C | Needs 2 | ✅ Raises the planted conflict (release vs. Done)<br>✅ At most 3 Issues | 29.3s | $0.0406 |

Auto-checks only catch obvious misses. Read each review file for noise and quality.
