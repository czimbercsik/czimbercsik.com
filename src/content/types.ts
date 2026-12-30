import type { ProjectId } from "./projects";

export const locales = ["hu", "en"] as const;
export type Locale = (typeof locales)[number];

export const sectionIds = ["work", "projects", "about", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];

export const hobbyIds = [
  "skiing",
  "gym",
  "travel",
  "games",
  "cooking",
  "space",
] as const;
export type HobbyId = (typeof hobbyIds)[number];

export type Job = {
  company: string;
  role: string;
  period: string;
  /** Leave out until there is something true and public to say. */
  description?: string;
};

export type ProjectText = {
  name: string;
  facts: string;
  paragraphs: string[];
  /** Needed when the project has an image. */
  imageAlt?: string;
  /** Needed when the project has a url. */
  linkLabel?: string;
};

export type Content = {
  meta: { title: string; description: string; ogLocale: string };
  skipLink: string;
  languageSwitchLabel: string;
  name: string;
  /** One sentence per entry. */
  intro: string[];
  portraitAlt: string;
  nav: {
    label: string;
    items: Record<SectionId, string>;
  };
  work: { heading: string; jobs: Job[] };
  projects: { heading: string; items: Record<ProjectId, ProjectText> };
  about: {
    heading: string;
    /** One paragraph per entry. */
    story: string[];
    hobbies: {
      heading: string;
      items: Record<HobbyId, { name: string; text: string }>;
    };
  };
  contact: {
    heading: string;
    linksLabel: string;
    /** `href` points to a PDF in /public. Null hides the link. */
    cv: { label: string; href: string } | null;
  };
};
