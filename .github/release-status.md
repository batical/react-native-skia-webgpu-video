## Not yet qualified

- iOS device testing is pending for Skia 3.15.1. On the Pixel 8a, some previews missed the cadence threshold and the eight-clip 4K eager playback case failed in the full run.
- Memory over long editing sessions. The Pixel 8a completed 300 mixed-size exports in a single process.
- HDR beyond the HLG to SDR conversion, audible output and A/V synchronization.
- Known Pixel 8a issues, all predating beta.3: a seek while playing a 4K sequence leaves the clock stalled, and a paused seek into a 120-clip lazy montage does not show its frame.
- An iOS export with `yuv` frames (the default) spends 2–4 ms more per frame than with `framePixelFormat: 'rgba'`.
