/** Pure geometry for the track. No DOM access here. */

export type Point = { x: number; y: number };
export type Sample = Point & { length: number };

/**
 * SVG path for a run down the page.
 *
 * Waypoints come in pairs that share a height: where a turn begins and the
 * side it leads to. The first pair starts at the portrait, the last one
 * leaves the page. Between turns the track runs straight down.
 */
export const trackPath = (waypoints: Point[], turn: number): string => {
  let path = "";
  for (let i = 0; i + 1 < waypoints.length; i += 2) {
    const [from, to] = [waypoints[i], waypoints[i + 1]];
    const { y } = from;
    if (i === 0) {
      path += `M${from.x} ${y}C${from.x} ${y + turn} ${to.x} ${y + turn} ${to.x} ${y + turn * 2}`;
    } else if (i + 2 >= waypoints.length) {
      path += `L${from.x} ${y - turn}C${from.x} ${y} ${from.x * 0.7} ${y} ${to.x} ${y}`;
    } else {
      path += `L${from.x} ${y - turn}C${from.x} ${y} ${to.x} ${y} ${to.x} ${y + turn}`;
    }
  }
  return path;
};

/** How much of the track lies above `line`. */
export const lengthAt = (samples: Sample[], line: number): number =>
  samples.findLast(({ y }) => y <= line)?.length ?? 0;
