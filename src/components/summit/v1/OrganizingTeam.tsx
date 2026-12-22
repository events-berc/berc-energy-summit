import Image from "next/image";
import { Users, ArrowUpRight } from "lucide-react";
import type { SummitEdition } from "@/content/editions/types";
import styles from "./summit.module.css";

export default function OrganizingTeam({ edition }: { edition: SummitEdition }) {
  const team = edition.team;
  if (!team) return null;
  return (
    <section id="team" className={styles.supportSection + " " + styles.lightSection} aria-labelledby="team-title">
      <div className={styles.container}>
        <p className={styles.programLabel}>The people behind the Summit</p>
        <h2 id="team-title" className={styles.sectionTitle}>Organizing team</h2>
        <p className={styles.description}>{team.description}</p>
        {team.members.length ? (
          <ul className={styles.teamGrid}>
            {team.members.map((member) => (
              <li key={member.name}>
                <div className={styles.memberImage}>
                  {member.image ? <Image src={member.image} alt="" fill sizes="128px" /> : <span className={styles.memberInitials} aria-hidden="true">{member.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("")}</span>}
                </div>
                <h3>{member.name}</h3><p>{member.role}</p>
                {member.linkedin && <a className={styles.memberLink} href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn (opens in a new tab)`}>LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>}
              </li>
            ))}
          </ul>
        ) : <p className={styles.teamAnnouncement}><Users size={22} aria-hidden="true" />{team.announcement}</p>}
      </div>
    </section>
  );
}
