import { logos } from "@/content/logos";
import type { Content } from "@/content/types";
import { Waypoint } from "./Track/Waypoint";
import section from "./section.module.css";
import styles from "./Work.module.css";

/** Decorative, because the company's name stands next to it. */
const Logo = ({ company }: { company: string }) => {
  const logo = logos[company];
  return (
    <span
      aria-hidden="true"
      className={logo && styles.logo}
      style={logo && { maskImage: `url("${logo.src}")` }}
    />
  );
};

export const Work = ({ heading, jobs }: Content["work"]) => (
  <section id="work" className={section.right}>
    <h2>{heading}</h2>
    <ol className={styles.jobs}>
      {jobs.map((job) => (
        <li key={job.company} className={styles.job}>
          <Logo company={job.company} />
          <h3>{job.company}</h3>
          <div className={styles.role}>
            <p>{job.role}</p>
            <p className={styles.period}>{job.period}</p>
          </div>
          {job.description && (
            <p className={styles.description}>{job.description}</p>
          )}
        </li>
      ))}
    </ol>
    <Waypoint at="right" />
    <Waypoint at="left" />
  </section>
);
