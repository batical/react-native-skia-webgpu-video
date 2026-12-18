import { Skia } from "react-native-skia";

/** `Skia.purgeGpuResources()` came with Skia 3.13.0. */
export const assertExportRecorderCacheSupport = () => {
  "worklet";
  if (typeof Skia.purgeGpuResources !== "function") {
    throw new Error(
      "The native Skia binary is older than react-native-skia 3.13.0. Rebuild the native app.",
    );
  }
};

/** Close all export consumers first: this gives back what the export runtime
 * cached, and has Dawn return the memory of the surfaces and images the
 * export disposed. What is alive, a preview included, keeps its content. */
export const trimExportRecorderCache = () => {
  "worklet";
  assertExportRecorderCacheSupport();
  Skia.purgeGpuResources();
};
