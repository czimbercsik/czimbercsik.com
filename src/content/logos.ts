import type { StaticImageData } from "next/image";
import idomsoft from "@/assets/logos/idomsoft.webp";
import kuka from "@/assets/logos/kuka.webp";
import telekom from "@/assets/logos/telekom.svg";

/** By company name, as written in `work.jobs`. Only the shape is used. */
export const logos: Partial<Record<string, StaticImageData>> = {
  IdomSoft: idomsoft,
  "Deutsche Telekom IT Solutions": telekom,
  KUKA: kuka,
};
