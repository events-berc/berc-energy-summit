export type SummitYear = `${number}`;

export interface EditionLink {
  year: SummitYear;
  theme: string;
  href: string;
}

export interface SummitSupporter {
  name: string;
  logo: string;
  url?: string;
  tier?: "Gold" | "Silver" | "Bronze";
}

export interface SummitTeamMember {
  name: string;
  role: string;
  image?: string;
  linkedin?: string;
}

export interface SummitEdition {
  year: SummitYear;
  template: "v1";
  name: string;
  theme: readonly [string, ...string[]];
  subtitle: string;
  dates: string;
  location: string;
  organizer?: string;
  venue: string;
  logo?: { src: string; width: number; height: number };
  heroImage?: string;
  programTitle: string;
  programNote: string;
  programLabel?: string;
  programAnnouncement?: string;
  registrationUrl?: string;
  description: string;
  email: string;
  themes: readonly { title: string; description: string }[];
  themeOverview?: {
    title: string;
    paragraphs: readonly string[];
    questionsTitle: string;
    questions: readonly string[];
  };
  aboutSummit?: {
    title: string;
    paragraphs: readonly string[];
    highlights: readonly { value: string; label: string }[];
  };
  sponsorship?: {
    description: string;
    announcement: string;
    supporters: readonly SummitSupporter[];
  };
  eventDetails?: {
    room: string;
    address: readonly string[];
    timeNote: string;
    mapUrl: string;
    mapEmbedUrl: string;
    arrival: readonly { title: string; description: string }[];
  };
  organization?: {
    paragraphs: readonly string[];
    backgroundImage?: string;
    url: string;
  };
  team?: {
    description: string;
    announcement: string;
    members: readonly SummitTeamMember[];
  };
  program: readonly {
    day: string;
    date: string;
    dateTime: string;
    title: string;
    description: string;
    topics?: readonly { title: string; description: string }[];
  }[];
}
