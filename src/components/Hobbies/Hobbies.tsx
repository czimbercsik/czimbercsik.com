"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { hobbyIds, type Content, type HobbyId } from "@/content/types";
import { levelPath, sampleGrid, type Grid } from "@/lib/contourLines";
import styles from "./Hobbies.module.css";
import { HEIGHT, shapes, WIDTH } from "./shapes";

const CELL = 5;
const DURATION = 550;
/** Distances from the outline at which a line is drawn. */
const LEVELS = [-14, 0, 14, 30, 50, 74];

const grids = new Map<HobbyId, Grid>();

const gridOf = (id: HobbyId): Grid => {
  const known = grids.get(id);
  if (known) return known;
  const grid = sampleGrid(shapes[id], WIDTH, HEIGHT, CELL);
  grids.set(id, grid);
  return grid;
};

const firstPaths = LEVELS.map((level) => levelPath(gridOf(hobbyIds[0]), level));

/** For narrow screens: the first row below the heading and the names. */
const rowAfterNames = {
  "--row-after-names": Math.ceil(hobbyIds.length / 2) + 2,
} as CSSProperties;

const ease = (t: number) => 1 - (1 - t) ** 3;

type Props = Content["about"]["hobbies"];

export const Hobbies = ({ heading, items }: Props) => {
  const [selected, setSelected] = useState<HobbyId>(hobbyIds[0]);
  const drawingRef = useRef<SVGSVGElement>(null);
  /** What is on screen now, so that a change can start from halfway. */
  const shownRef = useRef<Float32Array | null>(null);

  useEffect(() => {
    const drawing = drawingRef.current;
    if (!drawing) return;
    const to = gridOf(selected);
    const from = shownRef.current ?? to.heights;
    if (from === to.heights) {
      shownRef.current = from;
      return;
    }

    const draw = (heights: Float32Array) => {
      shownRef.current = heights;
      LEVELS.forEach((level, i) => {
        drawing.children[i].setAttribute(
          "d",
          levelPath({ ...to, heights }, level),
        );
      });
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(to.heights);
      return;
    }

    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / DURATION));
      if (t === 1) {
        draw(to.heights);
        return;
      }
      const part = ease(t);
      draw(from.map((height, i) => height + (to.heights[i] - height) * part));
      frame = requestAnimationFrame(tick);
    };
    let frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [selected]);

  return (
    <div className={styles.hobbies} style={rowAfterNames}>
      <h3>{heading}</h3>
      <svg
        ref={drawingRef}
        className={styles.drawing}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        aria-hidden="true"
      >
        {firstPaths.map((path, i) => (
          <path
            key={LEVELS[i]}
            d={path}
            className={LEVELS[i] === 0 ? styles.outline : undefined}
          />
        ))}
      </svg>
      <ul className={styles.list} role="list">
        {hobbyIds.map((id) => (
          <li key={id} className={styles.item}>
            <h4 className={styles.name}>
              <button
                type="button"
                aria-expanded={id === selected}
                aria-controls={`hobby-${id}`}
                onClick={() => setSelected(id)}
              >
                {items[id].name}
              </button>
            </h4>
            <div
              id={`hobby-${id}`}
              className={styles.text}
              data-open={id === selected}
            >
              <p>{items[id].text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
