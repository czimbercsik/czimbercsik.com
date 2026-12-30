import { contourPaths } from "./contours";
import styles from "./Terrain.module.css";

const WIDTH = 1600;
const HEIGHT = 1200;
const LEVELS = 13;

type Props = { seed: number };

/** Contour lines around the middle of the nearest positioned parent. */
export const Terrain = ({ seed }: Props) => (
  <svg
    className={styles.terrain}
    viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
    aria-hidden="true"
  >
    {contourPaths(WIDTH, HEIGHT, LEVELS, seed).map((path, i) => (
      // Every fourth line is stronger, as on a printed map.
      <path
        key={i}
        d={path}
        className={i % 4 === 3 ? styles.index : undefined}
      />
    ))}
  </svg>
);
