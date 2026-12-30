import type { StaticImageData } from "next/image";
import humanTowerDefense from "@/assets/images/human-tower-defense.webp";

type ProjectEntry = {
  id: string;
  /** Optional: without an image the project takes less room. */
  image?: StaticImageData;
  url?: string;
};

/** In page order. Every id needs its text in hu.ts and en.ts. */
export const projects = [
  {
    id: "humanTowerDefense",
    image: humanTowerDefense,
    url: "https://github.com/czimbercsik/Human-Tower-Defense",
  },
] as const satisfies readonly ProjectEntry[];

export type ProjectId = (typeof projects)[number]["id"];
