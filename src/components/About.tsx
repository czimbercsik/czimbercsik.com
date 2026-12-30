import type { Content } from "@/content/types";
import styles from "./About.module.css";
import { Hobbies } from "./Hobbies/Hobbies";
import section from "./section.module.css";
import type { Side } from "./Track/side";

type Props = Content["about"] & { side: Side };

export const About = ({ heading, story, hobbies, side }: Props) => (
  <section id="about" className={section[side]}>
    <h2>{heading}</h2>
    <div className={styles.story}>
      {story.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
    <Hobbies {...hobbies} />
  </section>
);
