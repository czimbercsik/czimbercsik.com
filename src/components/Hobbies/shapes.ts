/**
 * One shape per hobby, as signed distances: negative inside, 0 on the outline,
 * positive outside. Any two can be blended, so one drawing turns into another.
 */
import type { HobbyId } from "@/content/types";
import type { HeightAt } from "@/lib/contourLines";
import { createNoise } from "@/lib/noise";

export const WIDTH = 640;
export const HEIGHT = 480;

type Point = readonly [x: number, y: number];

const circle =
  (cx: number, cy: number, radius: number): HeightAt =>
  (x, y) =>
    Math.hypot(x - cx, y - cy) - radius;

const box =
  (
    cx: number,
    cy: number,
    halfWidth: number,
    halfHeight: number,
    corner: number,
  ): HeightAt =>
  (x, y) => {
    const dx = Math.abs(x - cx) - halfWidth + corner;
    const dy = Math.abs(y - cy) - halfHeight + corner;
    return (
      Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) +
      Math.min(Math.max(dx, dy), 0) -
      corner
    );
  };

/** A thick line with round ends. */
const bar =
  ([ax, ay]: Point, [bx, by]: Point, radius: number): HeightAt =>
  (x, y) => {
    const [dx, dy] = [bx - ax, by - ay];
    const t = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy);
    const along = Math.min(1, Math.max(0, t));
    return Math.hypot(x - ax - dx * along, y - ay - dy * along) - radius;
  };

const polygon = (points: Point[]): HeightAt => {
  const sides = points.map(([ax, ay], i) => {
    const [bx, by] = points[(i + 1) % points.length];
    const [dx, dy] = [bx - ax, by - ay];
    return { ax, ay, by, dx, dy, squared: dx * dx + dy * dy };
  });
  return (x, y) => {
    // Compares squares, so that only the nearest side needs a root.
    let nearest = Infinity;
    let inside = false;
    for (const { ax, ay, by, dx, dy, squared } of sides) {
      const t = ((x - ax) * dx + (y - ay) * dy) / squared;
      const along = Math.min(1, Math.max(0, t));
      const toX = x - ax - dx * along;
      const toY = y - ay - dy * along;
      nearest = Math.min(nearest, toX * toX + toY * toY);
      if (ay > y !== by > y && x < (dx * (y - ay)) / dy + ax) inside = !inside;
    }
    return inside ? -Math.sqrt(nearest) : Math.sqrt(nearest);
  };
};

/** Rounds a closed outline: a Catmull-Rom curve through the same points. */
const smooth = (points: Point[]): Point[] => {
  const at = (i: number) => points[(i + points.length) % points.length];
  return points.flatMap((_, i) =>
    [0, 0.25, 0.5, 0.75].map((t): Point => {
      const along = (axis: 0 | 1) => {
        const [a, b, c, d] = [-1, 0, 1, 2].map((step) => at(i + step)[axis]);
        return (
          b +
          (t / 2) *
            (c -
              a +
              t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)))
        );
      };
      return [along(0), along(1)];
    }),
  );
};

const join =
  (...shapes: HeightAt[]): HeightAt =>
  (x, y) =>
    Math.min(...shapes.map((shape) => shape(x, y)));

/** A thick line through several points. */
const path = (points: Point[], radius: number): HeightAt =>
  join(...points.slice(1).map((point, i) => bar(points[i], point, radius)));

const mirrored =
  (shape: HeightAt): HeightAt =>
  (x, y) =>
    shape(WIDTH - x, y);

const cut =
  (shape: HeightAt, ...holes: HeightAt[]): HeightAt =>
  (x, y) =>
    Math.max(shape(x, y), ...holes.map((hole) => -hole(x, y)));

/** Only the outline of a shape, `width` thick. */
const outline =
  (shape: HeightAt, width: number): HeightAt =>
  (x, y) =>
    Math.abs(shape(x, y)) - width / 2;

/** Turns a shape drawn around 0, 0 and moves it to the middle. */
const centred = (shape: HeightAt, degrees: number): HeightAt => {
  const angle = (degrees * Math.PI) / 180;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  return (x, y) => {
    const [dx, dy] = [x - WIDTH / 2, y - HEIGHT / 2];
    return shape(dx * cos + dy * sin, dy * cos - dx * sin);
  };
};

