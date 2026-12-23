import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { SummitEdition } from "@/content/editions/types";
import styles from "./summit.module.css";

export default function SponsorsSection({ edition }: { edition: SummitEdition }) {
  const sponsors = edition.sponsorship;
  if (!sponsors) return null;
  const groups = (["Gold", "Silver", "Bronze", undefined] as const)
    .map((tier) => ({ tier, supporters: sponsors.supporters.filter((supporter) => supporter.tier === tier) }))
    .filter((group) => group.supporters.length > 0);
  return (
    <section id="sponsors" className={styles.supportSection} aria-labelledby="sponsors-title">
      <div className={styles.container}>
        <p className={styles.programLabel}>Our supporters</p>
        <h2 id="sponsors-title" className={styles.sectionTitle}>Sponsors &amp; partners</h2>
        {sponsors.supporters.length ? (
          <div className={styles.sponsorTiers}>
            {groups.map(({ tier, supporters }) => (
              <div key={tier ?? "partners"} className={styles.sponsorTier} data-tier={tier?.toLowerCase()}>
                <h3 id={`sponsors-${tier?.toLowerCase() ?? "partners"}`}>{tier ? `${tier} sponsors` : "Partners"}</h3>
                <ul className={styles.sponsorGrid} aria-labelledby={`sponsors-${tier?.toLowerCase() ?? "partners"}`}>
                  {supporters.map((supporter) => {
                    const content = <>
                      <Image src={supporter.logo} alt={supporter.name} width={300} height={120} />
                      <span aria-hidden="true">{supporter.name}</span>
                    </>;
                    return <li key={supporter.name}>
                      {supporter.url ? <a href={supporter.url}>{content}</a> : <div className={styles.sponsorMark}>{content}</div>}
                    </li>;
                  })}
                </ul>
              </div>
            ))}
          </div>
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
