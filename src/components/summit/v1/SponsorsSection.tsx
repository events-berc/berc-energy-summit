import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { SummitEdition } from "@/content/editions/types";
import styles from "./summit.module.css";

export default function SponsorsSection({ edition }: { edition: SummitEdition }) {
  const sponsors = edition.sponsorship;
  if (!sponsors) return null;
  return (
    <section id="sponsors" className={styles.supportSection + " " + styles.altSection} aria-labelledby="sponsors-title">
      <div className={styles.container}>
        <p className={styles.programLabel}>Our supporters</p>
        <h2 id="sponsors-title" className={styles.sectionTitle}>Sponsors &amp; Partners</h2>
        {sponsors.supporters.length ? (
          <ul className={styles.sponsorGrid}>
            {sponsors.supporters.map((supporter) => (
              <li key={supporter.name}>
                {supporter.url ? (
                  <a href={supporter.url} aria-label={supporter.name}>
                    <Image src={supporter.logo} alt={supporter.name} width={220} height={100} />
                  </a>
                ) : <Image src={supporter.logo} alt={supporter.name} width={220} height={100} />}
              </li>
            ))}
          </ul>
        ) : <p className={styles.description}>{sponsors.announcement}</p>}
        <div className={styles.partnerCallout}>
          <div><h3 className={styles.subheading}>Become a sponsor</h3><p>{sponsors.description}</p></div>
          <a className={styles.outlineButton} href={`mailto:${edition.email}?subject=${encodeURIComponent(`${edition.year} Summit sponsorship`)}`}>
            Partner with BERC <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
