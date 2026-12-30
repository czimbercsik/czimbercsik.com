"use client";

import { useEffect, useRef, useState } from "react";
import { lengthAt, trackPath, type Point, type Sample } from "./route";
import styles from "./Track.module.css";

const SAMPLE_STEP = 8;
/** The fresh track reaches down to this share of the window's height. */
const EYE_LINE = 0.65;
const EASE_PER_SECOND = 5;
/** Beside the scrollbar of a narrow page, a growing line looks like another. */
const NARROW = "(max-width: 56rem)";

type Shape = { width: number; height: number; path: string };

const readWaypoints = (page: HTMLElement): Point[] => {
  const origin = page.getBoundingClientRect();
  return [...page.querySelectorAll("[data-waypoint]")].map((element) => {
    const box = element.getBoundingClientRect();
    return { x: box.left - origin.left, y: box.top - origin.top };
  });
};

const samplePath = (path: SVGPathElement): Sample[] => {
  const count = Math.floor(path.getTotalLength() / SAMPLE_STEP);
  return Array.from({ length: count + 1 }, (_, i) => {
    const { x, y } = path.getPointAtLength(i * SAMPLE_STEP);
    return { x, y, length: i * SAMPLE_STEP };
  });
};

/** Extends the bright part of the track as the visitor scrolls down. */
const followScroll = (fresh: SVGPathElement) => {
  const page = fresh.ownerSVGElement;
  if (!page || matchMedia(NARROW).matches) return;

  const samples = samplePath(fresh);
  const total = fresh.getTotalLength();
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();
  let drawn = 0;
  let frame = 0;
  let previous = 0;

  const target = () => {
    const atEnd =
      innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const line = innerHeight * EYE_LINE - page.getBoundingClientRect().top;
    return atEnd ? total : lengthAt(samples, line);
  };

  const draw = (length: number) => {
    drawn = length;
    fresh.setAttribute("stroke-dasharray", `${length} ${total}`);
  };

  const tick = (now: number) => {
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    const goal = target();
    const rest = goal - drawn;
    if (Math.abs(rest) < 1) {
      draw(goal);
      frame = 0;
      return;
    }
    draw(drawn + rest * (1 - Math.exp(-EASE_PER_SECOND * delta)));
    frame = requestAnimationFrame(tick);
  };

  const onScroll = () => {
    if (reducedMotion.matches) {
      draw(target());
    } else if (!frame) {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  draw(target());
  addEventListener("scroll", onScroll, {
    passive: true,
    signal: listeners.signal,
  });
  return () => {
    cancelAnimationFrame(frame);
    listeners.abort();
    fresh.removeAttribute("stroke-dasharray");
  };
};

/** Draws one track through every [data-waypoint] of the parent, in order. */
export const Track = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const freshRef = useRef<SVGPathElement>(null);
  const [shape, setShape] = useState<Shape | null>(null);

  useEffect(() => {
    const page = svgRef.current?.parentElement;
    if (!page) return;
    const observer = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = page;
      // Tight on narrow pages, to stay clear of the first heading.
      const turn = matchMedia(NARROW).matches
        ? 58
        : Math.min(170, width * 0.115);
      setShape({ width, height, path: trackPath(readWaypoints(page), turn) });
    });
    observer.observe(page);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shape || !freshRef.current) return;
    return followScroll(freshRef.current);
  }, [shape]);

  return (
    <svg
      ref={svgRef}
      className={styles.track}
      width={shape?.width ?? 0}
      height={shape?.height ?? 0}
      aria-hidden="true"
    >
      {shape && (
        <>
          <path className={styles.old} d={shape.path} />
          <path ref={freshRef} className={styles.fresh} d={shape.path} />
          {/* Covers the middle of the wide stroke, which leaves two lines. */}
          <path className={styles.gap} d={shape.path} />
        </>
      )}
    </svg>
  );
};
