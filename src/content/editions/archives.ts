import type { EditionLink } from "./types";

// Keep external archives here until their original sites have been migrated.
export const externalArchives = [
  {
    year: "2026",
    theme: "Welcome to the Electrocene",
    href: "https://bercsummit2026.com/",
  },
] as const satisfies readonly EditionLink[];
