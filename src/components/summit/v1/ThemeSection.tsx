import type { SummitEdition } from "@/content/editions/types";
import styles from "./summit.module.css";

export default function ThemeSection({ edition }: { edition: SummitEdition }) {
  const overview = edition.themeOverview;
  return (
    <section id={overview ? "theme" : "about"} className={styles.about + " " + styles.lightSection} aria-labelledby="theme-title">
      <div className={styles.container}>
        <div className={styles.aboutGrid}>
          <div>
            <p className={styles.programLabel}>{overview ? `The ${edition.year} theme` : "The theme"}</p>
            <h2 id="theme-title" className={styles.sectionTitle}>{overview?.title ?? "About the Summit"}</h2>
            {overview
              ? overview.paragraphs.map((paragraph) => <p className={styles.description} key={paragraph}>{paragraph}</p>)
              : <p className={styles.description}>{edition.description}</p>}
          </div>
          <div className={styles.themeGrid}>
            {edition.themes.map(({ title, description }, index) => (
              <article className={styles.themeCard} key={title}>
                <span className={styles.themeNumber} aria-hidden="true">0{index + 1}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
        {overview && (
          <div className={styles.questions}>
            <h3 className={styles.subheading}>{overview.questionsTitle}</h3>
            <ol className={styles.questionList}>
              {overview.questions.map((question, index) => (
                <li key={question}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <p>{question}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
