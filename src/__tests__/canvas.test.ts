import type { SkSurface } from "react-native-skia";
import { getVideoCanvas } from "../canvas";

const asSurface = (value: unknown) => value as SkSurface;

describe("video surface native contract", () => {
  it("hands out the canvas of a surface that can report lost draws", () => {
    const canvas = { dispose: jest.fn() };
    const surface = {
      flushAsync: jest.fn(() => Promise.resolve()),
      getCanvas: jest.fn(() => canvas),
    };
    expect(getVideoCanvas(asSurface(surface))).toBe(canvas);
    expect(surface.flushAsync).not.toHaveBeenCalled();
  });

  it("rejects an old native binary before obtaining any canvas", () => {
    const surface = { getCanvas: jest.fn() };
    expect(() => getVideoCanvas(asSurface(surface))).toThrow(
      "older than react-native-skia 3.13.0",
    );
    expect(surface.getCanvas).not.toHaveBeenCalled();
  });
});
