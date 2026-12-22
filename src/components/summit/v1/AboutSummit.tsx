import type { SummitEdition } from "@/content/editions/types";
import styles from "./summit.module.css";

export default function AboutSummit({ edition }: { edition: SummitEdition }) {
  const about = edition.aboutSummit;
  if (!about) return null;
  return (
    <section id="about" className={styles.supportSection + " " + styles.lightSection} aria-labelledby="about-title">
      <div className={styles.container}>
        <div className={styles.sectionIntro}>
          <div>
            <p className={styles.programLabel}>About the Summit</p>
            <h2 id="about-title" className={styles.sectionTitle}>{about.title}</h2>
          </div>
          <div>{about.paragraphs.map((paragraph) => <p className={styles.description} key={paragraph}>{paragraph}</p>)}</div>
        </div>
        <dl className={styles.highlights}>
          {about.highlights.map(({ value, label }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
