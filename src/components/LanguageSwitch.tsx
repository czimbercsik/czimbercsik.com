"use client";

import type { MouseEvent } from "react";
import { locales, sectionIds, type Locale } from "@/content/types";
import styles from "./LanguageSwitch.module.css";

const names: Record<Locale, string> = { hu: "Magyar", en: "English" };

/** The last section whose top has passed the middle of the screen. */
const currentSection = () =>
  sectionIds.findLast((id) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    return top !== undefined && top < window.innerHeight / 2;
  });

const rememberAndKeepPlace = (
  event: MouseEvent<HTMLAnchorElement>,
  locale: Locale,
) => {
  document.cookie = `lang=${locale}; path=/; max-age=31536000; samesite=lax`;
  event.currentTarget.hash = currentSection() ?? "";
};

type Props = { current: Locale; label: string };

export const LanguageSwitch = ({ current, label }: Props) => (
  <nav aria-label={label} className={styles.switch}>
    {locales.map((locale) => (
      <a
        key={locale}
        href={`/${locale}`}
        hrefLang={locale}
        lang={locale}
        aria-current={locale === current ? "page" : undefined}
        onClick={(event) => rememberAndKeepPlace(event, locale)}
      >
        {names[locale]}
      </a>
    ))}
  </nav>
);
