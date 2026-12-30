/** The side of the page where the track runs past a section. */
export type Side = "left" | "right";

export const opposite = (side: Side): Side =>
  side === "left" ? "right" : "left";
