import Image from "next/image";
import portrait from "@/assets/images/portrait.webp";
import { sectionIds, type Content, type Locale } from "@/content/types";
import styles from "./Hero.module.css";
import { LanguageSwitch } from "./LanguageSwitch";
import { Terrain } from "./Terrain/Terrain";
import { Waypoint } from "./Track/Waypoint";

type Props = { locale: Locale; content: Content };

export const Hero = ({ locale, content }: Props) => (
  <header className={styles.hero}>
    <a className={styles.skip} href="#content">
      {content.skipLink}
    </a>
    <div className={styles.bar}>
      <nav aria-label={content.nav.label} className={styles.nav}>
        {sectionIds.map((id) => (
          <a key={id} href={`#${id}`}>
            {content.nav.items[id]}
          </a>
        ))}
      </nav>
      <LanguageSwitch current={locale} label={content.languageSwitchLabel} />
    </div>
    <h1 className={styles.name}>{content.name}</h1>
    <div className={styles.start}>
      <p className={styles.intro}>
        {content.intro.map((sentence) => (
          <span key={sentence}>{sentence} </span>
        ))}
      </p>
      <div className={styles.summit}>
        <Terrain seed={11} />
        <Image
          className={styles.portrait}
          src={portrait}
          alt={content.portraitAlt}
          preload
        />
      </div>
      <div className={styles.line}>
        <Waypoint at="portrait" />
        <Waypoint at="right" />
      </div>
    </div>
  </header>
);
