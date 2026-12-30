/** Contour lines through a grid of heights, by marching squares. */

export type HeightAt = (x: number, y: number) => number;

export type Grid = {
  cell: number;
  /** Points per row; one more than there are cells. */
  columns: number;
  rows: number;
  heights: Float32Array;
};

export const sampleGrid = (
  heightAt: HeightAt,
  width: number,
  height: number,
  cell: number,
): Grid => {
  const columns = Math.ceil(width / cell) + 1;
  const rows = Math.ceil(height / cell) + 1;
  const heights = Float32Array.from({ length: columns * rows }, (_, i) =>
    heightAt((i % columns) * cell, Math.floor(i / columns) * cell),
  );
  return { cell, columns, rows, heights };
};

/** SVG path of every place where the grid crosses `level`. */
export const levelPath = (grid: Grid, level: number): string => {
  const { cell, columns, rows, heights } = grid;
  let path = "";

  for (let row = 0; row < rows - 1; row++) {
    for (let column = 0; column < columns - 1; column++) {
      const i = row * columns + column;
      // Most cells hold no line, so rule them out before doing any work.
      const first = heights[i] > level;
      if (
        first === heights[i + 1] > level &&
        first === heights[i + columns] > level &&
        first === heights[i + columns + 1] > level
      ) {
        continue;
      }

      // Clockwise from the top left corner.
      const corners = [i, i + 1, i + columns + 1, i + columns];
      const above = corners.map((corner) => heights[corner] > level);

      const crossings: string[] = [];
      for (let side = 0; side < 4; side++) {
        const next = (side + 1) % 4;
        if (above[side] === above[next]) continue;
        const [from, to] = [corners[side], corners[next]];
        const t = (level - heights[from]) / (heights[to] - heights[from]);
        const along = (a: number, b: number) =>
          ((a + (b - a) * t) * cell).toFixed(1);
        const x = along(from % columns, to % columns);
        const y = along(Math.floor(from / columns), Math.floor(to / columns));
        crossings.push(`${x} ${y}`);
      }
      for (let c = 0; c + 1 < crossings.length; c += 2) {
        path += `M${crossings[c]}L${crossings[c + 1]}`;
      }
    }
  }
  return path;
};
