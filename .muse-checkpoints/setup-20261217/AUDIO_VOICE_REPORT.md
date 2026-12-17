# PramaanKatha — Audio / voice report (2026-12-17)

## Voice test (edge-tts hi-IN-MadhurNeural)
Attempted synthesis of: Hanuman, Jambavan, Shri Rama, Arjuna, Bhishma, Karna, Dronacharya, Ashwatthama, Sudarshana Chakra, Sanjeevani (Devanagari text).
Result: **FAILED** — `ClientConnectorSSLError: Cannot connect to host speech.platform.bing.com:443 [SSL: WRONG_VERSION_NUMBER]`. The Muse network path blocks/proxies this endpoint. No audio produced; pronunciation quality therefore NOT evaluated. Synthesis success would not have proven pronunciation quality anyway.
Fallback per engine design: CC0 ambience/SFX-only bed, narration recorded as limitation. Owner-recorded narration remains the reliable path until a working Hindi voice is available. No paid API introduced (ElevenLabs tooling in repo not used).

## Trending audio access test
- Instagram connector available in Muse has no trending-audio/music-library command (accounts/posts/feeds/insights/publishing only).
- No live Instagram/Meta Sound Collection/YouTube Shorts/TikTok trending data was accessed; **no trending status or usage statistics are claimed or invented**.
- Supported path: owner provides Instagram audio links for native attachment; embed only legally reusable music.

## Licensing (repo-verified)
- `audio/sound_design/license_manifest.json`: CC0 1.0 foley library (e.g. coastal_ocean_wind, deep_leap_whoosh), commercial_approved=true, attribution not required. ASSET_LICENSES.md confirms CC0 foley + OFL fonts.
- Diagnostic preview uses only this CC0 ambience/SFX. No copyrighted music embedded.
