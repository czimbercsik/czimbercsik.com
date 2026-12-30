import { levelPath, sampleGrid, type HeightAt } from "@/lib/contourLines";
import { createNoise } from "@/lib/noise";

/** 1 at the summit in the middle, below 0 before the edges are reached. */
const createElevation = (
  width: number,
  height: number,
  seed: number,
): HeightAt => {
  const noise = createNoise(seed);
  return (x, y) => {
    const fromSummit = Math.hypot(
      (x - width / 2) / (width / 2),
      (y - height / 2) / (height / 2),
    );
    const ridges =
      0.75 * noise(x / 260 + 9, y / 260 + 9) + 0.25 * noise(x / 95, y / 95);
    // Flat near the summit, so the rings there stay round.
    return 1 - fromSummit * (1.3 + 0.3 * ridges * Math.min(1, fromSummit * 3));
  };
};

/** Contour lines of an invented mountain, from the outside in. */
export const contourPaths = (
  width: number,
  height: number,
  levels: number,
  seed: number,
): string[] => {
  const grid = sampleGrid(
    createElevation(width, height, seed),
    width,
    height,
    20,
  );
  return Array.from({ length: levels }, (_, i) =>
    levelPath(grid, (i + 0.5) / levels),
  );
};
