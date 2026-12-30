import { en } from "./en";
import { hu } from "./hu";
import { locales, type Content, type Locale } from "./types";

const content: Record<Locale, Content> = { hu, en };

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const getContent = (locale: Locale): Content => content[locale];
