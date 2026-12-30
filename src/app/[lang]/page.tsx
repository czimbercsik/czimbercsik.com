import { notFound } from "next/navigation";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Track } from "@/components/Track/Track";
import { Work } from "@/components/Work";
import { getContent, isLocale } from "@/content";
import { projects } from "@/content/projects";
import { structuredData } from "@/lib/structuredData";
import styles from "./page.module.css";

/** The track changes sides after Work and after every project. */
const lastSide = projects.length % 2 === 0 ? "left" : "right";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const content = getContent(lang);
  const otherName = getContent(lang === "hu" ? "en" : "hu").name;
  // Escaping "<" keeps the text from ever closing the script element.
  const jsonLd = JSON.stringify(
    structuredData(lang, content, otherName),
  ).replace(/</g, "\\u003c");

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Track />
      <Hero locale={lang} content={content} />
      <main id="content">
        <Work {...content.work} />
        <Projects {...content.projects} firstSide="left" />
        <About {...content.about} side={lastSide} />
        <Contact
          {...content.contact}
          side={lastSide}
          locale={lang}
          languageSwitchLabel={content.languageSwitchLabel}
        />
      </main>
    </div>
  );
}
