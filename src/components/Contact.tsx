import { email, profiles } from "@/content/site";
import type { Content, Locale } from "@/content/types";
import styles from "./Contact.module.css";
import { LanguageSwitch } from "./LanguageSwitch";
import type { Side } from "./Track/side";
import { Waypoint } from "./Track/Waypoint";
import section from "./section.module.css";

type Props = Content["contact"] & {
  side: Side;
  locale: Locale;
  languageSwitchLabel: string;
};

export const Contact = ({
  heading,
  linksLabel,
  cv,
  side,
  locale,
  languageSwitchLabel,
}: Props) => (
  <section id="contact" className={`${section[side]} ${styles.contact}`}>
    <h2>{heading}</h2>
    <a className={styles.email} href={`mailto:${email}`}>
      {email}
    </a>
    <ul className={styles.links} aria-label={linksLabel}>
      {profiles.map(({ label, href }) => (
        <li key={href}>
          <a href={href} rel="me">
            {label}
          </a>
        </li>
      ))}
      {cv && (
        <li>
          <a href={cv.href}>{cv.label}</a>
        </li>
      )}
    </ul>
    <div className={styles.language}>
      <LanguageSwitch current={locale} label={languageSwitchLabel} />
    </div>
    <Waypoint at={side} />
    <Waypoint at="exit" />
  </section>
);
