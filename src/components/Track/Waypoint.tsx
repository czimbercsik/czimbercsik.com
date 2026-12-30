import type { Side } from "./side";
import styles from "./Waypoint.module.css";

type Props = { at: "portrait" | Side | "exit" };

/** A point the track passes through, on the bottom edge of its container. */
export const Waypoint = ({ at }: Props) => (
  <span data-waypoint className={`${styles.waypoint} ${styles[at]}`} />
);