const mountain = cut(
  polygon([
    [90, 375],
    [245, 115],
    [330, 245],
    [390, 175],
    [550, 375],
  ]),
  bar([176, 212], [212, 246], 6),
  bar([212, 246], [243, 212], 6),
  bar([243, 212], [276, 248], 6),
  bar([276, 248], [312, 212], 6),
);

const dumbbell = centred(
  join(
    box(0, 0, 160, 12, 4),
    box(-112, 0, 24, 100, 12),
    box(112, 0, 24, 100, 12),
    box(-164, 0, 12, 66, 8),
    box(164, 0, 12, 66, 8),
  ),
  -24,
);

const plane = centred(
  join(
    bar([0, -135], [0, 145], 21),
    polygon([
      [0, -50],
      [150, 46],
      [150, 76],
      [0, 38],
      [-150, 76],
      [-150, 46],
    ]),
    polygon([
      [0, 78],
      [80, 140],
      [80, 172],
      [0, 142],
      [-80, 172],
      [-80, 140],
    ]),
  ),
  46,
);

/** The right half from the top middle, clockwise. The left one mirrors it. */
const gamepadHalf: Point[] = [
  [0, 108],
  [92, 107],
  [130, 101],
  [176, 104],
  [214, 126],
  [239, 184],
  [252, 256],
  [260, 330],
  [250, 384],
  [222, 402],
  [193, 380],
  [168, 334],
  [134, 312],
  [70, 310],
];

const gamepadBody = polygon(
  smooth([
    ...gamepadHalf.map(([x, y]): Point => [320 + x, y]),
    [320, 310],
    ...gamepadHalf
      .slice(1)
      .reverse()
      .map(([x, y]): Point => [320 - x, y]),
  ]),
);

const gamepadSeam = path(
  [
    [246, 188],
    [226, 197],
    [210, 211],
    [199, 230],
    [193, 254],
    [189, 285],
    [184, 330],
  ],
  6,
);

/** Modelled on a DualSense: the touchpad and the seam of its dark middle. */
const gamepad = cut(
  gamepadBody,
  polygon([
    [226, 121],
    [414, 121],
    [400, 196],
    [240, 196],
  ]),
  gamepadSeam,
  mirrored(gamepadSeam),
  // Direction buttons
  box(162, 153, 8, 10, 3),
  box(162, 205, 8, 10, 3),
  box(136, 179, 10, 8, 3),
  box(188, 179, 10, 8, 3),
  // Action buttons
  circle(481, 151, 11),
  circle(481, 207, 11),
  circle(453, 179, 11),
  circle(509, 179, 11),
  // Sticks
  outline(circle(250, 257, 32), 11),
  outline(circle(390, 257, 32), 11),
  // Home button
  circle(320, 252, 10),
);

const pan = cut(
  join(circle(255, 265, 132), bar([365, 200], [540, 98], 13)),
  outline(join(circle(236, 252, 56), circle(292, 288, 38)), 11),
  circle(236, 252, 22),
);

const planet = centred((x, y) => {
  const flat = 3.4;
  const ellipse = Math.hypot(x, y * flat);
  // Dividing by the slope keeps the squashed ring evenly thick.
  const slope = Math.hypot(x, y * flat * flat) / (ellipse || 1);
  const ring = Math.max(
    (Math.abs(ellipse - 205) - 21) / Math.max(1, slope),
    -200,
  );
  const ball = Math.hypot(x, y) - 104;
  return y > 0
    ? Math.min(ring, Math.max(ball, 12 - ring))
    : Math.min(ball, Math.max(ring, 12 - ball));
}, -18);

const noise = createNoise(7);

/** Leaves room for the outer lines to close inside the picture. */
const SCALE = 0.86;

/** Shrinks a shape and bends the lines around it, more so further out. */
const onMap =
  (shape: HeightAt): HeightAt =>
  (x, y) => {
    const distance =
      SCALE *
      shape(
        (x - WIDTH / 2) / SCALE + WIDTH / 2,
        (y - HEIGHT / 2) / SCALE + HEIGHT / 2,
      );
    return distance + Math.max(0, distance) * 0.3 * noise(x / 80, y / 80);
  };

export const shapes: Record<HobbyId, HeightAt> = {
  skiing: onMap(mountain),
  gym: onMap(dumbbell),
  travel: onMap(plane),
  games: onMap(gamepad),
  cooking: onMap(pan),
  space: onMap(planet),
};
