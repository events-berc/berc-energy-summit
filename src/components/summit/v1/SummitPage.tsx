import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { EditionLink, SummitEdition } from "@/content/editions/types";
import { site } from "@/lib/site";
import styles from "./summit.module.css";
import ThemeSection from "./ThemeSection";
import AboutSummit from "./AboutSummit";
import SponsorsSection from "./SponsorsSection";
import EventDetails from "./EventDetails";
import AboutBerc from "./AboutBerc";
import OrganizingTeam from "./OrganizingTeam";

interface Props {
  edition: SummitEdition;
  pastEditions: readonly EditionLink[];
  isCurrent: boolean;
}

export default function SummitPage({ edition: summit, pastEditions, isCurrent }: Props) {
  return (
    <div className={styles.edition}>
      {!isCurrent && (
        <aside className={styles.archiveNotice}>
          You’re viewing the {summit.year} Summit. <Link href="/">Visit the current Summit →</Link>
        </aside>
      )}
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#top" aria-label={summit.name}>
            <Image
              src={summit.logo?.src ?? site.logo}
              alt=""
              width={summit.logo?.width ?? 300}
              height={summit.logo?.height ?? 156}
              sizes="(max-width: 688px) 240px, 300px"
              preload
            />
          </a>
          <nav aria-label="Main navigation" className={styles.nav}>
            {summit.themeOverview && <a href="#theme">Theme</a>}
            <a href="#about">About</a>
            <a href="#program">Program</a>
            {summit.sponsorship && <a href="#sponsors">Sponsors</a>}
            {summit.eventDetails && <a href="#location">Venue</a>}
            <a href="#past-summits">Past summits</a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section id="top" className={styles.hero} aria-labelledby="summit-title">
          {summit.heroImage && <div className={styles.heroArt} aria-hidden="true">
            <Image
              src={summit.heroImage}
              alt=""
              fill
              sizes="100vw"
              preload
              className={styles.heroImage}
            />
          </div>}
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>{summit.name}</p>
            <h1 id="summit-title">
              {summit.theme.map((line, index) => <span key={line}>{index > 0 && " "}{line}{index === summit.theme.length - 1 && ":"}</span>)}
            </h1>
            <p className={styles.subtitle}>{summit.subtitle}</p>
            <p className={styles.eventDetails}>
              <span className={styles.datePill}>{summit.dates}</span>
              <span>{summit.location}</span>
            </p>
            {summit.organizer && <p className={styles.organizer}>{summit.organizer}</p>}
            {summit.registrationUrl ? (
              <div className={styles.heroActions}>
                <a className={styles.button} href={summit.registrationUrl} target="_blank" rel="noopener noreferrer">
                  Register for the Summit <ArrowUpRight size={18} aria-hidden="true" />
                  <span className={styles.srOnly}> (opens in a new tab)</span>
                </a>
                <a className={styles.outlineButton} href="#program">
                  Explore the program <ArrowDown size={18} aria-hidden="true" />
                </a>
              </div>
            ) : (
              <a className={styles.button} href="#program">
                Explore the program <ArrowDown size={18} aria-hidden="true" />
              </a>
            )}
            {summit.programAnnouncement && (
              <p className={styles.heroNote}>{summit.programAnnouncement}</p>
            )}
          </div>
        </section>

        <ThemeSection edition={summit} />

        <section id="program" className={styles.program} aria-labelledby="program-title">
          <div className={styles.container}>
            <div className={styles.programHeader}>
              <div>
                {summit.programLabel && <p className={styles.programLabel}>{summit.programLabel}</p>}
                <h2 id="program-title" className={styles.sectionTitle}>{summit.programTitle}</h2>
                <p className={styles.venue}>Venue: {summit.location}<br />{summit.venue}</p>
              </div>
              <p className={styles.programNote}>{summit.programNote}</p>
            </div>
            <div className={styles.programGrid}>
              {summit.program.map(({ day, date, dateTime, title, description, topics }) => (
                <article className={styles.programCard} key={dateTime} aria-labelledby={`day-${dateTime}`}>
                  <div className={styles.programDate}>{day} · <time dateTime={dateTime}>{date}</time></div>
                  <div className={styles.programBody}>
                    <h3 id={`day-${dateTime}`}>{title}</h3>
                    <p>{description}</p>
                    {topics && (
                      <ul className={styles.topicList}>
                        {topics.map((topic) => (
                          <li key={topic.title}>
                            <h4>{topic.title}</h4>
                            <p>{topic.description}</p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <AboutSummit edition={summit} />
        <SponsorsSection edition={summit} />
        <EventDetails edition={summit} />
        <AboutBerc edition={summit} />
        <OrganizingTeam edition={summit} />
      </main>

      <footer className={styles.footer}>
        <div className={styles.container + " " + styles.footerGrid}>
          <div id="past-summits">
            <h2>Past summits</h2>
            {pastEditions.length ? (
              <ul className={styles.archiveList}>
                {pastEditions.map((archive) => (
                  <li key={archive.year}>
                    <Link className={styles.textLink} href={archive.href}>
                      {archive.year} · {archive.theme}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : <p>Earlier editions will be added here.</p>}
          </div>
          <div>
            <h2>Explore</h2>
            <ul className={styles.archiveList}>
              {summit.registrationUrl && <li><a className={styles.textLink} href={summit.registrationUrl} target="_blank" rel="noopener noreferrer">Register for the Summit <ArrowUpRight size={16} aria-hidden="true" /><span className={styles.srOnly}> (opens in a new tab)</span></a></li>}
              {summit.organization && <li><a className={styles.textLink} href="#about-berc">About BERC</a></li>}
              {summit.team && <li><a className={styles.textLink} href="#team">Organizing team</a></li>}
              {summit.eventDetails && <li><a className={styles.textLink} href="#location">Event details</a></li>}
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <a className={styles.textLink} href={`mailto:${summit.email}`}>Email the Summit team</a>
            <p><Link className={styles.textLink} href={`/${summit.year}`}>{summit.year} edition permalink</Link></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
