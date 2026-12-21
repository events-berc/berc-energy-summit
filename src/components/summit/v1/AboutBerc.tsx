import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { SummitEdition } from "@/content/editions/types";
import styles from "./summit.module.css";

export default function AboutBerc({ edition }: { edition: SummitEdition }) {
  const organization = edition.organization;
  if (!organization) return null;
  return (
    <section id="about-berc" className={styles.supportSection + " " + styles.organizationSection} aria-labelledby="berc-title">
      {organization.backgroundImage && (
        <div className={styles.organizationArt} aria-hidden="true">
          <Image src={organization.backgroundImage} alt="" fill sizes="100vw" />
        </div>
      )}
      <div className={styles.container + " " + styles.organizationContent}>
        <p className={styles.programLabel}>Our organization</p>
        <h2 id="berc-title" className={styles.sectionTitle}>About BERC</h2>
        <div className={styles.organizationCopy}>
          {organization.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <a className={styles.textLink} href={organization.url}>Explore BERC <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
