## Not yet qualified

- The full device suite has not been repeated on Skia 3.14.0. The Pixel 8a comparison used 4K sources and 1080 × 1080 output. One preview timed out before export on the reference build and passed on retry.

- Memory over long sessions (last checked on 3.0.6).
- HDR beyond the HLG to SDR conversion, audible output and A/V synchronization.
- Known Pixel 8a issues, all predating beta.3: a seek while playing a 4K sequence leaves the clock stalled, and a paused seek into a 120-clip lazy montage does not show its frame.
- An iOS export with `yuv` frames (the default) spends 2–4 ms more per frame than with `framePixelFormat: 'rgba'`.
