import { CalendarDays, Clock, MapPin, ArrowUpRight } from "lucide-react";
import type { SummitEdition } from "@/content/editions/types";
import styles from "./summit.module.css";

export default function EventDetails({ edition }: { edition: SummitEdition }) {
  const details = edition.eventDetails;
  if (!details) return null;
  return (
    <section id="location" className={styles.supportSection + " " + styles.lightSection} aria-labelledby="location-title">
      <div className={styles.container}>
        <p className={styles.programLabel}>Join us at Berkeley</p>
        <h2 id="location-title" className={styles.sectionTitle}>Event details</h2>
        <div className={styles.detailsGrid}>
          <div className={styles.venueCard}>
            <h3 className={styles.subheading}>Venue information</h3>
            <div className={styles.detailRow}>
              <MapPin size={22} aria-hidden="true" />
              <div><h4>Location</h4><p>{details.room}</p><address>{details.address.map((line) => <div key={line}>{line}</div>)}</address></div>
            </div>
            <div className={styles.detailRow}>
              <CalendarDays size={22} aria-hidden="true" />
              <div><h4>Dates</h4><p>{edition.dates}</p></div>
            </div>
            <div className={styles.detailRow}>
              <Clock size={22} aria-hidden="true" />
              <div><h4>Daily schedule</h4><p>{details.timeNote}</p></div>
            </div>
            <a className={styles.textLink} href={details.mapUrl} target="_blank" rel="noopener noreferrer">
              View on Google Maps <ArrowUpRight size={16} aria-hidden="true" /><span className={styles.srOnly}> (opens in a new tab)</span>
            </a>
          </div>
          <div className={styles.mapPanel}>
            <iframe src={details.mapEmbedUrl} width="100%" height="100%" title={`${edition.location} location map`} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
        <div className={styles.arrivalGrid}>
          {details.arrival.map(({ title, description }) => (
            <article key={title}><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}
