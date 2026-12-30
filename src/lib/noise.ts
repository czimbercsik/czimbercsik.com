/** Mulberry32: small seeded generator, so every build draws the same lines. */
const createRandom = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const LATTICE = 64;

/** Smooth noise between -1 and 1. */
export const createNoise = (seed: number) => {
  const random = createRandom(seed);
  const values = Array.from({ length: LATTICE ** 2 }, () => random() * 2 - 1);
  const at = (x: number, y: number) =>
    values[(y & (LATTICE - 1)) * LATTICE + (x & (LATTICE - 1))];
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;

  return (x: number, y: number) => {
    const [x0, y0] = [Math.floor(x), Math.floor(y)];
    const [tx, ty] = [smooth(x - x0), smooth(y - y0)];
    return mix(
      mix(at(x0, y0), at(x0 + 1, y0), tx),
      mix(at(x0, y0 + 1), at(x0 + 1, y0 + 1), tx),
      ty,
    );
  };
};
