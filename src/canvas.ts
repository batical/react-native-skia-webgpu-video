import type { SkCanvas, SkSurface } from "react-native-skia";

/** Fail early when the native binary is older than the JS: `flushAsync()`,
 * which tells an export that its draws were lost, came with Skia 3.13.0. */
export const getVideoCanvas = (surface: SkSurface): SkCanvas => {
  "worklet";
  if (typeof surface.flushAsync !== "function") {
    throw new Error(
      "The native Skia binary is older than react-native-skia 3.13.0. Rebuild the native app.",
    );
  }
  // Owned by the surface: its dispose() detaches the canvas, and drawing on
  // it throws from then on.
  return surface.getCanvas();
};
