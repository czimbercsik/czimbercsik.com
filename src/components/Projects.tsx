import Image, { type StaticImageData } from "next/image";
import { projects } from "@/content/projects";
import type { Content } from "@/content/types";
import styles from "./Projects.module.css";
import { opposite, type Side } from "./Track/side";
import { Waypoint } from "./Track/Waypoint";
import section from "./section.module.css";

type Props = Content["projects"] & { firstSide: Side };

type Media = { image?: StaticImageData; url?: string };

export const Projects = ({ heading, items, firstSide }: Props) => (
  <section id="projects">
    {projects.map((project, index) => {
      const { image, url }: Media = project;
      const { name, facts, paragraphs, imageAlt, linkLabel } =
        items[project.id];
      const side = index % 2 === 0 ? firstSide : opposite(firstSide);

      return (
        <div key={project.id} className={section[side]}>
          {index === 0 && <h2 className={styles.heading}>{heading}</h2>}
          <article>
            <h3>{name}</h3>
            <p className={styles.facts}>{facts}</p>
            <div className={image ? styles.withImage : styles.textOnly}>
              {image && (
                <Image
                  className={styles.image}
                  src={image}
                  alt={imageAlt ?? ""}
                />
              )}
              <div className={styles.text}>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {url && <a href={url}>{linkLabel}</a>}
              </div>
            </div>
          </article>
          <Waypoint at={side} />
          <Waypoint at={opposite(side)} />
        </div>
      );
    })}
  </section>
);
