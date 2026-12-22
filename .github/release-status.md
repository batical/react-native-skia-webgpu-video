## Not yet qualified

- Device tests on Skia 3.15.0 and WebGPU 0.30.0 are pending. The previous Pixel 8a measurements used Skia 3.14.0 with 4K sources and 1080 × 1080 output.
- Memory over long sessions (last checked on 3.0.6).
- HDR beyond the HLG to SDR conversion, audible output and A/V synchronization.
- Known Pixel 8a issues, all predating beta.3: a seek while playing a 4K sequence leaves the clock stalled, and a paused seek into a 120-clip lazy montage does not show its frame.
- An iOS export with `yuv` frames (the default) spends 2–4 ms more per frame than with `framePixelFormat: 'rgba'`.
